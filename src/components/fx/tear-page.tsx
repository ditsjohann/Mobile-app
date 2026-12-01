import * as Haptics from 'expo-haptics';
import { useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { dateFromKey, type DayKey } from '@/lib/daily';
import { Perforation } from '../lesson-hero';
import { Bubble, Kip } from '../mascot';
import { Text } from '../text';

/**
 * Today's page on the tear-off pad. Tap or swipe up: it rips at the
 * perforation, swings off its corner and falls away.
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
  const date = dateFromKey(day);
  const [tearing, setTearing] = useState(false);
  const rot = useSharedValue(0);
  const fall = useSharedValue(0);
  const startY = useRef(0);

  const tear = () => {
    if (tearing) return;
    setTearing(true);
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
    rot.value = withSequence(withTiming(-4, { duration: 90 }), withTiming(24, { duration: 620, easing: Easing.in(Easing.quad) }));
    fall.value = withTiming(1, { duration: 700, easing: Easing.in(Easing.cubic) }, (done) => {
      if (done) scheduleOnRN(onTorn);
    });
  };

  const onTouchStart = (e: GestureResponderEvent) => (startY.current = e.nativeEvent.pageY);
  const onTouchMove = (e: GestureResponderEvent) => {
    if (e.nativeEvent.pageY - startY.current < -50) tear();
  };

  const page = useAnimatedStyle(() => ({
    opacity: 1 - fall.value * 0.9,
    transform: [{ translateY: fall.value * 700 }, { rotate: `${rot.value}deg` }],
  }));

  return (
    <View>
      {/* the next page peeking underneath */}
      <View style={[styles.under, { backgroundColor: c.surfaceAlt, borderColor: c.line }]} />
      <Animated.View style={[{ transformOrigin: 'top left' }, page]} onTouchStart={onTouchStart} onTouchMove={onTouchMove}>
        <Pressable onPress={tear} accessibilityRole="button" accessibilityLabel="Tear off today's page">
          <View style={[styles.page, { backgroundColor: c.surface, borderColor: c.line }]}>
            <Perforation color={c.background} />
            <View style={styles.headRow}>
              <Text variant="overline" tone="textSecondary">
                Spark №{spark}
              </Text>
              <Text variant="overline" tone="textSecondary">
                {date.toLocaleDateString(undefined, { weekday: 'long', timeZone: 'UTC' })}
              </Text>
            </View>
            <Text style={[styles.day, { color: c.text }]}>{String(date.getUTCDate()).padStart(2, '0')}</Text>
            <Text style={[styles.month, { color: c.text }]}>{date.toLocaleDateString(undefined, { month: 'long', timeZone: 'UTC' })}</Text>
            <View style={[styles.rule, { backgroundColor: c.line }]} />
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
            <View style={styles.kipRow}>
              <Kip size={64} mood={tearing ? 'wow' : 'idle'} />
              <Animated.View entering={FadeIn.delay(500)} style={{ flex: 1 }}>
                <Bubble>Tap or swipe up to tear off today’s page!</Bubble>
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
  day: { fontFamily: Fonts.display, fontSize: 168, lineHeight: 160, marginTop: Space.md, letterSpacing: -2 },
  month: { fontFamily: Fonts.display, fontSize: 40, lineHeight: 40, textTransform: 'uppercase', letterSpacing: 0.5 },
  rule: { height: Stroke.bold, marginVertical: Space.lg },
  topicRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topic: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 5 },
  topicText: { fontFamily: Fonts.monoBold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', color: '#111110' },
  kipRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md, marginTop: Space.xl },
});
