import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { KipSays } from '@/components/mascot';
import { EditForm } from '@/components/room/parts';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useCommunity } from '@/hooks/use-community';
import { useToday } from '@/hooks/use-today';
import { lessonById } from '@/lib/daily';

export default function NewThread() {
  const { day = '', lessonId = '' } = useLocalSearchParams<{ day: string; lessonId: string }>();
  const app = useApp();
  const today = useToday();
  const lesson = lessonById(lessonId);
  const { post } = useCommunity({ day, lessonId });

  if (!lesson || day !== today) {
    return (
      <Screen safeTop={false}>
        <KipSays mood="sad">Threads can only be started in today’s room.</KipSays>
      </Screen>
    );
  }

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38 }}>
        New thread
      </Text>
      <Text variant="mono" tone="textSecondary" style={{ marginTop: Space.sm, marginBottom: Space.lg }}>
        In the room for {lesson.title}
      </Text>
      <KipSays mood="idle" size={44}>
        Ask a question, share a tip or show your result. A clear title helps people find it.
      </KipSays>
      <View style={{ height: Space.lg }} />
      <EditForm
        initial={{}}
        withTitle
        submitLabel="Post thread"
        placeholder="What do you want to talk about?"
        onSave={async (e) => {
          const created = await post({ day, lessonId, kind: 'discussion', title: e.title ?? '', body: e.body ?? '', rating: null, authorName: app.name });
          router.replace({ pathname: '/thread/[id]', params: { id: created.id } });
        }}
      />
    </Screen>
  );
}
