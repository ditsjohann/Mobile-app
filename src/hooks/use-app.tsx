import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ThemePrefContext } from '@/hooks/use-colors';
import { TextScaleContext } from '@/hooks/use-text-scale';

import { backend, type CodeFlow, type Post, type ReportReason } from '@/lib/backend';
import { addDays, dayKeyFor, DEFAULT_PREFS, type DayKey, type Prefs } from '@/lib/daily';
import { play, setSoundEnabled } from '@/lib/sound';
import { storage } from '@/lib/storage';
import { decodeTransfer, encodeTransfer } from '@/lib/transfer';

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
  /** posts you reported (hidden for you) */
  hidden: Record<string, true>;
  /** people you blocked: authorId -> name */
  blocked: Record<string, { name: string; at: string }>;
  /** threads you follow */
  following: Record<string, FollowedThread>;
  /** last time you opened Activity */
  activitySeenAt: string | null;
  settings: Settings;
}

export interface FollowedThread {
  title: string;
  day: DayKey;
  lessonId: string;
  /** when you started following: older replies don't count as new */
  at: string;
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
  /** push notifications for replies in threads you follow (live, phone app) */
  replyAlerts: boolean;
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
  hidden: {},
  blocked: {},
  following: {},
  activitySeenAt: null,
  settings: { sound: true, textScale: 1, reminder: false, reminderTime: 'release', theme: 'system', quick: false, replyAlerts: false },
};

/** Combines two profiles (another device's, or a transfer code) without losing progress on either. */
function mergeProfiles(base: Profile, other: Partial<Profile>, preferOther: boolean): Profile {
  const o = { ...EMPTY, ...other, settings: { ...EMPTY.settings, ...other.settings } } as Profile;
  const pick = <T,>(a: T, b: T) => (preferOther ? b : a);
  const scores = { ...base.scores };
  Object.entries(o.scores).forEach(([k, v]) => (scores[k] = Math.max(v, scores[k] ?? 0)));
  const seen = [base.activitySeenAt, o.activitySeenAt].filter(Boolean).sort().pop() ?? null;
  return {
    name: o.name && preferOther ? o.name : base.name,
    onboarded: base.onboarded || o.onboarded,
    prefs: o.onboarded ? pick(base.prefs, o.prefs) : base.prefs,
    learned: { ...o.learned, ...base.learned },
    history: { ...o.history, ...base.history },
    ratings: { ...o.ratings, ...base.ratings },
    revealed: { ...o.revealed, ...base.revealed },
    opened: { ...o.opened, ...base.opened },
    skippedCarry: base.skippedCarry ?? o.skippedCarry,
    bookmarks: { ...o.bookmarks, ...base.bookmarks },
    notes: { ...o.notes, ...base.notes },
    scores,
    freezes: Math.max(base.freezes, o.freezes),
    frozen: { ...o.frozen, ...base.frozen },
    hidden: { ...o.hidden, ...base.hidden },
    blocked: { ...o.blocked, ...base.blocked },
    following: { ...o.following, ...base.following },
    activitySeenAt: seen,
    settings: pick(base.settings, o.settings),
  };
}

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
  // Safety
  report(post: Post, reason: ReportReason): void;
  block(authorId: string, name: string): void;
  unblock(authorId: string): void;
  /** shows posts you reported again */
  unhideAll(): void;
  /** true if this post should be hidden for you (reported, or its author blocked) */
  isHidden(post: Post): boolean;
  // Following
  follow(thread: Post): void;
  unfollow(threadId: string): void;
  markActivitySeen(): void;
  // Accounts & sync
  /** email sign-in is available (live server) */
  accounts: boolean;
  email: string | null;
  syncState: 'off' | 'synced' | 'syncing' | 'error';
  sendCode(email: string): Promise<CodeFlow>;
  verifyCode(email: string, code: string, flow: CodeFlow): Promise<void>;
  signOut(): Promise<void>;
  exportCode(): string;
  /** Merges a transfer code into this device. Returns how many learned days it added. */
  importCode(code: string): number;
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
  const [email, setEmail] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<AppState['syncState']>('off');
  const today = dayKeyFor();

  /** Pulls your synced profile and merges it in (yours from the cloud wins for name and settings). */
  const pullAndMerge = useCallback(async () => {
    setSyncState('syncing');
    try {
      const remote = await backend.pullProfile();
      if (remote?.data && typeof remote.data === 'object') setProfile((p) => mergeProfiles(p, remote.data as Partial<Profile>, true));
      setSyncState('synced');
    } catch {
      setSyncState('error');
    }
  }, []);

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
        if (backend.accounts) {
          const mail = await backend.getEmail();
          setEmail(mail);
          if (mail) await pullAndMerge();
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Could not connect');
      }
      setReady(true);
    })();
  }, [pullAndMerge]);

  // Signed in: push changes to the cloud a moment after they happen.
  useEffect(() => {
    if (!ready || !email) return;
    const t = setTimeout(() => {
      backend
        .pushProfile(profile)
        .then(() => setSyncState('synced'))
        .catch(() => setSyncState('error'));
    }, 2000);
    return () => clearTimeout(t);
  }, [profile, ready, email]);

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

  // Stable identity: screens call it from effect cleanups.
  const markActivitySeen = useCallback(() => setProfile((p) => ({ ...p, activitySeenAt: new Date().toISOString() })), []);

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

      report: (post, reason) => {
        setProfile((p) => ({ ...p, hidden: { ...p.hidden, [post.id]: true } }));
        backend.report(post, reason).catch(() => {});
      },
      block: (authorId, name) => setProfile((p) => ({ ...p, blocked: { ...p.blocked, [authorId]: { name, at: new Date().toISOString() } } })),
      unblock: (authorId) =>
        setProfile((p) => {
          const blocked = { ...p.blocked };
          delete blocked[authorId];
          return { ...p, blocked };
        }),
      unhideAll: () => setProfile((p) => ({ ...p, hidden: {} })),
      isHidden: (post) => !!profile.hidden[post.id] || !!profile.blocked[post.authorId],

      follow: (thread) => {
        if (profile.following[thread.id]) return;
        setProfile((p) => ({
          ...p,
          following: { ...p.following, [thread.id]: { title: thread.title ?? '', day: thread.day, lessonId: thread.lessonId, at: new Date().toISOString() } },
        }));
        if (!thread.sample) backend.setFollow(thread.id, true).catch(() => {});
      },
      unfollow: (threadId) => {
        setProfile((p) => {
          const following = { ...p.following };
          delete following[threadId];
          return { ...p, following };
        });
        backend.setFollow(threadId, false).catch(() => {});
      },
      markActivitySeen,

      accounts: backend.accounts,
      email,
      syncState,
      sendCode: (mail) => backend.sendCode(mail.trim().toLowerCase()),
      verifyCode: async (mail, code, flow) => {
        const id = await backend.verifyCode(mail.trim().toLowerCase(), code, flow);
        setUserId(id);
        setEmail(await backend.getEmail());
        await pullAndMerge();
      },
      signOut: async () => {
        setUserId(await backend.signOut());
        setEmail(null);
        setSyncState('off');
      },
      exportCode: () => encodeTransfer(profile),
      importCode: (code) => {
        const incoming = decodeTransfer(code) as Partial<Profile>;
        const before = Object.keys(profile.learned).length;
        const merged = mergeProfiles(profile, incoming, true);
        setProfile(merged);
        return Object.keys(merged.learned).length - before;
      },
    };
  }, [profile, ready, userId, error, markLearned, today, freezeUsedOn, email, syncState, pullAndMerge, markActivitySeen]);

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
