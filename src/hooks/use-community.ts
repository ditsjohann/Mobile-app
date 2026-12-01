import { useCallback, useEffect, useRef, useState } from 'react';

import { backend, type DayStats, type NewPost, type Post, type SparkKey } from '@/lib/backend';
import { useApp } from './use-app';

const EMPTY: DayStats = { learners: 0, ratingAvg: null, ratingCount: 0, posts: 0 };

/** Live posts + stats for one lesson on one day. Re-fetches whenever the backend reports a change. */
export function useCommunity({ day, lessonId }: SparkKey) {
  const { ready } = useApp();
  const [posts, setPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState<DayStats>(EMPTY);
  const room = `${day}|${lessonId}`;
  const [loadedRoom, setLoadedRoom] = useState<string | null>(null);
  const loading = loadedRoom !== room;
  const [error, setError] = useState<string | null>(null);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refresh = useCallback(async () => {
    try {
      const [p, s] = await Promise.all([backend.listPosts({ day, lessonId }), backend.getStats({ day, lessonId })]);
      setPosts(p);
      setStats(s);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoadedRoom(`${day}|${lessonId}`);
    }
  }, [day, lessonId]);

  useEffect(() => {
    if (!ready) return;
    // Initial load, then debounce bursts of realtime events into a single refetch.
    pending.current = setTimeout(refresh, 0);
    const unsubscribe = backend.subscribe({ day, lessonId }, () => {
      if (pending.current) clearTimeout(pending.current);
      pending.current = setTimeout(refresh, 150);
    });
    return () => {
      unsubscribe();
      if (pending.current) clearTimeout(pending.current);
    };
  }, [day, lessonId, ready, refresh]);

  const post = useCallback(async (input: NewPost) => {
    await backend.createPost(input);
    await refresh();
  }, [refresh]);

  const toggleLike = useCallback(
    async (p: Post) => {
      // Optimistic update.
      setPosts((list) =>
        list.map((x) => (x.id === p.id ? { ...x, likedByMe: !x.likedByMe, likes: x.likes + (x.likedByMe ? -1 : 1) } : x)),
      );
      try {
        await backend.toggleLike(p);
      } finally {
        refresh();
      }
    },
    [refresh],
  );

  return { posts, stats, loading, error, refresh, post, toggleLike };
}
