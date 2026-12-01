import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Categories, Radius, Space } from '@/constants/theme';
import type { Lesson } from '@/data/lessons';
import { Text } from './text';

export function LessonHero({ lesson, spark, footer }: { lesson: Lesson; spark: number; footer?: ReactNode }) {
  const cat = Categories[lesson.category];
  return (
    <LinearGradient colors={cat.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <Ionicons name={cat.icon} size={190} color="rgba(255,255,255,0.13)" style={styles.watermark} />
      <View style={styles.top}>
        <View style={styles.chip}>
          <Ionicons name={cat.icon} size={13} color="#fff" />
          <Text variant="overline" tone="inverse">
            {cat.label}
          </Text>
        </View>
        <Text variant="overline" tone="inverse" style={{ opacity: 0.85 }}>
          Spark #{spark}
        </Text>
      </View>
      <Text variant="display" tone="inverse" style={styles.title}>
        {lesson.title}
      </Text>
      <Text variant="bodyMedium" tone="inverse" style={styles.hook}>
        {lesson.hook}
      </Text>
      <View style={styles.meta}>
        <Meta icon="time-outline" label={`${lesson.minutes} min`} />
        <Meta icon="earth-outline" label="Same for everyone" />
      </View>
      {footer}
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
  card: { borderRadius: Radius.xl, padding: Space.xl, paddingTop: Space.lg, overflow: 'hidden', minHeight: 260 },
  watermark: { position: 'absolute', right: -36, bottom: -30, transform: [{ rotate: '-12deg' }] },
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
  title: { marginTop: Space.xxl, fontSize: 36, lineHeight: 42 },
  hook: { marginTop: Space.sm, opacity: 0.95, maxWidth: 440 },
  meta: { flexDirection: 'row', gap: Space.lg, marginTop: Space.xl, flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
