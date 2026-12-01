import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxWidth, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { DotGrid } from './fx/dot-grid';

export function Screen({ children, safeTop = true, ...rest }: { children: ReactNode; safeTop?: boolean } & ScrollViewProps) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      <DotGrid />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingTop: (safeTop ? insets.top : 0) + Space.lg, paddingBottom: Space.xxxl }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        {...rest}>
        <View style={styles.inner}>{children}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inner: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl, flexGrow: 1 },
});
