import { LESSONS, type Lesson } from '@/data/lessons';

/**
 * Every person on Earth sees the same Spark at the same moment.
 * We use UTC days so the switch happens simultaneously worldwide.
 */
const DAY_MS = 86_400_000;
const LAUNCH_UTC = Date.UTC(2026, 0, 1); // Spark #1

export type DayKey = string; // "YYYY-MM-DD" (UTC)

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

// Small deterministic PRNG (mulberry32) — identical on every device.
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

const cycleCache = new Map<number, Lesson[]>();

/** Lessons are shuffled once per cycle, so nothing repeats until all have been shown. */
function cycleOrder(cycle: number): Lesson[] {
  let order = cycleCache.get(cycle);
  if (!order) {
    const rand = mulberry32(0x5a4c + cycle * 7919);
    order = [...LESSONS].sort((a, b) => a.id.localeCompare(b.id));
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    cycleCache.set(cycle, order);
  }
  return order;
}

export function lessonForDay(key: DayKey): Lesson {
  const idx = dayIndex(key);
  const n = LESSONS.length;
  const cycle = Math.floor(idx / n);
  const pos = ((idx % n) + n) % n;
  return cycleOrder(cycle)[pos];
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
