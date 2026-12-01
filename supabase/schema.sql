-- Daily Spark: global community backend.
-- Run in the Supabase SQL editor, then enable Anonymous sign-ins
-- (Authentication → Sign In / Providers → Anonymous).

create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  day         date not null,
  lesson_id   text not null check (char_length(lesson_id) between 1 and 64),
  kind        text not null check (kind in ('discussion', 'review')),
  body        text not null check (char_length(body) between 1 and 1000),
  rating      smallint check (rating between 1 and 5),
  author_id   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  author_name text not null check (char_length(author_name) between 1 and 40),
  likes       integer not null default 0,
  created_at  timestamptz not null default now(),
  constraint review_needs_rating check (kind <> 'review' or rating is not null)
);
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

-- Aggregate stats for one lesson on one day (a "room").
create or replace function public.day_stats(d date, l text)
returns table (learners bigint, rating_avg numeric, rating_count bigint, posts bigint)
language sql stable security definer set search_path = public as $$
  select
    (select count(*) from completions where day = d and lesson_id = l),
    (select round(avg(rating)::numeric, 2) from posts where day = d and lesson_id = l and kind = 'review'),
    (select count(*) from posts where day = d and lesson_id = l and kind = 'review'),
    (select count(*) from posts where day = d and lesson_id = l);
$$;

-- Row level security -------------------------------------------------------
alter table public.posts       enable row level security;
alter table public.post_likes  enable row level security;
alter table public.completions enable row level security;

-- Everyone can read everything.
create policy "posts readable"       on public.posts       for select using (true);
create policy "likes readable"       on public.post_likes  for select using (true);
create policy "completions readable" on public.completions for select using (true);

-- You can only post as yourself, and only about a lesson from today (UTC).
create policy "post own, today only" on public.posts for insert
  with check (author_id = auth.uid() and day = (now() at time zone 'utc')::date and likes = 0);
create policy "delete own posts" on public.posts for delete using (author_id = auth.uid());
-- Lets people rename themselves on their own posts (the trigger below allows only that column).
create policy "rename own posts" on public.posts for update using (author_id = auth.uid()) with check (author_id = auth.uid());

create or replace function public.only_rename() returns trigger
language plpgsql as $$
begin
  if (new.body, new.rating, new.kind, new.day, new.lesson_id, new.author_id, new.likes)
     is distinct from (old.body, old.rating, old.kind, old.day, old.lesson_id, old.author_id, old.likes)
     and current_user = 'authenticated' then
    raise exception 'only author_name can be changed';
  end if;
  return new;
end $$;
drop trigger if exists posts_only_rename on public.posts;
create trigger posts_only_rename before update on public.posts for each row execute function public.only_rename();

create policy "like as self"   on public.post_likes for insert with check (user_id = auth.uid());
create policy "unlike as self" on public.post_likes for delete using (user_id = auth.uid());

create policy "complete today as self" on public.completions for insert
  with check (user_id = auth.uid() and day = (now() at time zone 'utc')::date);

-- Realtime ------------------------------------------------------------------
alter publication supabase_realtime add table public.posts, public.completions;
