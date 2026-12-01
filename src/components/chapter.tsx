import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

/** Numbered section of a lesson: [02] THE LESSON ———— */
export function Chapter({
  n,
  title,
  color,
  children,
  onLayoutY,
}: {
  n: number;
  title: string;
  color: string;
  children: ReactNode;
  onLayoutY?: (y: number) => void;
}) {
  const c = useColors();
  return (
    <Animated.View entering={FadeInDown.delay(60 * n).duration(450)} onLayout={(e) => onLayoutY?.(e.nativeEvent.layout.y)} style={styles.wrap}>
      <View style={styles.head}>
        <View style={[styles.num, { backgroundColor: color, borderColor: c.line }]}>
          <Text style={styles.numText}>{String(n).padStart(2, '0')}</Text>
        </View>
        <Text variant="title" style={{ fontSize: 26, lineHeight: 28 }}>
          {title}
        </Text>
        <View style={[styles.rule, { backgroundColor: c.line }]} />
      </View>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Space.lg, marginTop: Space.xxxl },
  head: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  num: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 6, paddingVertical: 3 },
  numText: { fontFamily: Fonts.monoBold, fontSize: 12, color: INK, letterSpacing: 0.5 },
  rule: { flex: 1, height: Stroke.bold, marginTop: 2 },
});
