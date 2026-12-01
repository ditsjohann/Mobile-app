import { storage as AsyncStorage } from '@/lib/storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { backend } from '@/lib/backend';
import { addDays, dayKeyFor, type DayKey } from '@/lib/daily';

const PROFILE_KEY = 'spark:profile:v1';

const ADJ = ['Curious', 'Bright', 'Bold', 'Gentle', 'Swift', 'Clever', 'Sunny', 'Brave', 'Witty', 'Calm'];
const ANIMAL = ['Otter', 'Falcon', 'Panda', 'Fox', 'Heron', 'Lynx', 'Koala', 'Orca', 'Gecko', 'Wren'];
const randomName = () =>
  `${ADJ[Math.floor(Math.random() * ADJ.length)]} ${ANIMAL[Math.floor(Math.random() * ANIMAL.length)]}`;

interface Profile {
  name: string;
  /** dayKey -> ISO timestamp when learned */
  learned: Record<DayKey, string>;
  /** dayKey -> your star rating */
  ratings: Record<DayKey, number>;
  /** days whose sealed card you've opened */
  revealed: Record<DayKey, true>;
}

interface AppState extends Profile {
  ready: boolean;
  userId: string;
  mode: 'demo' | 'live';
  error: string | null;
  streak: number;
  bestStreak: number;
  setName(name: string): void;
  markLearned(day: DayKey): Promise<void>;
  rememberRating(day: DayKey, rating: number): void;
  reveal(day: DayKey): void;
}

const Ctx = createContext<AppState | null>(null);

function computeStreaks(learned: Record<DayKey, string>, today: DayKey) {
  const days = new Set(Object.keys(learned));
  // Current streak counts back from today (or yesterday, so it isn't “lost” before you open the app).
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  let best = 0;
  for (const d of days) {
    if (days.has(addDays(d, -1))) continue; // not the start of a run
    let len = 0;
    let c = d;
    while (days.has(c)) {
      len++;
      c = addDays(c, 1);
    }
    best = Math.max(best, len);
  }
  return { streak, bestStreak: best };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>({ name: '', learned: {}, ratings: {}, revealed: {} });
  const [ready, setReady] = useState(false);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(PROFILE_KEY);
        const saved: Partial<Profile> = raw ? JSON.parse(raw) : {};
        setProfile({
          name: saved.name || randomName(),
          learned: saved.learned ?? {},
          ratings: saved.ratings ?? {},
          revealed: saved.revealed ?? {},
        });
      } catch {
        setProfile((p) => ({ ...p, name: p.name || randomName() }));
      }
      try {
        setUserId(await backend.init());
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Could not connect');
      }
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile)).catch(() => {});
  }, [profile, ready]);

  const markLearned = useCallback(async (day: DayKey) => {
    setProfile((p) => (p.learned[day] ? p : { ...p, learned: { ...p.learned, [day]: new Date().toISOString() } }));
    try {
      await backend.markLearned(day);
    } catch {
      // Progress is kept locally; the global counter will just miss this one.
    }
  }, []);

  const value = useMemo<AppState>(() => {
    const today = dayKeyFor();
    return {
      ...profile,
      ...computeStreaks(profile.learned, today),
      ready,
      userId,
      mode: backend.mode,
      error,
      setName: (name) => setProfile((p) => ({ ...p, name: name.slice(0, 40) })),
      markLearned,
      rememberRating: (day, rating) => setProfile((p) => ({ ...p, ratings: { ...p.ratings, [day]: rating } })),
      reveal: (day) => setProfile((p) => ({ ...p, revealed: { ...p.revealed, [day]: true } })),
    };
  }, [profile, ready, userId, error, markLearned]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
