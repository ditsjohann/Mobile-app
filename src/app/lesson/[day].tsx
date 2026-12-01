import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { LessonBody } from '@/components/lesson-body';
import { TiltCard } from '@/components/fx/tilt-card';
import { LessonHero } from '@/components/lesson-hero';
import { Categories } from '@/constants/theme';
import { PostItem } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Stars } from '@/components/stars';
import { Text } from '@/components/text';
import { Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useToday } from '@/hooks/use-today';
import { dayIndex, formatDay, lessonForDay, sparkNumber } from '@/lib/daily';

export default function PastLessonScreen() {
  const { day = '' } = useLocalSearchParams<{ day: string }>();
  const today = useToday();
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(day) && dayIndex(day) >= 0 && day <= today;

  if (!valid) {
    return (
      <Screen tabs={false}>
        <Stack.Screen options={{ title: 'Not yet' }} />
        <Locked />
      </Screen>
    );
  }
  return <PastLesson day={day} />;
}

function PastLesson({ day }: { day: string }) {
  const c = useColors();
  const app = useApp();
  const lesson = lessonForDay(day);
  const { posts, stats, toggleLike } = useCommunity(day);
  const top = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5);

  return (
    <Screen tabs={false} aurora={[...Categories[lesson.category].gradient, c.accent]} contentContainerStyle={{ paddingTop: Space.sm, paddingBottom: Space.xxxl * 2 }}>
      <Stack.Screen options={{ title: formatDay(day, { weekday: 'short', month: 'short' }) }} />
      <TiltCard>
        <LessonHero lesson={lesson} spark={sparkNumber(day)} />
      </TiltCard>
      <View style={styles.summaryRow}>
        <Text variant="caption" tone="textSecondary">
          {stats.learners} learned · {stats.posts} posts
        </Text>
        {stats.ratingAvg != null && <Stars value={stats.ratingAvg} size={14} />}
      </View>
      {!app.learned[day] && (
        <Card tint={c.surfaceAlt} style={styles.note}>
          <Ionicons name="time-outline" size={18} color={c.textSecondary} />
          <Text variant="caption" tone="textSecondary" style={{ flex: 1 }}>
            You missed this one. Catch up any time — streaks only count the Spark of the day.
          </Text>
        </Card>
      )}
      <View style={{ marginTop: Space.xl }}>
        <LessonBody lesson={lesson} />
      </View>
      {top.length > 0 && (
        <>
          <Text variant="overline" tone="textSecondary" style={{ marginTop: Space.xxl }}>
            Top from the community
          </Text>
          {top.map((p) => (
            <PostItem key={p.id} post={p} isMine={p.authorId === app.userId} onLike={() => toggleLike(p)} />
          ))}
        </>
      )}
    </Screen>
  );
}

function Locked() {
  const c = useColors();
  return (
    <View style={styles.locked}>
      <Ionicons name="lock-closed" size={40} color={c.textMuted} />
      <Text variant="heading" style={{ marginTop: Space.md }}>
        No peeking
      </Text>
      <Text variant="caption" tone="textSecondary" style={{ textAlign: 'center', marginTop: 4 }}>
        This Spark hasn’t been revealed yet. Everyone finds out at the same moment.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Space.md },
  note: { flexDirection: 'row', gap: Space.sm, alignItems: 'center', marginTop: Space.md },
  locked: { alignItems: 'center', paddingTop: 120 },
});
