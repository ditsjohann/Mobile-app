import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaxWidth, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Aurora } from './fx/aurora';
import { useTabBarSpace } from './tab-bar';

export function Screen({
  children,
  aurora,
  tabs = true,
  ...rest
}: { children: ReactNode; aurora?: string[]; tabs?: boolean } & ScrollViewProps) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const tabSpace = useTabBarSpace();
  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      {aurora && <Aurora colors={aurora} strength={0.8} />}
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingTop: insets.top + Space.lg, paddingBottom: (tabs ? tabSpace : insets.bottom) + Space.xl }}
        showsVerticalScrollIndicator={false}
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
