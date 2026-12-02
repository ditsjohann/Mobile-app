import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Fonts, INK, Radius, Space, Stroke, type IconName } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

const OFFSET = 4;

/** Rectangular button on a hard ink shadow; it presses down into the shadow. */
export function Button({
  label,
  onPress,
  icon,
  variant = 'primary',
  disabled,
  loading,
  color,
  compact,
  style,
  accessibilityLabel,
}: {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  color?: string;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
  /** defaults to the label */
  accessibilityLabel?: string;
}) {
  const c = useColors();
  const bg = variant === 'primary' ? (color ?? c.accent) : variant === 'secondary' ? c.surface : 'transparent';
  const fg = variant === 'primary' ? INK : c.text;
  const offset = variant === 'ghost' ? 0 : compact ? 3 : OFFSET;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      disabled={disabled || loading}
      style={[{ marginRight: offset, marginBottom: offset, opacity: disabled ? 0.4 : 1 }, style]}>
      {({ pressed }) => (
        <View>
          {offset > 0 && <View style={[styles.shadow, { top: offset, left: offset, right: -offset, bottom: -offset, backgroundColor: c.line }]} />}
          <View
            style={[
              styles.base,
              compact && styles.compact,
              {
                backgroundColor: bg,
                borderColor: variant === 'ghost' ? 'transparent' : c.line,
                transform: [{ translateX: pressed ? offset : 0 }, { translateY: pressed ? offset : 0 }],
              },
            ]}>
            {loading ? (
              <ActivityIndicator color={fg} />
            ) : (
              <View style={styles.row}>
                {icon && <Ionicons name={icon} size={compact ? 15 : 17} color={fg} />}
                <Text style={[styles.label, { color: fg, fontSize: compact ? 12 : 13 }]}>{label}</Text>
              </View>
            )}
          </View>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: Radius.md,
    borderWidth: Stroke.bold,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Space.xl,
  },
  compact: { height: 40, paddingHorizontal: Space.md },
  shadow: { position: 'absolute', borderRadius: Radius.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  label: { fontFamily: Fonts.monoBold, letterSpacing: 1.2, textTransform: 'uppercase' },
});
