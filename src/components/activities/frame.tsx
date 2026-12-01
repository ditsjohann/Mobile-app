import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Fonts, INK, Radius, Space, Stroke, type IconName } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from '../text';

export function ActivityFrame({
  kind,
  icon,
  prompt,
  color,
  children,
  footer,
}: {
  kind: string;
  icon: IconName;
  prompt: string;
  color: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const c = useColors();
  return (
    <View style={{ marginRight: 5, marginBottom: 5 }}>
      <View style={[styles.shadow, { backgroundColor: c.line }]} />
      <View style={[styles.frame, { backgroundColor: c.surface, borderColor: c.line }]}>
        <View style={[styles.head, { backgroundColor: color, borderBottomColor: c.line }]}>
          <Ionicons name={icon} size={15} color={INK} />
          <Text style={styles.kind}>{kind}</Text>
        </View>
        <View style={styles.body}>
          <Text variant="heading">{prompt}</Text>
          {children}
        </View>
        {footer && <View style={[styles.footer, { borderTopColor: c.border }]}>{footer}</View>}
      </View>
    </View>
  );
}

/** A tappable option tile used by several activities. */
export function Tile({
  label,
  onPress,
  state = 'idle',
  color,
  disabled,
  badge,
  style,
}: {
  label: string;
  onPress?: () => void;
  state?: 'idle' | 'selected' | 'correct' | 'wrong' | 'done' | 'muted';
  color?: string;
  disabled?: boolean;
  badge?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useColors();
  const bg =
    state === 'selected'
      ? c.accent
      : state === 'correct'
        ? c.successSoft
        : state === 'wrong'
          ? c.dangerSoft
          : state === 'done'
            ? (color ?? c.accent)
            : c.background;
  const border = state === 'correct' ? c.success : state === 'wrong' ? c.danger : state === 'muted' ? c.border : c.line;
  const fg = state === 'selected' || state === 'done' ? INK : c.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: bg, borderColor: border, opacity: state === 'muted' ? 0.5 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
        style,
      ]}>
      {badge != null && (
        <View style={[styles.badge, { borderColor: fg }]}>
          <Text style={[styles.badgeText, { color: fg }]}>{badge}</Text>
        </View>
      )}
      <Text variant="bodyMedium" style={{ color: fg, flexShrink: 1 }}>
        {label}
      </Text>
    </Pressable>
  );
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffle, guaranteeing the result differs from the input order when possible. */
export function shuffleNotSame<T>(items: T[]): T[] {
  if (items.length < 2) return items;
  let a = shuffle(items);
  for (let i = 0; i < 5 && a.every((x, k) => x === items[k]); i++) a = shuffle(items);
  return a;
}

const styles = StyleSheet.create({
  shadow: { position: 'absolute', top: 5, left: 5, right: -5, bottom: -5, borderRadius: Radius.md },
  frame: { borderWidth: Stroke.bold, borderRadius: Radius.md, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: Space.lg, paddingVertical: 9, borderBottomWidth: Stroke.bold },
  kind: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: INK },
  body: { padding: Space.lg, gap: Space.lg },
  footer: { borderTopWidth: Stroke.hair, paddingHorizontal: Space.lg, paddingVertical: Space.md },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    borderWidth: Stroke.line,
    borderRadius: Radius.md,
    paddingHorizontal: Space.md,
    paddingVertical: 11,
  },
  badge: { borderWidth: Stroke.line, borderRadius: Radius.sm, minWidth: 22, alignItems: 'center', paddingHorizontal: 4 },
  badgeText: { fontFamily: Fonts.monoBold, fontSize: 11 },
});
