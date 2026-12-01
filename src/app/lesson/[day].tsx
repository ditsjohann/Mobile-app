import { router, Stack, useLocalSearchParams } from 'expo-router';

import { Button } from '@/components/button';
import { View } from 'react-native';

import { TiltCard } from '@/components/fx/tilt-card';
import { LessonChapters } from '@/components/lesson-body';
import { LessonHero } from '@/components/lesson-hero';
import { KipSays } from '@/components/mascot';
import { PostItem } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useCommunity } from '@/hooks/use-community';
import { useSpark } from '@/hooks/use-spark';
import { useToday } from '@/hooks/use-today';
import { dayIndex, formatDay, lessonById, sparkNumber } from '@/lib/daily';

export default function PastLessonScreen() {
  const { day = '', id } = useLocalSearchParams<{ day: string; id?: string }>();
  const today = useToday();
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(day) && dayIndex(day) >= 0 && day <= today;

  if (!valid) {
    return (
      <Screen safeTop={false}>
        <Stack.Screen options={{ title: 'NOT YET' }} />
        <View style={{ paddingTop: 80 }}>
          <KipSays mood="think">No peeking! This page hasn’t been torn off yet. Everyone finds out at the same moment.</KipSays>
        </View>
      </Screen>
    );
  }
  return <PastLesson day={day} id={id} />;
}

function PastLesson({ day, id }: { day: string; id?: string }) {
  const app = useApp();
  const spark = useSpark(day);
  const lesson = lessonById(id) ?? spark.lesson;
  const noteKey = `${day}:${lesson.id}`;
  const { posts, toggleLike } = useCommunity({ day, lessonId: lesson.id });
  const top = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 4);

  return (
    <Screen safeTop={false}>
      <Stack.Screen options={{ title: formatDay(day, { weekday: 'short', month: 'short' }).toUpperCase() }} />
      <TiltCard>
        <LessonHero lesson={lesson} spark={sparkNumber(day)} world={spark.world && spark.lesson.id === lesson.id} />
      </TiltCard>
      {!app.learned[day] && (
        <View style={{ marginTop: Space.xl }}>
          <KipSays mood="sleep">You missed this one. Catch up any time; streaks only count the day itself.</KipSays>
        </View>
      )}
      <LessonChapters
        lesson={lesson}
        note={app.notes[noteKey]}
        bestScore={app.scores[noteKey]}
        onSaveNote={(t) => app.saveNote(noteKey, t)}
        onQuizDone={(s) => app.saveScore(noteKey, Math.max(s, app.scores[noteKey] ?? 0))}
        finale={
          <View style={{ gap: Space.md, marginTop: Space.md }}>
            <Button
              label="Open the room"
              icon="chatbubbles-outline"
              variant="secondary"
              onPress={() => router.push({ pathname: '/room/[day]', params: { day, id: lesson.id } })}
            />
            {top.length > 0 ? (
            <View style={{ marginTop: Space.lg }}>
              <Text variant="overline" tone="textSecondary">
                Top from the room
              </Text>
              {top.map((p) => (
                <PostItem key={p.id} post={p} isMine={p.authorId === app.userId} myName={app.name} onLike={() => toggleLike(p)} />
              ))}
            </View>
          ) : null}
          </View>
        }
      />
    </Screen>
  );
}
