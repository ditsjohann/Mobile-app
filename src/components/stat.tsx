import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Radius, Space, type IconName } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

export function Stat({ icon, value, label, color }: { icon: IconName; value: string; label: string; color?: string }) {
  const c = useColors();
  return (
    <View style={[styles.stat, { backgroundColor: c.surface, borderColor: c.border }]}>
      <Ionicons name={icon} size={18} color={color ?? c.accent} />
      <Text variant="title" style={{ fontSize: 22, lineHeight: 28, marginTop: 6 }}>
        {value}
      </Text>
      <Text variant="caption" tone="textSecondary" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { flex: 1, borderRadius: Radius.lg, padding: Space.md, borderWidth: StyleSheet.hairlineWidth * 2 },
});
