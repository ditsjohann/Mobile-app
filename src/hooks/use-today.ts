import { useEffect, useState } from 'react';

import { dayKeyFor, msUntilNextSpark, type DayKey } from '@/lib/daily';

/** Current UTC day key; flips automatically at the global midnight rollover. */
export function useToday(): DayKey {
  const [day, setDay] = useState(dayKeyFor);
  useEffect(() => {
    const t = setTimeout(() => setDay(dayKeyFor()), msUntilNextSpark() + 250);
    return () => clearTimeout(t);
  }, [day]);
  return day;
}

/** Ticks every `intervalMs`, returning Date.now(). */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}
