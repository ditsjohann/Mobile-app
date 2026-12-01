import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Radius, Space, type IconName } from '@/constants/theme';
import { useColors, useIsDark } from '@/hooks/use-colors';
import { useCountUp } from './fx/count-up';
import { Text } from './text';

export function Stat({
  icon,
  value,
  decimals = 0,
  label,
  color,
  index = 0,
}: {
  icon: IconName;
  value: number | null;
  decimals?: number;
  label: string;
  color?: string;
  index?: number;
}) {
  const c = useColors();
  const dark = useIsDark();
  const shown = useCountUp(value ?? 0);
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 90).springify().damping(15)}
      style={[
        styles.stat,
        { backgroundColor: dark ? 'rgba(26,25,22,0.72)' : 'rgba(255,255,255,0.78)', borderColor: c.border },
      ]}>
      <View style={[styles.icon, { backgroundColor: (color ?? c.accent) + '22' }]}>
        <Ionicons name={icon} size={16} color={color ?? c.accent} />
      </View>
      <Text variant="title" style={{ fontSize: 24, lineHeight: 30, marginTop: 8, fontVariant: ['tabular-nums'] }}>
        {value == null ? '—' : shown.toFixed(decimals)}
      </Text>
      <Text variant="caption" tone="textSecondary" numberOfLines={1}>
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stat: { flex: 1, borderRadius: Radius.lg, padding: Space.md, borderWidth: StyleSheet.hairlineWidth * 2 },
  icon: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
