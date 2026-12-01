import { Pressable, StyleSheet, View } from 'react-native';

import { Fonts, INK, Radius, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const c = useColors();
  return (
    <View style={[styles.wrap, { borderColor: c.line, backgroundColor: c.surface }]}>
      {options.map((o, i) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={[
              styles.item,
              i > 0 && { borderLeftWidth: Stroke.line, borderLeftColor: c.line },
              active && { backgroundColor: c.accent },
            ]}>
            <Text style={[styles.label, { color: active ? INK : c.textSecondary }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', borderWidth: Stroke.bold, borderRadius: Radius.md, overflow: 'hidden' },
  item: { flex: 1, alignItems: 'center', paddingVertical: 11 },
  label: { fontFamily: Fonts.monoBold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase' },
});
