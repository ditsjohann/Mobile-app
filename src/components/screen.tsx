import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxWidth, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

export function Screen({ children, scroll = true, ...rest }: { children: ReactNode; scroll?: boolean } & ScrollViewProps) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const inner = <View style={styles.inner}>{children}</View>;
  if (!scroll) return <View style={[styles.flex, { backgroundColor: c.background, paddingTop: insets.top }]}>{inner}</View>;
  return (
    <ScrollView
      style={[styles.flex, { backgroundColor: c.background }]}
      contentContainerStyle={{ paddingTop: insets.top + Space.lg, paddingBottom: Space.xxxl * 2 }}
      showsVerticalScrollIndicator={false}
      {...rest}>
      {inner}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inner: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl, flexGrow: 1 },
});
