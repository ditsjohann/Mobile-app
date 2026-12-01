import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { PanResponder, Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { dateFromKey, type DayKey } from '@/lib/daily';
import { play } from '@/lib/sound';
import { Perforation } from '../lesson-hero';
import { Bubble, Kip } from '../mascot';
import { Text } from '../text';

const TEAR_AT = 70; // px of upward drag that rips the page

/**
 * Today's page on the tear-off pad. Drag it up (finger or mouse) and it
 * follows, then rips at the perforation and falls away. A tap works too.
 */
export function TearPage({
  day,
  spark,
  topic,
  learners,
  onTorn,
}: {
  day: DayKey;
  spark: number;
  topic: string;
  learners: number;
  onTorn: () => void;
}) {
  const c = useColors();
  const { height } = useWindowDimensions();
  const date = dateFromKey(day);
  const [tearing, setTearing] = useState(false);
  const torn = useSharedValue(0);
  const rot = useSharedValue(0);
  const fall = useSharedValue(0);
  const drag = useSharedValue(0);
  // Fit the whole page on short screens so it never needs scrolling.
  const short = height < 720;
  const dayFont = short ? 80 : Math.min(168, (height - 470) * 0.6);

  const tear = () => {
    if (torn.get()) return;
    torn.set(1);
    setTearing(true);
    play('rip');
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
    rot.set(withSequence(withTiming(-4, { duration: 90 }), withTiming(24, { duration: 620, easing: Easing.in(Easing.quad) })));
    fall.set(
      withTiming(1, { duration: 700, easing: Easing.in(Easing.cubic) }, (done) => {
        if (done) scheduleOnRN(onTorn);
      }),
    );
  };

  const pan = useMemo(
    () =>
      PanResponder.create({
        // Claim upward drags before anything else can turn them into a scroll.
        onMoveShouldSetPanResponderCapture: (_, g) => g.dy < -6 && Math.abs(g.dy) > Math.abs(g.dx),
        onPanResponderMove: (_, g) => {
          drag.set(Math.min(0, g.dy) * 0.6);
          if (g.dy < -TEAR_AT) tear();
        },
        onPanResponderRelease: () => {
          if (!torn.get()) drag.set(withSpring(0, { damping: 12 }));
        },
        onPanResponderTerminate: () => {
          if (!torn.get()) drag.set(withSpring(0, { damping: 12 }));
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const page = useAnimatedStyle(() => ({
    opacity: 1 - fall.value * 0.9,
    transform: [{ translateY: fall.value * 700 + drag.value }, { rotate: `${rot.value + drag.value * -0.04}deg` }],
  }));

  return (
    <View>
      <View style={[styles.under, { backgroundColor: c.surfaceAlt, borderColor: c.line }]} />
      <Animated.View style={[{ transformOrigin: 'top left' }, page]} {...pan.panHandlers}>
        <Pressable onPress={tear} accessibilityRole="button" accessibilityLabel="Tear off today's page">
          <View style={[styles.page, { backgroundColor: c.surface, borderColor: c.line }, short && { padding: Space.lg, paddingTop: Space.lg + 4 }]}>
            <Perforation color={c.background} />
            <View style={styles.headRow}>
              <Text variant="overline" tone="textSecondary">
                Spark №{spark}
              </Text>
              <Text variant="overline" tone="textSecondary">
                {date.toLocaleDateString(undefined, { weekday: 'long', timeZone: 'UTC' })}
              </Text>
            </View>
            <Text style={[styles.day, { color: c.text, fontSize: dayFont, lineHeight: dayFont * 0.95 }]}>
              {String(date.getUTCDate()).padStart(2, '0')}
            </Text>
            <Text style={[styles.month, { color: c.text }]}>{date.toLocaleDateString(undefined, { month: 'long', timeZone: 'UTC' })}</Text>
            <View style={[styles.rule, { backgroundColor: c.line }, short && { marginVertical: Space.md }]} />
            <View style={styles.topicRow}>
              <Text variant="overline" tone="textSecondary">
                Today’s topic
              </Text>
              <View style={[styles.topic, { backgroundColor: c.accent, borderColor: c.line }]}>
                <Text style={styles.topicText}>{topic}</Text>
              </View>
            </View>
            <Text variant="caption" tone="textSecondary" style={{ marginTop: Space.sm }}>
              {learners > 0 ? `${learners} ${learners === 1 ? 'person has' : 'people have'} already learned it.` : 'Be the first to learn it today.'}
            </Text>
            <View style={[styles.kipRow, short && { marginTop: Space.md }]}>
              <Kip size={short ? 46 : 60} mood={tearing ? 'wow' : 'idle'} />
              <Animated.View entering={FadeIn.delay(500)} style={{ flex: 1 }}>
                <Bubble>Swipe up or tap to tear off today’s page!</Bubble>
              </Animated.View>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  under: { position: 'absolute', top: 6, left: 6, right: -6, bottom: -6, borderRadius: Radius.md, borderWidth: Stroke.bold },
  page: { borderRadius: Radius.md, borderWidth: Stroke.bold, padding: Space.xl, paddingTop: Space.xl + 4 },
  headRow: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { fontFamily: Fonts.display, marginTop: Space.sm, letterSpacing: -2 },
  month: { fontFamily: Fonts.display, fontSize: 40, lineHeight: 40, textTransform: 'uppercase', letterSpacing: 0.5 },
  rule: { height: Stroke.bold, marginVertical: Space.lg },
  topicRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topic: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 5 },
  topicText: { fontFamily: Fonts.monoBold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', color: '#111110' },
  kipRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md, marginTop: Space.lg },
});
