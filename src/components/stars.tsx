import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { useColors } from '@/hooks/use-colors';

export function Stars({
  value,
  onChange,
  size = 16,
}: {
  value: number;
  onChange?: (v: number) => void;
  size?: number;
}) {
  const c = useColors();
  return (
    <View style={styles.row} accessibilityRole={onChange ? undefined : 'image'} accessibilityLabel={`${value} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const name = value >= i ? 'star' : value >= i - 0.5 ? 'star-half' : 'star-outline';
        const icon = <Ionicons name={name} size={size} color={value >= i - 0.5 ? c.star : c.textMuted} />;
        return onChange ? (
          <Pressable
            key={i}
            onPress={() => onChange(i)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Rate ${i} ${i === 1 ? 'star' : 'stars'}`}
            accessibilityState={{ selected: value === i }} style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.85 : 1 }] })}>
            {icon}
          </Pressable>
        ) : (
          <View key={i}>{icon}</View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 4, alignItems: 'center' } });
