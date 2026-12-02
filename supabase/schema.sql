-- Daily Spark: global community backend.
-- Run in the Supabase SQL editor, then enable Anonymous sign-ins
-- (Authentication → Sign In / Providers → Anonymous) and Email sign-ins.
-- For 6-digit email codes, put {{ .Token }} in the "Magic link" and "Change email"
-- templates (Authentication → Emails).

create table if not exists public.posts (
  id               uuid primary key default gen_random_uuid(),
  day              date not null,
  lesson_id        text not null check (char_length(lesson_id) between 1 and 64),
  kind             text not null check (kind in ('discussion', 'review', 'reply')),
  title            text check (char_length(title) <= 120),
  body             text not null check (char_length(body) between 1 and 2000),
  rating           smallint check (rating between 1 and 5),
  parent_id        uuid references public.posts (id) on delete cascade,
  author_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  author_name      text not null check (char_length(author_name) between 1 and 40),
  likes            integer not null default 0,
  reply_count      integer not null default 0,
  created_at       timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  edited_at        timestamptz,
  hidden           boolean not null default false,  -- set by moderation (3+ reports)
  constraint review_needs_rating check (kind <> 'review' or rating is not null),
  constraint thread_needs_title check (kind <> 'discussion' or char_length(title) >= 1),
  constraint reply_needs_parent check ((kind = 'reply') = (parent_id is not null))
);
-- Upgrading an older install: adds the moderation flag.
alter table public.posts add column if not exists hidden boolean not null default false;
-- One review per person per room.
create unique index if not exists posts_one_review on public.posts (day, lesson_id, author_id, kind) where kind = 'review';
create index if not exists posts_parent_idx on public.posts (parent_id, created_at);
create index if not exists posts_author_idx on public.posts (author_id, created_at desc);
create index if not exists posts_room_created_idx on public.posts (day, lesson_id, created_at desc);

create table if not exists public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  primary key (post_id, user_id)
);

create table if not exists public.completions (
  day        date not null,
  lesson_id  text not null,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (day, lesson_id, user_id)
);

-- Keep posts.likes in sync (runs as owner so clients can't edit counts directly).
create or replace function public.sync_like_count() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update posts set likes = likes + 1 where id = new.post_id;
  elsif tg_op = 'DELETE' then
    update posts set likes = greatest(likes - 1, 0) where id = old.post_id;
  end if;
  return null;
end $$;

drop trigger if exists post_likes_count on public.post_likes;
create trigger post_likes_count after insert or delete on public.post_likes
  for each row execute function public.sync_like_count();

-- Keep thread reply counts and last activity in sync.
create or replace function public.sync_reply_count() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and new.parent_id is not null then
    update posts set reply_count = reply_count + 1, last_activity_at = new.created_at where id = new.parent_id;
  elsif tg_op = 'DELETE' and old.parent_id is not null then
    update posts set reply_count = greatest(reply_count - 1, 0) where id = old.parent_id;
  end if;
  return null;
end $$;

drop trigger if exists posts_reply_count on public.posts;
create trigger posts_reply_count after insert or delete on public.posts
  for each row execute function public.sync_reply_count();

-- Aggregate stats for one lesson on one day (a "room").
create or replace function public.day_stats(d date, l text)
returns table (learners bigint, rating_avg numeric, rating_count bigint, posts bigint)
language sql stable security definer set search_path = public as $$
  select
    (select count(*) from completions where day = d and lesson_id = l),
    (select round(avg(rating)::numeric, 2) from posts where day = d and lesson_id = l and kind = 'review'),
    (select count(*) from posts where day = d and lesson_id = l and kind = 'review'),
    (select count(*) from posts where day = d and lesson_id = l);  -- threads, replies and reviews
$$;

-- Row level security -------------------------------------------------------
alter table public.posts       enable row level security;
alter table public.post_likes  enable row level security;
alter table public.completions enable row level security;

-- Everyone can read everything, except posts hidden by moderation (authors still see their own).
drop policy if exists "posts readable" on public.posts;
create policy "posts readable"       on public.posts       for select using (not hidden or author_id = auth.uid());
create policy "likes readable"       on public.post_likes  for select using (true);
create policy "completions readable" on public.completions for select using (true);

-- You can only post as yourself, and only about a lesson from today (UTC).
drop policy if exists "post own, today only" on public.posts;
create policy "post own, today only" on public.posts for insert
  with check (author_id = auth.uid() and day = (now() at time zone 'utc')::date and likes = 0 and reply_count = 0 and not hidden);
create policy "delete own posts" on public.posts for delete using (author_id = auth.uid());
-- Authors can edit their own title, body, rating and name. Everything else is locked.
create policy "edit own posts" on public.posts for update using (author_id = auth.uid()) with check (author_id = auth.uid());

create or replace function public.only_author_edits() returns trigger
language plpgsql as $$
begin
  if current_user = 'authenticated' and
     (new.kind, new.day, new.lesson_id, new.author_id, new.parent_id, new.likes, new.reply_count, new.created_at, new.hidden)
     is distinct from (old.kind, old.day, old.lesson_id, old.author_id, old.parent_id, old.likes, old.reply_count, old.created_at, old.hidden) then
    raise exception 'only title, body, rating and author_name can be changed';
  end if;
  return new;
end $$;
drop trigger if exists posts_only_author_edits on public.posts;
create trigger posts_only_author_edits before update on public.posts for each row execute function public.only_author_edits();

create policy "like as self"   on public.post_likes for insert with check (user_id = auth.uid());
create policy "unlike as self" on public.post_likes for delete using (user_id = auth.uid());

-- Today, or yesterday (a lesson you started can be finished for a few hours after the new page drops).
create policy "complete today as self" on public.completions for insert
  with check (user_id = auth.uid() and day between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date);

-- Safety: reports ----------------------------------------------------------
create table if not exists public.reports (
  post_id    uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reason     text not null check (reason in ('spam', 'harassment', 'off-topic', 'other')),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.reports enable row level security;
-- Reporters can file and see their own reports; moderators read the table in the dashboard.
create policy "report as self" on public.reports for insert with check (user_id = auth.uid());
create policy "see own reports" on public.reports for select using (user_id = auth.uid());

-- Three different people reporting a post hides it for everyone until a moderator looks.
create or replace function public.auto_hide_reported() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from reports where post_id = new.post_id) >= 3 then
    update posts set hidden = true where id = new.post_id;
  end if;
  return null;
end $$;
drop trigger if exists reports_auto_hide on public.reports;
create trigger reports_auto_hide after insert on public.reports for each row execute function public.auto_hide_reported();
-- Moderators: `select post_id, count(*) from reports group by 1 order by 2 desc;`
-- To restore a post: `update posts set hidden = false where id = '…';`

-- Following threads + push ------------------------------------------------
create table if not exists public.follows (
  thread_id  uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (thread_id, user_id)
);
alter table public.follows enable row level security;
create policy "own follows" on public.follows for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.push_tokens (
  token      text primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  updated_at timestamptz not null default now()
);
alter table public.push_tokens enable row level security;
create policy "own push tokens" on public.push_tokens for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Accounts: your profile (progress, notes, settings) synced across devices -----
create table if not exists public.profiles (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  constraint profile_size check (pg_column_size(data) < 512000)
);
alter table public.profiles enable row level security;
create policy "own profile" on public.profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Realtime ------------------------------------------------------------------
alter publication supabase_realtime add table public.posts, public.completions;
