import { Platform } from 'react-native';

export type ReminderResult = 'scheduled' | 'off' | 'denied' | 'unsupported';

/** Local time at which the next page drops (00:00 UTC), e.g. "6:00 PM". */
export function releaseTimeLocal() {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

/** Reminder choices: when the page drops, or a fixed local time. */
export const REMINDER_TIMES = ['release', '07:00', '12:00', '18:00', '21:00'] as const;

export function reminderLabel(time: string) {
  if (time === 'release') return `When it drops (${releaseTimeLocal()})`;
  const [h, m] = time.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

/**
 * Schedules (or cancels) a daily local notification, either when the new page
 * drops or at a time you pick. Phone app only; browsers return 'unsupported'.
 */
export async function setDailyReminder(on: boolean, time = 'release'): Promise<ReminderResult> {
  if (Platform.OS === 'web') return 'unsupported';
  // Loaded lazily so the web build never touches the native module.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const N: typeof import('expo-notifications') = require('expo-notifications');
  try {
    await N.cancelAllScheduledNotificationsAsync();
    if (!on) return 'off';
    const perm = await N.requestPermissionsAsync();
    if (!perm.granted) return 'denied';
    if (Platform.OS === 'android') {
      await N.setNotificationChannelAsync('daily', { name: 'Daily Spark', importance: N.AndroidImportance.DEFAULT });
    }
    N.setNotificationHandler({
      handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
    });
    const at = new Date();
    if (time === 'release') at.setUTCHours(24, 0, 0, 0);
    else {
      const [h, m] = time.split(':').map(Number);
      at.setHours(h, m, 0, 0);
    }
    await N.scheduleNotificationAsync({
      content:
        time === 'release'
          ? { title: 'A new page just dropped', body: 'Tear off today’s Spark. Kip is waiting!' }
          : { title: 'Time for today’s Spark', body: 'One new thing, a few minutes. Kip is waiting!' },
      trigger: { type: N.SchedulableTriggerInputTypes.DAILY, hour: at.getHours(), minute: at.getMinutes(), channelId: 'daily' },
    });
    return 'scheduled';
  } catch {
    return 'unsupported';
  }
}
