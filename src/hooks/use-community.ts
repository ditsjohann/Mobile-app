import { useCallback, useEffect, useRef, useState } from 'react';

import { backend, type DayStats, type NewPost, type Post, type PostEdit, type SparkKey } from '@/lib/backend';
import { useApp } from './use-app';

const EMPTY: DayStats = { learners: 0, ratingAvg: null, ratingCount: 0, posts: 0 };

/** Live posts + stats for one lesson on one day. Re-fetches whenever the backend reports a change. */
export function useCommunity({ day, lessonId }: SparkKey) {
  const { ready, follow, isHidden } = useApp();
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

  const post = useCallback(
    async (input: NewPost) => {
      const created = await backend.createPost(input);
      // You follow threads you start, so you hear about replies.
      if (created.kind === 'discussion') follow(created);
      await refresh();
      return created;
    },
    [refresh, follow],
  );

  const edit = useCallback(
    async (p: Post, changes: PostEdit) => {
      await backend.updatePost(p, changes);
      await refresh();
    },
    [refresh],
  );

  const remove = useCallback(
    async (p: Post) => {
      setPosts((list) => list.filter((x) => x.id !== p.id));
      await backend.deletePost(p);
      await refresh();
    },
    [refresh],
  );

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

  // Reported posts and blocked people are hidden for you.
  const visible = posts.filter((p) => !isHidden(p));
  return { posts: visible, stats, loading, error, refresh, post, edit, remove, toggleLike };
}

/** One thread with its replies, kept live while the room changes. */
export function useThread(id: string) {
  const { ready, follow, isHidden } = useApp();
  const [data, setData] = useState<{ thread: Post; replies: Post[] } | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [room, setRoom] = useState<SparkKey | null>(null);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refresh = useCallback(async () => {
    try {
      const r = await backend.getThread(id);
      setData(r);
      setState(r ? 'ready' : 'missing');
      if (r) setRoom((k) => (k?.day === r.thread.day && k.lessonId === r.thread.lessonId ? k : { day: r.thread.day, lessonId: r.thread.lessonId }));
    } catch {
      setState('missing');
    }
  }, [id]);

  useEffect(() => {
    if (!ready) return;
    pending.current = setTimeout(refresh, 0);
    return () => {
      if (pending.current) clearTimeout(pending.current);
    };
  }, [ready, refresh]);

  useEffect(() => {
    if (!room) return;
    return backend.subscribe(room, () => {
      if (pending.current) clearTimeout(pending.current);
      pending.current = setTimeout(refresh, 150);
    });
  }, [room, refresh]);

  const reply = useCallback(
    async (input: NewPost) => {
      await backend.createPost(input);
      // Replying follows the thread.
      const thread = data?.thread;
      if (thread) follow(thread);
      await refresh();
    },
    [refresh, follow, data],
  );
  const edit = useCallback(
    async (p: Post, changes: PostEdit) => {
      await backend.updatePost(p, changes);
      await refresh();
    },
    [refresh],
  );
  const remove = useCallback(
    async (p: Post) => {
      await backend.deletePost(p);
      await refresh();
    },
    [refresh],
  );
  const toggleLike = useCallback(
    async (p: Post) => {
      const flip = (x: Post) => (x.id === p.id ? { ...x, likedByMe: !x.likedByMe, likes: x.likes + (x.likedByMe ? -1 : 1) } : x);
      setData((d) => (d ? { thread: flip(d.thread), replies: d.replies.map(flip) } : d));
      try {
        await backend.toggleLike(p);
      } finally {
        refresh();
      }
    },
    [refresh],
  );

  const hiddenThread = data?.thread && isHidden(data.thread);
  return {
    thread: data?.thread ?? null,
    replies: (data?.replies ?? []).filter((r) => !isHidden(r)),
    /** replies hidden because you reported them or blocked their author */
    hiddenCount: (data?.replies ?? []).filter((r) => isHidden(r)).length,
    state: hiddenThread ? ('hidden' as const) : state,
    reply,
    edit,
    remove,
    toggleLike,
    refresh,
  };
}

/** Everything you've posted, across all rooms. */
export function useMine() {
  const { ready } = useApp();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);
  const refresh = useCallback(async () => {
    try {
      setPosts(await backend.listMine());
    } finally {
      setLoaded(true);
    }
  }, []);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(refresh, 0);
    return () => clearTimeout(t);
  }, [ready, refresh]);
  const edit = useCallback(
    async (p: Post, changes: PostEdit) => {
      await backend.updatePost(p, changes);
      await refresh();
    },
    [refresh],
  );
  const remove = useCallback(
    async (p: Post) => {
      setPosts((list) => list.filter((x) => x.id !== p.id));
      await backend.deletePost(p);
      await refresh();
    },
    [refresh],
  );
  return { posts, loaded, refresh, edit, remove };
}
