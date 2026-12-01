import { useCallback, useEffect, useRef, useState } from 'react';

import { backend, type DayStats, type NewPost, type Post } from '@/lib/backend';
import type { DayKey } from '@/lib/daily';
import { useApp } from './use-app';

const EMPTY: DayStats = { learners: 0, ratingAvg: null, ratingCount: 0, posts: 0 };

/** Live posts + stats for one day. Re-fetches whenever the backend reports a change. */
export function useCommunity(day: DayKey) {
  const { ready } = useApp();
  const [posts, setPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState<DayStats>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refresh = useCallback(async () => {
    try {
      const [p, s] = await Promise.all([backend.listPosts(day), backend.getStats(day)]);
      setPosts(p);
      setStats(s);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [day]);

  useEffect(() => {
    if (!ready) return;
    setLoading(true);
    refresh();
    // Debounce bursts of realtime events into a single refetch.
    const unsubscribe = backend.subscribe(day, () => {
      if (pending.current) clearTimeout(pending.current);
      pending.current = setTimeout(refresh, 150);
    });
    return () => {
      unsubscribe();
      if (pending.current) clearTimeout(pending.current);
    };
  }, [day, ready, refresh]);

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
