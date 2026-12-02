import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState as RNAppState } from 'react-native';

import { backend, type Post } from '@/lib/backend';
import { useApp } from './use-app';

interface Activity {
  /** replies in threads you follow, newest first */
  items: Post[];
  /** how many arrived since you last opened Activity */
  unread: number;
  isNew(p: Post): boolean;
  loaded: boolean;
  refresh(): Promise<void>;
}

const Ctx = createContext<Activity | null>(null);

/** Watches the threads you follow for new replies (for the inbox and the Community badge). */
export function ActivityProvider({ children }: { children: ReactNode }) {
  const app = useApp();
  const { ready, following, activitySeenAt, isHidden, userId } = app;
  const [items, setItems] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);
  const ids = useMemo(() => Object.keys(following).sort(), [following]);
  const idsKey = ids.join(',');
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refresh = useCallback(async () => {
    try {
      setItems(idsKey ? await backend.listReplies(idsKey.split(',')) : []);
    } catch {
      // Keep what we had; try again on the next tick.
    } finally {
      setLoaded(true);
    }
  }, [idsKey]);

  useEffect(() => {
    if (!ready) return;
    pending.current = setTimeout(refresh, 0);
    const poll = setInterval(refresh, 60_000);
    const sub = RNAppState.addEventListener('change', (s) => s === 'active' && refresh());
    // Live updates from the rooms your followed threads live in.
    const rooms = [...new Set(Object.values(following).map((f) => `${f.day}|${f.lessonId}`))];
    const offs = rooms.map((r) => {
      const [day, lessonId] = r.split('|');
      return backend.subscribe({ day, lessonId }, () => {
        if (pending.current) clearTimeout(pending.current);
        pending.current = setTimeout(refresh, 300);
      });
    });
    return () => {
      clearInterval(poll);
      sub.remove();
      offs.forEach((off) => off());
      if (pending.current) clearTimeout(pending.current);
    };
  }, [ready, refresh, following]);

  const value = useMemo<Activity>(() => {
    const visible = items.filter((p) => !isHidden(p) && p.authorId !== userId && following[p.parentId ?? '']);
    const isNew = (p: Post) => {
      const since = [activitySeenAt, following[p.parentId ?? '']?.at].filter(Boolean).sort().pop();
      return !since || p.createdAt > since;
    };
    return { items: visible, unread: visible.filter(isNew).length, isNew, loaded, refresh };
  }, [items, isHidden, userId, following, activitySeenAt, loaded, refresh]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useActivity() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useActivity must be used inside <ActivityProvider>');
  return ctx;
}
