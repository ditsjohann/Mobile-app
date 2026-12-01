import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

/**
 * Cards come in two weights: `plain` (hairline, for secondary content) and
 * `ink` (bold outline + hard offset shadow, for the one thing that matters).
 */
export function Card({
  children,
  style,
  tint,
  variant = 'plain',
  offset = 0,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  tint?: string;
  variant?: 'plain' | 'ink' | 'flat';
  offset?: number;
}) {
  const c = useColors();
  const card = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: tint ?? c.surface,
          borderColor: variant === 'ink' ? c.line : variant === 'flat' ? 'transparent' : c.border,
          borderWidth: variant === 'ink' ? Stroke.bold : Stroke.hair,
        },
        style,
      ]}>
      {children}
    </View>
  );
  if (!offset) return card;
  return (
    <View style={{ marginRight: offset, marginBottom: offset }}>
      <View style={[styles.shadow, { top: offset, left: offset, right: -offset, bottom: -offset, backgroundColor: c.line }]} />
      {card}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.md, padding: Space.lg },
  shadow: { position: 'absolute', borderRadius: Radius.md },
});
