import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { Categories, Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import type { Lesson } from '@/data/types';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

/** Perforated top edge, like a page torn from a pad. */
export function Perforation({ color }: { color: string }) {
  return (
    <View style={styles.perf} pointerEvents="none">
      {Array.from({ length: 26 }, (_, i) => (
        <View key={i} style={[styles.hole, { backgroundColor: color }]} />
      ))}
    </View>
  );
}

/** The lesson as a flat poster: category color, huge condensed title, ink frame. */
export function LessonHero({
  lesson,
  spark,
  world,
  footer,
}: {
  lesson: Lesson;
  spark: number;
  world?: boolean;
  footer?: ReactNode;
}) {
  const c = useColors();
  const cat = Categories[lesson.category];
  const words = lesson.title.split(' ');
  return (
    <View style={[styles.card, { backgroundColor: cat.tint, borderColor: c.line }]}>
      <Perforation color={c.background} />
      <View style={styles.top}>
        <Text style={styles.mono}>№{spark} · {cat.label}{lesson.genre ? ` · ${lesson.genre}` : ''}</Text>
        <View style={styles.iconBox}>
          <Ionicons name={cat.icon} size={18} color={INK} />
        </View>
      </View>
      <Ionicons name={cat.icon} size={150} color="rgba(17,17,16,0.08)" style={styles.watermark} />
      <View style={styles.titleWrap}>
        {words.map((w, i) => (
          <Animated.Text key={`${lesson.id}-${i}`} entering={FadeInUp.delay(120 + i * 60).springify().damping(14)} style={styles.word}>
            {w}{' '}
          </Animated.Text>
        ))}
      </View>
      <Animated.View entering={FadeInUp.delay(200 + words.length * 60).duration(400)}>
        <Text variant="bodyMedium" tone="ink" style={styles.hook}>
          {lesson.hook}
        </Text>
        <View style={[styles.meta, { borderTopColor: INK }]}>
          <Text style={styles.mono}>{lesson.minutes} min</Text>
          <Text style={styles.mono}>·</Text>
          <Text style={styles.mono}>{world ? 'The world’s Spark' : `Everyone in ${cat.label}`}</Text>
        </View>
        {footer}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.md, borderWidth: Stroke.bold, padding: Space.xl, paddingTop: Space.xl + 4, overflow: 'hidden' },
  perf: { position: 'absolute', top: -5, left: 6, right: 6, flexDirection: 'row', justifyContent: 'space-between' },
  hole: { width: 9, height: 9, borderRadius: 5 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconBox: { width: 34, height: 34, borderWidth: Stroke.line, borderColor: INK, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  watermark: { position: 'absolute', right: -24, bottom: -18 },
  mono: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase', color: INK },
  titleWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: Space.xxl },
  word: { fontFamily: Fonts.display, fontSize: 52, lineHeight: 50, letterSpacing: 0.2, color: INK, textTransform: 'uppercase' },
  hook: { marginTop: Space.md, maxWidth: 460, fontSize: 16, lineHeight: 23 },
  meta: { flexDirection: 'row', gap: Space.sm, marginTop: Space.lg, paddingTop: Space.md, borderTopWidth: Stroke.line, flexWrap: 'wrap' },
});
