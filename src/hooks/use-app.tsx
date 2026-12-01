import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { backend } from '@/lib/backend';
import { addDays, dayKeyFor, DEFAULT_PREFS, type DayKey, type Prefs } from '@/lib/daily';
import { storage } from '@/lib/storage';

const PROFILE_KEY = 'spark:profile:v2';

const ADJ = ['Curious', 'Bright', 'Bold', 'Gentle', 'Swift', 'Clever', 'Sunny', 'Brave', 'Witty', 'Calm'];
const ANIMAL = ['Otter', 'Falcon', 'Panda', 'Fox', 'Heron', 'Lynx', 'Koala', 'Orca', 'Gecko', 'Wren'];
const randomName = () =>
  `${ADJ[Math.floor(Math.random() * ADJ.length)]} ${ANIMAL[Math.floor(Math.random() * ANIMAL.length)]}`;

interface Profile {
  name: string;
  onboarded: boolean;
  prefs: Prefs;
  /** dayKey -> ISO time learned */
  learned: Record<DayKey, string>;
  /** dayKey -> lesson id you learned (keeps today stable if you change your mix) */
  history: Record<DayKey, string>;
  /** dayKey -> your star rating */
  ratings: Record<DayKey, number>;
  /** days whose page you've torn off */
  revealed: Record<DayKey, true>;
  /** `${day}:${lessonId}` -> your written answer */
  notes: Record<string, string>;
  /** `${day}:${lessonId}` -> quiz score */
  scores: Record<string, number>;
}

const EMPTY: Profile = {
  name: '',
  onboarded: false,
  prefs: DEFAULT_PREFS,
  learned: {},
  history: {},
  ratings: {},
  revealed: {},
  notes: {},
  scores: {},
};

interface AppState extends Profile {
  ready: boolean;
  userId: string;
  mode: 'demo' | 'live';
  error: string | null;
  streak: number;
  bestStreak: number;
  setName(name: string): void;
  setPrefs(prefs: Prefs): void;
  finishOnboarding(prefs: Prefs): void;
  markLearned(day: DayKey, lessonId: string): Promise<void>;
  rememberRating(day: DayKey, rating: number): void;
  reveal(day: DayKey): void;
  saveNote(key: string, text: string): void;
  saveScore(key: string, score: number): void;
}

const Ctx = createContext<AppState | null>(null);

function computeStreaks(learned: Record<DayKey, string>, today: DayKey) {
  const days = new Set(Object.keys(learned));
  // Counts back from today (or yesterday, so it isn't "lost" before you open the app).
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  let best = 0;
  for (const d of days) {
    if (days.has(addDays(d, -1))) continue;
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
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [ready, setReady] = useState(false);
  const [userId, setUserId] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await storage.getItem(PROFILE_KEY);
        const saved: Partial<Profile> = raw ? JSON.parse(raw) : {};
        setProfile({ ...EMPTY, ...saved, name: saved.name || randomName() });
      } catch {
        setProfile({ ...EMPTY, name: randomName() });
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
    if (ready) storage.setItem(PROFILE_KEY, JSON.stringify(profile)).catch(() => {});
  }, [profile, ready]);

  const markLearned = useCallback(async (day: DayKey, lessonId: string) => {
    setProfile((p) =>
      p.learned[day]
        ? p
        : { ...p, learned: { ...p.learned, [day]: new Date().toISOString() }, history: { ...p.history, [day]: lessonId } },
    );
    try {
      await backend.markLearned({ day, lessonId });
    } catch {
      // Progress is kept locally; the global counter just misses this one.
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
      setPrefs: (prefs) => setProfile((p) => ({ ...p, prefs })),
      finishOnboarding: (prefs) => setProfile((p) => ({ ...p, prefs, onboarded: true })),
      markLearned,
      rememberRating: (day, rating) => setProfile((p) => ({ ...p, ratings: { ...p.ratings, [day]: rating } })),
      reveal: (day) => setProfile((p) => ({ ...p, revealed: { ...p.revealed, [day]: true } })),
      saveNote: (key, text) => setProfile((p) => ({ ...p, notes: { ...p.notes, [key]: text } })),
      saveScore: (key, score) => setProfile((p) => ({ ...p, scores: { ...p.scores, [key]: score } })),
    };
  }, [profile, ready, userId, error, markLearned]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
