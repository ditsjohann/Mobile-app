import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ThemePrefContext } from '@/hooks/use-colors';
import { TextScaleContext } from '@/hooks/use-text-scale';

import { backend } from '@/lib/backend';
import { addDays, dayKeyFor, DEFAULT_PREFS, type DayKey, type Prefs } from '@/lib/daily';
import { play, setSoundEnabled } from '@/lib/sound';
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
  /** dayKey -> the lesson you opened that day (keeps it if the day rolls over mid-lesson) */
  opened: Record<DayKey, string>;
  /** a day whose unfinished lesson you chose to leave behind after the switch */
  skippedCarry: DayKey | null;
  /** lessonId -> the day you saved it from */
  bookmarks: Record<string, { day: DayKey; at: string }>;
  /** `${day}:${lessonId}` -> your written answer */
  notes: Record<string, string>;
  /** `${day}:${lessonId}` -> quiz score */
  scores: Record<string, number>;
  /** streak freezes in the bank (earned every 7 days of streak, max 2) */
  freezes: number;
  /** days a freeze covered */
  frozen: Record<DayKey, true>;
  settings: Settings;
}

export interface Settings {
  sound: boolean;
  /** text size multiplier */
  textScale: number;
  /** daily reminder (phone app only) */
  reminder: boolean;
  /** 'release' = when the new page drops, else "HH:MM" local time */
  reminderTime: string;
  /** 'system' follows the phone */
  theme: 'system' | 'light' | 'dark';
  /** quick mode: the gist, the quiz and the challenge */
  quick: boolean;
}

const EMPTY: Profile = {
  name: '',
  onboarded: false,
  prefs: DEFAULT_PREFS,
  learned: {},
  history: {},
  ratings: {},
  revealed: {},
  opened: {},
  skippedCarry: null,
  bookmarks: {},
  notes: {},
  scores: {},
  freezes: 0,
  frozen: {},
  settings: { sound: true, textScale: 1, reminder: false, reminderTime: 'release', theme: 'system', quick: false },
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
  reveal(day: DayKey, lessonId: string): void;
  skipCarry(day: DayKey): void;
  toggleBookmark(lessonId: string, day: DayKey): void;
  saveNote(key: string, text: string): void;
  saveScore(key: string, score: number): void;
  setSettings(patch: Partial<Settings>): void;
  /** true right after a freeze saved the streak today (for a one-time message) */
  freezeUsedOn: DayKey | null;
}

const Ctx = createContext<AppState | null>(null);

function computeStreaks(learned: Record<DayKey, string>, frozen: Record<DayKey, true>, today: DayKey) {
  // Frozen days keep a streak alive but don't add to it.
  const kept = new Set([...Object.keys(learned), ...Object.keys(frozen)]);
  const days = kept;
  const count = (d: DayKey) => (learned[d] ? 1 : 0);
  // Counts back from today (or yesterday, so it isn't "lost" before you open the app).
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak += count(cursor);
    cursor = addDays(cursor, -1);
  }
  let best = 0;
  for (const d of days) {
    if (days.has(addDays(d, -1))) continue;
    let len = 0;
    let c = d;
    while (days.has(c)) {
      len += count(c);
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
  const [freezeUsedOn, setFreezeUsedOn] = useState<DayKey | null>(null);
  const today = dayKeyFor();

  useEffect(() => {
    (async () => {
      try {
        const raw = await storage.getItem(PROFILE_KEY);
        const saved: Partial<Profile> = raw ? JSON.parse(raw) : {};
        const loaded: Profile = { ...EMPTY, ...saved, settings: { ...EMPTY.settings, ...saved.settings }, name: saved.name || randomName() };
        // Streak freeze: if exactly yesterday was missed and you have a freeze, it covers that day.
        const now = dayKeyFor();
        const yesterday = addDays(now, -1);
        const before = addDays(now, -2);
        if (loaded.freezes > 0 && !loaded.learned[now] && !loaded.learned[yesterday] && !loaded.frozen[yesterday] && (loaded.learned[before] || loaded.frozen[before])) {
          loaded.freezes -= 1;
          loaded.frozen = { ...loaded.frozen, [yesterday]: true };
          setFreezeUsedOn(now);
        }
        setProfile(loaded);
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


  useEffect(() => setSoundEnabled(profile.settings.sound), [profile.settings.sound]);

  const markLearned = useCallback(async (day: DayKey, lessonId: string) => {
    setProfile((p) => {
      if (p.learned[day]) return p;
      const learned = { ...p.learned, [day]: new Date().toISOString() };
      const { streak } = computeStreaks(learned, p.frozen, day);
      // Every 7 days of streak earns a freeze (bank holds 2).
      const freezes = streak > 0 && streak % 7 === 0 ? Math.min(2, p.freezes + 1) : p.freezes;
      return { ...p, learned, freezes, history: { ...p.history, [day]: lessonId } };
    });
    play('success');
    try {
      await backend.markLearned({ day, lessonId });
    } catch {
      // Progress is kept locally; the global counter just misses this one.
    }
  }, []);

  const value = useMemo<AppState>(() => {
    return {
      ...profile,
      ...computeStreaks(profile.learned, profile.frozen, today),
      freezeUsedOn,
      ready,
      userId,
      mode: backend.mode,
      error,
      setName: (name) => {
        const next = name.slice(0, 40);
        setProfile((p) => ({ ...p, name: next }));
        backend.rename(next).catch(() => {});
      },
      setSettings: (patch) => setProfile((p) => ({ ...p, settings: { ...p.settings, ...patch } })),
      setPrefs: (prefs) => setProfile((p) => ({ ...p, prefs })),
      finishOnboarding: (prefs) => setProfile((p) => ({ ...p, prefs, onboarded: true })),
      markLearned,
      rememberRating: (day, rating) => setProfile((p) => ({ ...p, ratings: { ...p.ratings, [day]: rating } })),
      reveal: (day, lessonId) =>
        setProfile((p) => ({ ...p, revealed: { ...p.revealed, [day]: true }, opened: { ...p.opened, [day]: lessonId } })),
      skipCarry: (day) => setProfile((p) => ({ ...p, skippedCarry: day })),
      toggleBookmark: (lessonId, day) =>
        setProfile((p) => {
          const next = { ...p.bookmarks };
          if (next[lessonId]) delete next[lessonId];
          else next[lessonId] = { day, at: new Date().toISOString() };
          return { ...p, bookmarks: next };
        }),
      saveNote: (key, text) => setProfile((p) => ({ ...p, notes: { ...p.notes, [key]: text } })),
      saveScore: (key, score) => setProfile((p) => ({ ...p, scores: { ...p.scores, [key]: score } })),
    };
  }, [profile, ready, userId, error, markLearned, today, freezeUsedOn]);

  return (
    <Ctx.Provider value={value}>
      <ThemePrefContext.Provider value={profile.settings.theme}>
        <TextScaleContext.Provider value={profile.settings.textScale}>{children}</TextScaleContext.Provider>
      </ThemePrefContext.Provider>
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
