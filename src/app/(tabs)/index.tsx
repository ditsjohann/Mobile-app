import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { LessonBody } from '@/components/lesson-body';
import { LessonHero } from '@/components/lesson-hero';
import { LiveDot } from '@/components/live-dot';
import { Screen } from '@/components/screen';
import { Stars } from '@/components/stars';
import { Stat } from '@/components/stat';
import { Text } from '@/components/text';
import { Categories, Radius, Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useNow, useToday } from '@/hooks/use-today';
import { formatCountdown, formatDay, lessonForDay, msUntilNextSpark, sparkNumber } from '@/lib/daily';

export default function TodayScreen() {
  const c = useColors();
  const day = useToday();
  const lesson = lessonForDay(day);
  const app = useApp();
  const { stats } = useCommunity(day);
  const learned = Boolean(app.learned[day]);
  const myRating = app.ratings[day] ?? 0;
  const tint = Categories[lesson.category].tint;

  const onLearned = async () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    await app.markLearned(day);
  };

  const rate = (r: number) => {
    app.rememberRating(day, r);
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
    router.navigate({ pathname: '/community', params: { tab: 'review' } });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text variant="overline" tone="textSecondary">
            {formatDay(day)}
          </Text>
          <Text variant="title" style={{ marginTop: 2 }}>
            Today’s Spark
          </Text>
        </View>
        <View style={[styles.streak, { backgroundColor: c.accentSoft }]}>
          <Ionicons name="flame" size={16} color={c.accent} />
          <Text variant="label" tone="accent">
            {app.streak}
          </Text>
        </View>
      </View>

      <LessonHero lesson={lesson} spark={sparkNumber(day)} footer={<Countdown />} />

      <View style={styles.liveRow}>
        <LiveDot label={app.mode === 'live' ? 'Live around the world' : 'Demo mode · on this device'} color={app.mode === 'live' ? c.success : c.textMuted} />
      </View>
      <View style={styles.stats}>
        <Stat icon="people" value={String(stats.learners)} label="learned" color={tint} />
        <Stat
          icon="star"
          value={stats.ratingAvg != null ? stats.ratingAvg.toFixed(1) : '—'}
          label={`${stats.ratingCount} reviews`}
          color={c.star}
        />
        <Stat icon="chatbubbles" value={String(stats.posts)} label="posts" color={c.accent} />
      </View>

      <View style={{ marginTop: Space.xxl }}>
        <LessonBody lesson={lesson} />
      </View>

      <View style={{ marginTop: Space.xxl, gap: Space.md }}>
        {learned ? (
          <Card tint={c.successSoft} style={{ gap: Space.md }}>
            <View style={styles.doneRow}>
              <Ionicons name="checkmark-circle" size={28} color={c.success} />
              <View style={{ flex: 1 }}>
                <Text variant="heading">You learned it!</Text>
                <Text variant="caption" tone="textSecondary">
                  {app.streak > 1 ? `${app.streak}-day streak. Keep it burning.` : 'Come back tomorrow to start a streak.'}
                </Text>
              </View>
            </View>
            <View style={[styles.rateRow, { borderTopColor: c.border }]}>
              <Text variant="label">{myRating ? 'Your rating' : 'Rate today’s Spark'}</Text>
              <Stars value={myRating} onChange={rate} size={26} />
            </View>
          </Card>
        ) : (
          <Button label="I learned this" icon="checkmark-circle" onPress={onLearned} />
        )}
        <Button
          label="Join the discussion"
          icon="chatbubbles-outline"
          variant="secondary"
          onPress={() => router.navigate({ pathname: '/community', params: { tab: 'discussion' } })}
        />
      </View>
    </Screen>
  );
}

function Countdown() {
  const now = useNow(1000);
  return (
    <View style={styles.countdown}>
      <Ionicons name="hourglass-outline" size={14} color="#fff" />
      <Text variant="caption" tone="inverse">
        Next spark in{' '}
        <Text variant="label" tone="inverse" style={{ fontVariant: ['tabular-nums'] }}>
          {formatCountdown(msUntilNextSpark(now))}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: Space.lg },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: Radius.pill },
  countdown: {
    marginTop: Space.lg,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.pill,
  },
  liveRow: { marginTop: Space.lg, marginBottom: Space.sm },
  stats: { flexDirection: 'row', gap: Space.sm },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Space.md,
  },
});
