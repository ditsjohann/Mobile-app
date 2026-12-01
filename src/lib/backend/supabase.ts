import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { Backend, DayStats, Post } from './types';

interface PostRow {
  id: string;
  day: string;
  lesson_id: string;
  kind: Post['kind'];
  body: string;
  rating: number | null;
  author_id: string;
  author_name: string;
  likes: number;
  created_at: string;
}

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

  return {
    mode: 'live',

    async init() {
      const { data } = await db.auth.getSession();
      if (data.session) {
        userId = data.session.user.id;
      } else {
        const { data: signIn, error } = await db.auth.signInAnonymously();
        if (error || !signIn.user) throw error ?? new Error('Anonymous sign-in failed');
        userId = signIn.user.id;
      }
      return userId;
    },

    async listPosts({ day, lessonId }) {
      const [{ data: rows, error }, { data: likes }] = await Promise.all([
        db.from('posts').select('*').eq('day', day).eq('lesson_id', lessonId).order('created_at', { ascending: false }).limit(200),
        db
          .from('post_likes')
          .select('post_id, posts!inner(day, lesson_id)')
          .eq('user_id', userId)
          .eq('posts.day', day)
          .eq('posts.lesson_id', lessonId),
      ]);
      if (error) throw error;
      const liked = new Set((likes ?? []).map((l: { post_id: string }) => l.post_id));
      return (rows as PostRow[]).map((r) => ({
        id: r.id,
        day: r.day,
        lessonId: r.lesson_id,
        kind: r.kind,
        body: r.body,
        rating: r.rating,
        authorId: r.author_id,
        authorName: r.author_name,
        likes: r.likes,
        likedByMe: liked.has(r.id),
        createdAt: r.created_at,
      }));
    },

    async createPost(input) {
      const { error } = await db.from('posts').insert({
        day: input.day,
        lesson_id: input.lessonId,
        kind: input.kind,
        body: input.body,
        rating: input.rating,
        author_name: input.authorName,
      });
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
