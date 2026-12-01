import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { Backend, DayStats, Post } from './types';

interface PostRow {
  id: string;
  day: string;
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

    async listPosts(day) {
      const [{ data: rows, error }, { data: likes }] = await Promise.all([
        db.from('posts').select('*').eq('day', day).order('created_at', { ascending: false }).limit(200),
        db.from('post_likes').select('post_id, posts!inner(day)').eq('user_id', userId).eq('posts.day', day),
      ]);
      if (error) throw error;
      const liked = new Set((likes ?? []).map((l: { post_id: string }) => l.post_id));
      return (rows as PostRow[]).map((r) => ({
        id: r.id,
        day: r.day,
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
        kind: input.kind,
        body: input.body,
        rating: input.rating,
        author_name: input.authorName,
      });
      if (error) throw error;
    },

    async toggleLike(post) {
      const { error } = post.likedByMe
        ? await db.from('post_likes').delete().match({ post_id: post.id, user_id: userId })
        : await db.from('post_likes').insert({ post_id: post.id });
      if (error) throw error;
    },

    async markLearned(day) {
      const { error } = await db.from('completions').upsert({ day }, { onConflict: 'day,user_id', ignoreDuplicates: true });
      if (error) throw error;
    },

    async getStats(day): Promise<DayStats> {
      const { data, error } = await db.rpc('day_stats', { d: day });
      if (error) throw error;
      const row = (Array.isArray(data) ? data[0] : data) ?? {};
      return {
        learners: Number(row.learners ?? 0),
        ratingAvg: row.rating_avg == null ? null : Number(row.rating_avg),
        ratingCount: Number(row.rating_count ?? 0),
        posts: Number(row.posts ?? 0),
      };
    },

    subscribe(day, onChange) {
      const channel = db
        .channel(`spark-${day}-${Math.random().toString(36).slice(2)}`)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'posts', filter: `day=eq.${day}` }, onChange)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'completions', filter: `day=eq.${day}` }, onChange)
        .subscribe();
      return () => {
        db.removeChannel(channel);
      };
    },
  };
}
