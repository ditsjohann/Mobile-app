import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { Backend, DayStats, Post, SyncedProfile } from './types';

interface PostRow {
  id: string;
  day: string;
  lesson_id: string;
  kind: Post['kind'];
  title: string | null;
  body: string;
  rating: number | null;
  parent_id: string | null;
  author_id: string;
  author_name: string;
  likes: number;
  reply_count: number;
  created_at: string;
  last_activity_at: string;
  edited_at: string | null;
}

const toPost = (r: PostRow, liked: Set<string>): Post => ({
  id: r.id,
  day: r.day,
  lessonId: r.lesson_id,
  kind: r.kind,
  title: r.title,
  body: r.body,
  rating: r.rating,
  parentId: r.parent_id,
  authorId: r.author_id,
  authorName: r.author_name,
  likes: r.likes,
  likedByMe: liked.has(r.id),
  replyCount: r.reply_count ?? 0,
  createdAt: r.created_at,
  lastActivityAt: r.last_activity_at ?? r.created_at,
  editedAt: r.edited_at,
});

export function createSupabaseBackend(url: string, anonKey: string): Backend {
  const db: SupabaseClient = createClient(url, anonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  let userId = '';

  /** Ids of posts you've liked in one room. */
  const myLikes = async ({ day, lessonId }: { day: string; lessonId: string }) => {
    const { data } = await db
      .from('post_likes')
      .select('post_id, posts!inner(day, lesson_id)')
      .eq('user_id', userId)
      .eq('posts.day', day)
      .eq('posts.lesson_id', lessonId);
    return new Set((data ?? []).map((l: { post_id: string }) => l.post_id));
  };

  const init = async () => {
    const { data } = await db.auth.getSession();
    if (data.session) {
      userId = data.session.user.id;
    } else {
      const { data: signIn, error } = await db.auth.signInAnonymously();
      if (error || !signIn.user) throw error ?? new Error('Anonymous sign-in failed');
      userId = signIn.user.id;
    }
    return userId;
  };

  return {
    mode: 'live',
    accounts: true,
    init,

    async listPosts({ day, lessonId }) {
      const [{ data: rows, error }, liked] = await Promise.all([
        db.from('posts').select('*').eq('day', day).eq('lesson_id', lessonId).neq('kind', 'reply').order('created_at', { ascending: false }).limit(300),
        myLikes({ day, lessonId }),
      ]);
      if (error) throw error;
      return (rows as PostRow[]).map((r) => toPost(r, liked));
    },

    async getThread(id) {
      const { data: rows, error } = await db.from('posts').select('*').or(`id.eq.${id},parent_id.eq.${id}`).order('created_at', { ascending: true }).limit(500);
      if (error) throw error;
      const list = rows as PostRow[];
      const head = list.find((r) => r.id === id);
      if (!head) return null;
      const liked = await myLikes({ day: head.day, lessonId: head.lesson_id });
      return { thread: toPost(head, liked), replies: list.filter((r) => r.id !== id).map((r) => toPost(r, liked)) };
    },

    async listMine() {
      const [{ data: rows, error }, { data: likes }] = await Promise.all([
        db.from('posts').select('*').eq('author_id', userId).order('created_at', { ascending: false }).limit(200),
        db.from('post_likes').select('post_id').eq('user_id', userId),
      ]);
      if (error) throw error;
      const liked = new Set((likes ?? []).map((l: { post_id: string }) => l.post_id));
      return (rows as PostRow[]).map((r) => toPost(r, liked));
    },

    async createPost(input) {
      const row = {
        day: input.day,
        lesson_id: input.lessonId,
        kind: input.kind,
        title: input.title ?? null,
        body: input.body,
        rating: input.rating,
        parent_id: input.parentId ?? null,
        author_name: input.authorName,
      };
      // One review per person per room: a second one updates the first.
      if (input.kind === 'review') {
        const { data: existing } = await db
          .from('posts')
          .select('id')
          .match({ day: input.day, lesson_id: input.lessonId, author_id: userId, kind: 'review' })
          .maybeSingle();
        if (existing) {
          const { data, error } = await db
            .from('posts')
            .update({ body: input.body, rating: input.rating, author_name: input.authorName, edited_at: new Date().toISOString() })
            .eq('id', (existing as { id: string }).id)
            .select('*')
            .single();
          if (error) throw error;
          return toPost(data as PostRow, new Set());
        }
      }
      const { data, error } = await db.from('posts').insert(row).select('*').single();
      if (error) throw error;
      return toPost(data as PostRow, new Set());
    },

    async updatePost(post, edit) {
      const { error } = await db
        .from('posts')
        .update({ ...('title' in edit ? { title: edit.title } : {}), ...('body' in edit ? { body: edit.body } : {}), ...('rating' in edit ? { rating: edit.rating } : {}), edited_at: new Date().toISOString() })
        .eq('id', post.id)
        .eq('author_id', userId);
      if (error) throw error;
    },

    async deletePost(post) {
      const { error } = await db.from('posts').delete().eq('id', post.id).eq('author_id', userId);
      if (error) throw error;
    },

    async rename(name) {
      if (!userId || !name.trim()) return;
      const { error } = await db.from('posts').update({ author_name: name }).eq('author_id', userId);
      if (error) throw error;
    },

    async toggleLike(post) {
      const { error } = post.likedByMe
        ? await db.from('post_likes').delete().match({ post_id: post.id, user_id: userId })
        : await db.from('post_likes').insert({ post_id: post.id });
      if (error) throw error;
    },

    async markLearned({ day, lessonId }) {
      const { error } = await db
        .from('completions')
        .upsert({ day, lesson_id: lessonId }, { onConflict: 'day,lesson_id,user_id', ignoreDuplicates: true });
      if (error) throw error;
    },

    async getStats({ day, lessonId }): Promise<DayStats> {
      const { data, error } = await db.rpc('day_stats', { d: day, l: lessonId });
      if (error) throw error;
      const row = (Array.isArray(data) ? data[0] : data) ?? {};
      return {
        learners: Number(row.learners ?? 0),
        ratingAvg: row.rating_avg == null ? null : Number(row.rating_avg),
        ratingCount: Number(row.rating_count ?? 0),
        posts: Number(row.posts ?? 0),
      };
    },

    async report(post, reason) {
      // A database trigger hides a post for everyone once 3 different people report it.
      const { error } = await db.from('reports').upsert({ post_id: post.id, reason }, { onConflict: 'post_id,user_id', ignoreDuplicates: true });
      if (error) throw error;
    },

    async setFollow(threadId, on) {
      const { error } = on
        ? await db.from('follows').upsert({ thread_id: threadId }, { onConflict: 'thread_id,user_id', ignoreDuplicates: true })
        : await db.from('follows').delete().match({ thread_id: threadId, user_id: userId });
      if (error) throw error;
    },

    async listReplies(threadIds) {
      if (!threadIds.length) return [];
      const { data, error } = await db
        .from('posts')
        .select('*')
        .in('parent_id', threadIds.slice(0, 100))
        .neq('author_id', userId)
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return (data as PostRow[]).map((r) => toPost(r, new Set()));
    },

    async savePushToken(token) {
      const { error } = await db.from('push_tokens').upsert({ token, updated_at: new Date().toISOString() }, { onConflict: 'token' });
      if (error) throw error;
    },

    async getEmail() {
      const { data } = await db.auth.getUser();
      return data.user?.email ?? null;
    },

    async sendCode(email) {
      // First try to attach the email to this (anonymous) account, so your posts stay yours.
      const { data } = await db.auth.getUser();
      if (data.user?.is_anonymous) {
        const { error } = await db.auth.updateUser({ email });
        if (!error) return 'link';
        if (!/already|registered|exists/i.test(error.message)) throw error;
      }
      // The email already has an account: sign in to that one instead.
      const { error } = await db.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
      if (error) throw error;
      return 'signin';
    },

    async verifyCode(email, code, flow) {
      const { data, error } = await db.auth.verifyOtp({ email, token: code.trim(), type: flow === 'link' ? 'email_change' : 'email' });
      if (error) throw error;
      if (data.user) userId = data.user.id;
      return userId;
    },

    async signOut() {
      await db.auth.signOut();
      return init();
    },

    async pullProfile(): Promise<SyncedProfile | null> {
      const { data, error } = await db.from('profiles').select('data, updated_at').eq('user_id', userId).maybeSingle();
      if (error) throw error;
      return data ? { data: (data as { data: unknown }).data, updatedAt: (data as { updated_at: string }).updated_at } : null;
    },

    async pushProfile(profile) {
      const { error } = await db.from('profiles').upsert({ user_id: userId, data: profile, updated_at: new Date().toISOString() });
      if (error) throw error;
    },

    subscribe({ day, lessonId }, onChange) {
      // Realtime filters take one column; lesson ids repeat across cycles, so we also check the day.
      const sameDay = (p: { new?: { day?: string }; old?: { day?: string } }) =>
        (p.new && p.new.day === day) || (p.old && p.old.day === day) || (!p.new?.day && !p.old?.day);
      const filter = `lesson_id=eq.${lessonId}`;
      const channel = db
        .channel(`spark-${day}-${lessonId}-${Math.random().toString(36).slice(2)}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'posts', filter }, (p) => sameDay(p as never) && onChange())
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'completions', filter }, (p) => sameDay(p as never) && onChange())
        .subscribe();
      return () => {
        db.removeChannel(channel);
      };
    },
  };
}
