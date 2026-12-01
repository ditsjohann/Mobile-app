import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';

import { Categories, Radius, Space } from '@/constants/theme';
import type { Lesson } from '@/data/lessons';
import { useColors, useIsDark } from '@/hooks/use-colors';
import { Card } from './card';
import { Text } from './text';

export function LessonBody({ lesson, interactive = false }: { lesson: Lesson; interactive?: boolean }) {
  const c = useColors();
  const tint = Categories[lesson.category].tint;
  const [done, setDone] = useState<Set<number>>(new Set());
  const bar = useSharedValue(0);

  useEffect(() => setDone(new Set()), [lesson.id]);
  useEffect(() => {
    bar.value = withSpring(done.size / lesson.steps.length, { damping: 16 });
  }, [done, lesson.steps.length, bar]);
  const barStyle = useAnimatedStyle(() => ({ width: `${bar.value * 100}%` }));

  const toggle = (i: number) => {
    if (!interactive) return;
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setDone((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  return (
    <View style={{ gap: Space.xl }}>
      <Animated.View entering={FadeInDown.delay(100).duration(500)}>
        <Text variant="body" style={{ fontSize: 17, lineHeight: 27 }}>
          {lesson.summary}
        </Text>
      </Animated.View>

      <View style={{ gap: Space.sm }}>
        <View style={styles.stepsHead}>
          <Text variant="overline" tone="textSecondary">
            How it works
          </Text>
          {interactive && (
            <Text variant="caption" style={{ color: tint }}>
              {done.size}/{lesson.steps.length} done
            </Text>
          )}
        </View>
        {interactive && (
          <View style={[styles.track, { backgroundColor: c.surfaceAlt }]}>
            <Animated.View style={[styles.trackFill, { backgroundColor: tint }, barStyle]} />
          </View>
        )}
        {lesson.steps.map((step, i) => (
          <Animated.View key={`${lesson.id}-${i}`} entering={FadeInDown.delay(180 + i * 90).springify().damping(16)}>
            <Step index={i} text={step} tint={tint} checked={done.has(i)} interactive={interactive} onPress={() => toggle(i)} />
          </Animated.View>
        ))}
      </View>

      <Animated.View entering={FadeInDown.delay(250 + lesson.steps.length * 90).duration(500)} style={{ gap: Space.md }}>
        <Card tint={c.surfaceAlt} style={styles.callout}>
          <Ionicons name="bulb" size={20} color={c.star} />
          <View style={styles.flex}>
            <Text variant="overline" tone="textSecondary">
              Did you know?
            </Text>
            <Text variant="bodyMedium" style={{ marginTop: 4 }}>
              {lesson.fact}
            </Text>
          </View>
        </Card>
        <Card tint={c.accentSoft} style={styles.callout}>
          <Ionicons name="flag" size={20} color={c.accent} />
          <View style={styles.flex}>
            <Text variant="overline" tone="accent">
              Today’s challenge
            </Text>
            <Text variant="bodyMedium" style={{ marginTop: 4 }}>
              {lesson.challenge}
            </Text>
          </View>
        </Card>
      </Animated.View>
    </View>
  );
}

function Step({
  index,
  text,
  tint,
  checked,
  interactive,
  onPress,
}: {
  index: number;
  text: string;
  tint: string;
  checked: boolean;
  interactive: boolean;
  onPress: () => void;
}) {
  const c = useColors();
  const dark = useIsDark();
  const pop = useSharedValue(1);
  const fade = useSharedValue(checked ? 1 : 0);
  useEffect(() => {
    fade.value = withTiming(checked ? 1 : 0, { duration: 250 });
    if (checked) pop.value = withSequence(withSpring(1.25, { damping: 6 }), withSpring(1));
  }, [checked, fade, pop]);
  const badge = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));
  const textStyle = useAnimatedStyle(() => ({ opacity: 1 - fade.value * 0.45 }));

  return (
    <Pressable
      onPress={onPress}
      disabled={!interactive}
      style={({ pressed }) => [
        styles.step,
        interactive ? { backgroundColor: c.surface, borderColor: checked ? tint : c.border, marginHorizontal: 0 } : null,
        { transform: [{ scale: pressed ? 0.985 : 1 }] },
      ]}>
      <Animated.View style={[styles.num, { backgroundColor: checked ? tint : tint + (dark ? '33' : '1F') }, badge]}>
        {checked ? (
          <Animated.View entering={ZoomIn.springify()}>
            <Ionicons name="checkmark" size={16} color="#fff" />
          </Animated.View>
        ) : (
          <Text variant="label" style={{ color: tint }}>
            {index + 1}
          </Text>
        )}
      </Animated.View>
      <Animated.View style={[styles.flex, textStyle]}>
        <Text variant="body">{text}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stepsHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  track: { height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: Space.xs },
  trackFill: { height: '100%', borderRadius: 3 },
  step: {
    flexDirection: 'row',
    gap: Space.md,
    alignItems: 'flex-start',
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
    padding: Space.md,
    marginHorizontal: -Space.md,
  },
  num: { width: 30, height: 30, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center', marginTop: -2 },
  callout: { flexDirection: 'row', gap: Space.md, alignItems: 'flex-start' },
  flex: { flex: 1 },
});
