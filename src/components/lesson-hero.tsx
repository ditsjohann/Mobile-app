import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Categories, Fonts, Radius, Space } from '@/constants/theme';
import type { Lesson } from '@/data/lessons';
import { Particles } from './fx/particles';
import { Text } from './text';

export function LessonHero({ lesson, spark, footer }: { lesson: Lesson; spark: number; footer?: ReactNode }) {
  const cat = Categories[lesson.category];
  const float = useSharedValue(0);
  useEffect(() => {
    float.value = withRepeat(withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(float);
  }, [float]);
  const watermark = useAnimatedStyle(() => ({
    transform: [{ translateY: -10 * float.value }, { rotate: `${-14 + float.value * 6}deg` }, { scale: 1 + float.value * 0.05 }],
  }));

  return (
    <LinearGradient colors={cat.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      {/* depth: soft light pool + floating icon + rising sparks */}
      <View style={styles.lightPool} />
      <Animated.View style={[styles.watermark, watermark]}>
        <Ionicons name={cat.icon} size={210} color="rgba(255,255,255,0.14)" />
      </Animated.View>
      <Particles count={16} height={360} />

      <Animated.View entering={FadeInDown.duration(500)} style={styles.top}>
        <View style={styles.chip}>
          <Ionicons name={cat.icon} size={13} color="#fff" />
          <Text variant="overline" tone="inverse">
            {cat.label}
          </Text>
        </View>
        <Text variant="overline" tone="inverse" style={{ opacity: 0.85 }}>
          Spark #{spark}
        </Text>
      </Animated.View>

      <View style={styles.titleWrap}>
        {lesson.title.split(' ').map((word, i) => (
          <Animated.Text
            key={`${lesson.id}-${i}`}
            entering={FadeInUp.delay(150 + i * 70).springify().damping(13)}
            style={styles.word}>
            {word}{' '}
          </Animated.Text>
        ))}
      </View>
      <Animated.View entering={FadeInUp.delay(250 + lesson.title.split(' ').length * 70).duration(500)}>
        <Text variant="bodyMedium" tone="inverse" style={styles.hook}>
          {lesson.hook}
        </Text>
        <View style={styles.meta}>
          <Meta icon="time-outline" label={`${lesson.minutes} min`} />
          <Meta icon="earth-outline" label="Same for everyone" />
        </View>
        {footer}
      </Animated.View>
    </LinearGradient>
  );
}

function Meta({ icon, label }: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string }) {
  return (
    <View style={styles.metaItem}>
      <Ionicons name={icon} size={14} color="rgba(255,255,255,0.9)" />
      <Text variant="caption" tone="inverse" style={{ opacity: 0.92 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.xl, padding: Space.xl, paddingTop: Space.lg, overflow: 'hidden', minHeight: 300 },
  lightPool: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    top: -140,
    left: -90,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  watermark: { position: 'absolute', right: -40, bottom: -36 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  titleWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: Space.xxl },
  word: {
    fontFamily: Fonts.display,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -0.6,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.18)',
    textShadowRadius: 12,
    textShadowOffset: { width: 0, height: 4 },
  },
  hook: { marginTop: Space.sm, opacity: 0.95, maxWidth: 440 },
  meta: { flexDirection: 'row', gap: Space.lg, marginTop: Space.xl, flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
