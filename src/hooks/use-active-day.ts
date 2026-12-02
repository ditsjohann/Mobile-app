import { useState } from 'react';

import { addDays, type DayKey } from '@/lib/daily';
import { useApp } from './use-app';
import { useNow, useToday } from './use-today';

/** How long after the new page drops you can still finish the lesson you started. */
export const GRACE_HOURS = 3;
const DAY_MS = 86_400_000;

/**
 * The day the Today screen should show. Normally today; but if you tore off
 * yesterday's page and hadn't finished it when the new page dropped, you keep
 * it for a few hours, and finishing it still counts for yesterday.
 */
export function useActiveDay() {
  const app = useApp();
  const today = useToday();
  const now = useNow(30_000);
  const yesterday = addDays(today, -1);
  const [stay, setStay] = useState<DayKey | null>(null);
  const within = now % DAY_MS < GRACE_HOURS * 3600_000;
  const carried =
    within && Boolean(app.revealed[yesterday]) && app.skippedCarry !== yesterday && (!app.learned[yesterday] || stay === yesterday);
  const until = new Date(now - (now % DAY_MS) + GRACE_HOURS * 3600_000).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  return {
    day: carried ? yesterday : today,
    today,
    carried,
    until,
    /** Keep showing yesterday after finishing it, so you see your result. */
    keepOpen: () => setStay(yesterday),
    /** Leave yesterday's page and go to today's. */
    leave: () => {
      setStay(null);
      app.skipCarry(yesterday);
    },
  };
}
