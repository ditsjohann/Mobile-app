import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, INK, Radius, Stroke, type IconName } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { useKeyboardVisible } from '@/hooks/use-keyboard';

const ICONS: Record<string, [IconName, IconName]> = {
  index: ['flash', 'flash-outline'],
  community: ['chatbubbles', 'chatbubbles-outline'],
  journey: ['calendar', 'calendar-outline'],
};

/** The tab bar sits in the layout flow, so screens need no extra bottom space. */
export function useTabBarSpace() {
  return 0;
}

/** Flat ink-ruled tab bar with a yellow block that slides to the active tab. */
export function InkTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useColors();
  const keyboard = useKeyboardVisible();
  const [width, setWidth] = useState(0);
  const itemW = width / state.routes.length;
  const x = useSharedValue(0);

  useEffect(() => {
    x.value = withSpring(state.index * itemW, { damping: 18, stiffness: 220 });
  }, [state.index, itemW, x]);
  const block = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  if (keyboard && Platform.OS !== 'web') return null;

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 6), backgroundColor: c.surface, borderTopColor: c.line }]}>
      <View style={styles.row} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {width > 0 && (
          <Animated.View style={[styles.block, { left: (itemW - 54) / 2, backgroundColor: c.accent, borderColor: c.line }, block]} />
        )}
        {state.routes.map((route, i) => {
          const focused = state.index === i;
          const label = descriptors[route.key].options.title ?? route.name;
          const [on, off] = ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
              navigateToTab(route.key);
            }
          };
          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={styles.item}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={label}>
              <View style={styles.iconBox}>
                <Ionicons name={focused ? on : off} size={21} color={focused ? INK : c.textSecondary} />
              </View>
              <Animated.Text style={[styles.label, { color: focused ? c.text : c.textMuted }]}>{label}</Animated.Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { borderTopWidth: Stroke.bold },
  row: { flexDirection: 'row', height: 62 },
  block: { position: 'absolute', top: 7, width: 54, height: 30, borderRadius: Radius.sm, borderWidth: Stroke.line },
  item: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 7, gap: 5 },
  iconBox: { height: 30, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: Fonts.monoBold, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' },
});
