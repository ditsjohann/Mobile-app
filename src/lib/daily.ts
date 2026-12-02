import { CATEGORY_IDS, type CategoryId } from '@/constants/theme';
import { LESSONS, LESSON_BY_ID } from '@/data/lessons';
import type { Lesson } from '@/data/types';

/**
 * Every lesson of a day is shared: anyone learning History today gets the
 * same History lesson, and the world's Spark is one of those. We use UTC days
 * so the switch happens at the same moment worldwide.
 */
const DAY_MS = 86_400_000;
const LAUNCH_UTC = Date.UTC(2026, 0, 1); // Spark #1

export type DayKey = string; // "YYYY-MM-DD" (UTC)

export interface Prefs {
  /** 'world' = totally random, the same Spark as everyone; 'mix' = your chosen topics */
  mode: 'world' | 'mix';
  topics: CategoryId[];
}

export const DEFAULT_PREFS: Prefs = { mode: 'world', topics: [] };

export function dayKeyFor(date: Date = new Date()): DayKey {
  return date.toISOString().slice(0, 10);
}

export function dateFromKey(key: DayKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(key: DayKey, delta: number): DayKey {
  return dayKeyFor(new Date(dateFromKey(key).getTime() + delta * DAY_MS));
}

export function dayIndex(key: DayKey): number {
  return Math.floor((dateFromKey(key).getTime() - LAUNCH_UTC) / DAY_MS);
}

export function sparkNumber(key: DayKey): number {
  return dayIndex(key) + 1;
}

export function msUntilNextSpark(now: number = Date.now()): number {
  return DAY_MS - (now % DAY_MS);
}

// Deterministic PRNG (mulberry32): identical on every device.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function shuffled<T>(items: T[], seed: number): T[] {
  const rand = mulberry32(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Each topic walks one fixed, shuffled order of its lessons, one step per day. */
const ORDER = Object.fromEntries(
  CATEGORY_IDS.map((c) => {
    const list = LESSONS.filter((l) => l.category === c).sort((a, b) => a.id.localeCompare(b.id));
    return [c, shuffled(list, hash(`topic:${c}`))];
  }),
) as Record<CategoryId, Lesson[]>;

/**
 * The lesson everyone learning `category` gets on `day`. Consecutive days
 * always give different lessons, and the cycle never reshuffles, so a lesson
 * comes back only after the whole topic has been shown.
 */
export function lessonFor(category: CategoryId, day: DayKey): Lesson {
  const list = ORDER[category];
  const n = list.length;
  const i = dayIndex(day) + (hash(category) % n);
  return list[((i % n) + n) % n];
}

/**
 * A person's schedule: each day, out of the lessons of the day for their topics,
 * they get the one they have gone longest without seeing. Ties go to the
 * world's Spark (so more people share a room), then to a fixed daily order.
 * It's a pure function of the topics and the date, simulated from launch day
 * and cached, so every device agrees.
 */
type Schedule = { ids: string[]; cats: CategoryId[] };
const schedules = new Map<string, Schedule>();

function schedule(topics: CategoryId[], upTo: number, preferWorld: boolean): Schedule {
  const key = `${preferWorld ? 'w' : 'm'}:${topics.join(',')}`;
  let s = schedules.get(key);
  if (!s) {
    s = { ids: [], cats: [] };
    schedules.set(key, s);
  }
  const lastSeen = new Map<string, number>();
  s.ids.forEach((id, i) => lastSeen.set(id, i));
  for (let i = s.ids.length; i <= upTo; i++) {
    const day = dayKeyFor(new Date(LAUNCH_UTC + i * DAY_MS));
    const world = preferWorld ? worldCategory(day) : undefined;
    const tie = mulberry32(hash(`tie:${i}`));
    let best: { cat: CategoryId; id: string; score: number } | undefined;
    for (const cat of topics) {
      const id = lessonFor(cat, day).id;
      const seen = lastSeen.get(id);
      const score = (seen === undefined ? 1e6 : i - seen) * 10 + (cat === world ? 5 : 0) + tie();
      if (!best || score > best.score) best = { cat, id, score };
    }
    s.ids.push(best!.id);
    s.cats.push(best!.cat);
    lastSeen.set(best!.id, i);
  }
  return s;
}

/** The world's topic of the day: the same for everyone, never a lesson seen recently. */
export function worldCategory(day: DayKey): CategoryId {
  const i = Math.max(0, dayIndex(day));
  return schedule(CATEGORY_IDS, i, false).cats[i];
}

export function worldLesson(day: DayKey): Lesson {
  return lessonFor(worldCategory(day), day);
}

/** The Spark for someone with these preferences. */
export function sparkFor(day: DayKey, prefs: Prefs): { lesson: Lesson; world: boolean } {
  const world = worldLesson(day);
  if (prefs.mode === 'world' || prefs.topics.length === 0) return { lesson: world, world: true };
  const topics = CATEGORY_IDS.filter((c) => prefs.topics.includes(c));
  const i = Math.max(0, dayIndex(day));
  const id = schedule(topics, i, true).ids[i];
  const lesson = LESSON_BY_ID[id];
  return { lesson, world: lesson.id === world.id };
}

/** The most recent day (up to `today`) a lesson was its topic's lesson of the day. */
export function lastDayFor(lesson: Lesson, today: DayKey): DayKey {
  const n = ORDER[lesson.category].length;
  for (let k = 0; k < n; k++) {
    const d = addDays(today, -k);
    if (lessonFor(lesson.category, d).id === lesson.id) return d;
  }
  return today;
}

export function lessonById(id: string | undefined): Lesson | undefined {
  return id ? LESSON_BY_ID[id] : undefined;
}

export function formatDay(key: DayKey, opts: Intl.DateTimeFormatOptions = {}) {
  return dateFromKey(key).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
    ...opts,
  });
}

export function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

/** “just now” or “5m ago”. */
export function ago(iso: string) {
  const t = timeAgo(iso);
  return t === 'just now' ? t : `${t} ago`;
}

export function timeAgo(iso: string, now = Date.now()) {
  const diff = Math.max(0, now - new Date(iso).getTime()) / 1000;
  if (diff < 45) return 'just now';
  if (diff < 3600) return `${Math.round(diff / 60)}m`;
  if (diff < 86400) return `${Math.round(diff / 3600)}h`;
  return `${Math.round(diff / 86400)}d`;
}
