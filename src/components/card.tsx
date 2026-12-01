import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle, type StyleProp } from 'react-native';

import { Radius, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

export function Card({ children, style, tint }: { children: ReactNode; style?: StyleProp<ViewStyle>; tint?: string }) {
  const c = useColors();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: tint ?? c.surface, borderColor: tint ? 'transparent' : c.border },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.lg, padding: Space.lg, borderWidth: StyleSheet.hairlineWidth * 2 },
});
