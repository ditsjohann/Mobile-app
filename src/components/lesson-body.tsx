import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Categories, Radius, Space } from '@/constants/theme';
import type { Lesson } from '@/data/lessons';
import { useColors, useIsDark } from '@/hooks/use-colors';
import { Card } from './card';
import { Text } from './text';

export function LessonBody({ lesson }: { lesson: Lesson }) {
  const c = useColors();
  const dark = useIsDark();
  const tint = Categories[lesson.category].tint;
  return (
    <View style={{ gap: Space.xl }}>
      <Text variant="body" style={{ fontSize: 17, lineHeight: 27 }}>
        {lesson.summary}
      </Text>

      <View style={{ gap: Space.md }}>
        <Text variant="overline" tone="textSecondary">
          How it works
        </Text>
        {lesson.steps.map((step, i) => (
          <View key={i} style={styles.step}>
            <View style={[styles.num, { backgroundColor: tint + (dark ? '33' : '1F') }]}>
              <Text variant="label" style={{ color: tint }}>
                {i + 1}
              </Text>
            </View>
            <Text variant="body" style={styles.stepText}>
              {step}
            </Text>
          </View>
        ))}
      </View>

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
    </View>
  );
}

const styles = StyleSheet.create({
  step: { flexDirection: 'row', gap: Space.md, alignItems: 'flex-start' },
  num: { width: 30, height: 30, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center', marginTop: -2 },
  stepText: { flex: 1 },
  callout: { flexDirection: 'row', gap: Space.md, alignItems: 'flex-start' },
  flex: { flex: 1 },
});
