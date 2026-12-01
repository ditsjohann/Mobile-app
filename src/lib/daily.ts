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

const cache = new Map<string, unknown[]>();
function cycle<T>(key: string, items: T[], cycleNo: number): T[] {
  const k = `${key}:${cycleNo}`;
  let v = cache.get(k) as T[] | undefined;
  if (!v) {
    v = shuffled(items, hash(key) + cycleNo * 7919);
    cache.set(k, v);
  }
  return v;
}

function pick<T>(key: string, items: T[], idx: number): T {
  const n = items.length;
  return cycle(key, items, Math.floor(idx / n))[((idx % n) + n) % n];
}

const BY_CATEGORY = Object.fromEntries(
  CATEGORY_IDS.map((c) => [c, LESSONS.filter((l) => l.category === c).sort((a, b) => a.id.localeCompare(b.id))]),
) as Record<CategoryId, Lesson[]>;

/** The lesson everyone learning `category` gets on `day`. No repeats until the category is exhausted. */
export function lessonFor(category: CategoryId, day: DayKey): Lesson {
  return pick(`cat:${category}`, BY_CATEGORY[category], dayIndex(day));
}

/** The world's Spark: a random topic each day, the same for everyone. */
export function worldCategory(day: DayKey): CategoryId {
  return pick('world', CATEGORY_IDS, dayIndex(day));
}

export function worldLesson(day: DayKey): Lesson {
  return lessonFor(worldCategory(day), day);
}

/**
 * The Spark for someone with these preferences. If the world's topic is in
 * your mix, you get the world's Spark; otherwise your topics take turns.
 */
export function sparkFor(day: DayKey, prefs: Prefs): { lesson: Lesson; world: boolean } {
  const world = worldCategory(day);
  if (prefs.mode === 'world' || prefs.topics.length === 0 || prefs.topics.includes(world)) {
    return { lesson: lessonFor(world, day), world: true };
  }
  const topics = CATEGORY_IDS.filter((c) => prefs.topics.includes(c));
  const cat = topics[((dayIndex(day) % topics.length) + topics.length) % topics.length];
  return { lesson: lessonFor(cat, day), world: false };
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

export function timeAgo(iso: string, now = Date.now()) {
  const diff = Math.max(0, now - new Date(iso).getTime()) / 1000;
  if (diff < 45) return 'just now';
  if (diff < 3600) return `${Math.round(diff / 60)}m`;
  if (diff < 86400) return `${Math.round(diff / 3600)}h`;
  return `${Math.round(diff / 86400)}d`;
}
