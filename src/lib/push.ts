import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { backend } from '@/lib/backend';

/**
 * Registers this phone for reply notifications (live server, phone app, EAS project only).
 * The server side is `supabase/functions/notify-replies`. Returns why it didn't, if it didn't.
 */
export async function registerReplyPush(): Promise<'ok' | 'demo' | 'web' | 'denied' | 'no-project' | 'error'> {
  if (backend.mode !== 'live') return 'demo';
  if (Platform.OS === 'web') return 'web';
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) return 'no-project';
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const N: typeof import('expo-notifications') = require('expo-notifications');
  try {
    const perm = await N.requestPermissionsAsync();
    if (!perm.granted) return 'denied';
    const { data } = await N.getExpoPushTokenAsync({ projectId });
    await backend.savePushToken(data);
    return 'ok';
  } catch {
    return 'error';
  }
}

/** Calls `open` with the thread link when a reply notification is tapped. Returns unsubscribe. */
export function onPushTap(open: (url: string) => void): () => void {
  if (Platform.OS === 'web') return () => {};
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const N: typeof import('expo-notifications') = require('expo-notifications');
  const sub = N.addNotificationResponseReceivedListener((r) => {
    const url = r.notification.request.content.data?.url;
    if (typeof url === 'string' && url.startsWith('/thread/')) open(url);
  });
  return () => sub.remove();
}
