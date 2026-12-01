import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { KipSays } from '@/components/mascot';
import { RoomView } from '@/components/room/room-view';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useToday } from '@/hooks/use-today';
import type { PostKind } from '@/lib/backend';
import { dayIndex, formatDay, lessonById } from '@/lib/daily';

/** A room from any day (read-only unless it's today). */
export default function RoomScreen() {
  const { day = '', id, tab: tabParam } = useLocalSearchParams<{ day: string; id?: string; tab?: string }>();
  const today = useToday();
  const lesson = lessonById(id);
  const [tab, setTab] = useState<PostKind>(tabParam === 'review' ? 'review' : 'discussion');
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(day) && dayIndex(day) >= 0 && day <= today && lesson;

  return (
    <Screen safeTop={false}>
      <Stack.Screen options={{ title: 'ROOM' }} />
      {!valid || !lesson ? (
        <KipSays mood="think">This room doesn’t exist (yet).</KipSays>
      ) : (
        <View style={{ gap: Space.md }}>
          <View>
            <Text variant="mono" tone="textSecondary">
              {formatDay(day)}
            </Text>
            <Text variant="display" style={{ fontSize: 36, lineHeight: 36, marginTop: 4 }}>
              {lesson.title}
            </Text>
          </View>
          <RoomView day={day} lessonId={lesson.id} canPost={day === today} tab={tab} onTab={setTab} />
        </View>
      )}
    </Screen>
  );
}
