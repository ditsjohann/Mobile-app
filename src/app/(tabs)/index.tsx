import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  FadeIn,
  FadeInDown,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Flame } from '@/components/flame';
import { Aurora } from '@/components/fx/aurora';
import { Confetti } from '@/components/fx/confetti';
import { HoldButton } from '@/components/fx/hold-button';
import { RevealCard } from '@/components/fx/reveal-card';
import { RollingText } from '@/components/fx/rolling-time';
import { TiltCard } from '@/components/fx/tilt-card';
import { LessonBody } from '@/components/lesson-body';
import { LessonHero } from '@/components/lesson-hero';
import { LiveDot } from '@/components/live-dot';
import { Stars } from '@/components/stars';
import { Stat } from '@/components/stat';
import { useTabBarSpace } from '@/components/tab-bar';
import { Text } from '@/components/text';
import { Categories, Fonts, MaxWidth, Radius, Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors, useIsDark } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useNow, useToday } from '@/hooks/use-today';
import { formatCountdown, formatDay, lessonForDay, msUntilNextSpark, sparkNumber } from '@/lib/daily';

const haptic = (kind: 'heavy' | 'select') => {
  if (Platform.OS === 'web') return;
  if (kind === 'heavy') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
  else Haptics.selectionAsync().catch(() => {});
};

export default function TodayScreen() {
  const c = useColors();
  const dark = useIsDark();
  const insets = useSafeAreaInsets();
  const tabSpace = useTabBarSpace();
  const day = useToday();
  const lesson = lessonForDay(day);
  const cat = Categories[lesson.category];
  const app = useApp();
  const { stats } = useCommunity(day);
  const learned = Boolean(app.learned[day]);
  const revealed = Boolean(app.revealed[day]);
  const myRating = app.ratings[day] ?? 0;
  const [burst, setBurst] = useState({ n: 0, y: 0.5 });

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const heroStyle = useAnimatedStyle(() => {
    const y = scrollY.value;
    return {
      opacity: interpolate(y, [0, 380], [1, 0.35], Extrapolation.CLAMP),
      transform: [
        { translateY: y < 0 ? y * 0.45 : y * 0.22 },
        { scale: y < 0 ? 1 - y / 650 : interpolate(y, [0, 380], [1, 0.92], Extrapolation.CLAMP) },
      ],
    };
  });
  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [260, 340], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: interpolate(scrollY.value, [260, 340], [-16, 0], Extrapolation.CLAMP) }],
  }));

  const reveal = () => {
    haptic('heavy');
    app.reveal(day);
    setBurst((b) => ({ n: b.n + 1, y: 0.42 }));
  };
  const complete = async () => {
    setBurst((b) => ({ n: b.n + 1, y: 0.8 }));
    await app.markLearned(day);
  };
  const rate = (r: number) => {
    app.rememberRating(day, r);
    haptic('select');
    setTimeout(() => router.navigate({ pathname: '/community', params: { tab: 'review' } }), 350);
  };

  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      <Aurora colors={[cat.gradient[0], cat.gradient[1], c.accent]} />

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + Space.lg, paddingBottom: tabSpace + Space.xl }}>
        <View style={styles.inner}>
          <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
            <View style={styles.flex}>
              <Text variant="overline" tone="textSecondary">
                {formatDay(day)}
              </Text>
              <Text variant="title" style={{ marginTop: 2 }}>
                Today’s Spark
              </Text>
            </View>
            <View style={[styles.streak, { backgroundColor: dark ? 'rgba(255,114,70,0.16)' : 'rgba(255,90,44,0.12)' }]}>
              <Flame color={c.accent} lit={app.streak > 0} />
              <Text variant="label" tone="accent">
                {app.streak}
              </Text>
            </View>
          </Animated.View>

          {!revealed ? (
            <Animated.View exiting={ZoomOut.duration(260)}>
              <RevealCard spark={sparkNumber(day)} onReveal={reveal} />
              <Animated.View entering={FadeIn.delay(600)} style={styles.teaser}>
                <LiveDot label={`${stats.learners} ${stats.learners === 1 ? 'person has' : 'people have'} learned it so far`} color={c.success} />
              </Animated.View>
            </Animated.View>
          ) : (
            <>
              <Animated.View style={heroStyle}>
                <Animated.View entering={ZoomIn.springify().damping(14).stiffness(140)}>
                  <TiltCard>
                    <LessonHero lesson={lesson} spark={sparkNumber(day)} footer={<Countdown />} />
                  </TiltCard>
                </Animated.View>
              </Animated.View>

              <View style={styles.liveRow}>
                <LiveDot
                  label={app.mode === 'live' ? 'Live around the world' : 'Demo mode · on this device'}
                  color={app.mode === 'live' ? c.success : c.textMuted}
                />
              </View>
              <View style={styles.stats}>
                <Stat index={0} icon="people" value={stats.learners} label="learned" color={cat.tint} />
                <Stat index={1} icon="star" value={stats.ratingAvg} decimals={1} label={`${stats.ratingCount} reviews`} color={c.star} />
                <Stat index={2} icon="chatbubbles" value={stats.posts} label="posts" color={c.accent} />
              </View>

              <View style={{ marginTop: Space.xxl }}>
                <LessonBody lesson={lesson} interactive />
              </View>

              <View style={{ marginTop: Space.xxl, gap: Space.md }}>
                {learned ? (
                  <Animated.View entering={ZoomIn.springify().damping(12)}>
                    <Card tint={c.successSoft} style={{ gap: Space.md }}>
                      <View style={styles.doneRow}>
                        <Animated.View entering={ZoomIn.delay(150).springify().damping(6)}>
                          <Ionicons name="checkmark-circle" size={34} color={c.success} />
                        </Animated.View>
                        <View style={styles.flex}>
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
                  </Animated.View>
                ) : (
                  <HoldButton label="Hold to mark as learned" colors={cat.gradient} onComplete={complete} />
                )}
                <Button
                  label="Join the discussion"
                  icon="chatbubbles-outline"
                  variant="secondary"
                  onPress={() => router.navigate({ pathname: '/community', params: { tab: 'discussion' } })}
                />
              </View>
            </>
          )}
        </View>
      </Animated.ScrollView>

      {/* Frosted header that slides in once the hero scrolls away */}
      {revealed && (
        <Animated.View style={[styles.sticky, { paddingTop: insets.top + 8, pointerEvents: 'none' }, headerStyle]}>
          <BlurView intensity={50} tint={dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: dark ? 'rgba(15,14,12,0.6)' : 'rgba(251,248,243,0.7)' }]} />
          <View style={styles.stickyRow}>
            <View style={[styles.stickyIcon, { backgroundColor: cat.tint }]}>
              <Ionicons name={cat.icon} size={14} color="#fff" />
            </View>
            <Text variant="label" numberOfLines={1} style={styles.flex}>
              {lesson.title}
            </Text>
            <StickyCountdown color={c.textSecondary} />
          </View>
        </Animated.View>
      )}

      <Confetti trigger={burst.n} originY={burst.y} colors={[...cat.gradient, '#FFFFFF', '#FFC94D', c.accent]} />
    </View>
  );
}

function Countdown() {
  const now = useNow(1000);
  return (
    <View style={styles.countdown}>
      <Ionicons name="hourglass-outline" size={14} color="#fff" />
      <Text variant="caption" tone="inverse">
        Next spark in
      </Text>
      <RollingText text={formatCountdown(msUntilNextSpark(now))} height={18} style={styles.countdownText} />
    </View>
  );
}

function StickyCountdown({ color }: { color: string }) {
  const now = useNow(1000);
  return <RollingText text={formatCountdown(msUntilNextSpark(now))} height={16} style={{ ...styles.stickyTime, color }} />;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inner: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: Space.lg },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: Radius.pill },
  teaser: { alignItems: 'center', marginTop: Space.lg },
  countdown: {
    marginTop: Space.lg,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.pill,
  },
  countdownText: { fontFamily: Fonts.bold, fontSize: 14, color: '#FFFFFF' },
  liveRow: { marginTop: Space.xl, marginBottom: Space.sm },
  stats: { flexDirection: 'row', gap: Space.sm },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Space.md,
  },
  sticky: { position: 'absolute', top: 0, left: 0, right: 0, paddingBottom: 10, overflow: 'hidden' },
  stickyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    paddingHorizontal: Space.xl,
    width: '100%',
    maxWidth: MaxWidth,
    alignSelf: 'center',
  },
  stickyIcon: { width: 24, height: 24, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  stickyTime: { fontFamily: Fonts.semibold, fontSize: 13 },
});
