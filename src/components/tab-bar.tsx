import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, type IconName } from '@/constants/theme';
import { useColors, useIsDark } from '@/hooks/use-colors';
import { useKeyboardVisible } from '@/hooks/use-keyboard';

export const TAB_BAR_HEIGHT = 64;
export const TAB_BAR_GAP = 10;

const ICONS: Record<string, [IconName, IconName]> = {
  index: ['sparkles', 'sparkles-outline'],
  community: ['chatbubbles', 'chatbubbles-outline'],
  journey: ['trophy', 'trophy-outline'],
};

/** Space the floating tab bar occupies, for bottom padding. */
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return insets.bottom + TAB_BAR_GAP + TAB_BAR_HEIGHT + 12;
}

/** Floating frosted-glass pill with a springy sliding highlight. */
export function GlassTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useColors();
  const dark = useIsDark();
  const keyboard = useKeyboardVisible();
  const [width, setWidth] = useState(0);
  const itemW = width / state.routes.length;
  const x = useSharedValue(0);

  useEffect(() => {
    x.value = withSpring(state.index * itemW, { damping: 16, stiffness: 170, mass: 0.8 });
  }, [state.index, itemW, x]);

  const indicator = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  if (keyboard) return null;

  return (
    <View style={[styles.wrap, { bottom: Math.max(insets.bottom, 8) + TAB_BAR_GAP - 8 }]} pointerEvents="box-none">
      <View style={[styles.bar, { borderColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)' }]}>
        <BlurView intensity={60} tint={dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: dark ? 'rgba(20,19,17,0.55)' : 'rgba(255,255,255,0.62)' }]} />
        <View style={styles.row} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
          {width > 0 && (
            <Animated.View style={[styles.indicator, { width: itemW - 12, backgroundColor: c.accent }, indicator]} />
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
            return <TabItem key={route.key} label={label} icon={focused ? on : off} focused={focused} onPress={onPress} />;
          })}
        </View>
      </View>
    </View>
  );
}

function TabItem({ label, icon, focused, onPress }: { label: string; icon: IconName; focused: boolean; onPress: () => void }) {
  const c = useColors();
  const s = useSharedValue(focused ? 1 : 0);
  useEffect(() => {
    s.value = withSpring(focused ? 1 : 0, { damping: 12, stiffness: 180 });
  }, [focused, s]);
  const iconStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + s.value * 0.12 }, { translateY: -s.value * 1 }] }));
  const color = focused ? '#FFFFFF' : c.textSecondary;
  return (
    <Pressable onPress={onPress} style={styles.item} accessibilityRole="tab" accessibilityState={{ selected: focused }} accessibilityLabel={label}>
      <Animated.View style={iconStyle}>
        <Ionicons name={icon} size={22} color={color} />
      </Animated.View>
      <Animated.Text style={[styles.label, { color }]}>{label}</Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', paddingHorizontal: 20 },
  bar: {
    width: '100%',
    maxWidth: 420,
    height: TAB_BAR_HEIGHT,
    borderRadius: TAB_BAR_HEIGHT / 2,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
  },
  row: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 0 },
  indicator: { position: 'absolute', left: 6, top: 6, bottom: 6, borderRadius: 26 },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, height: '100%' },
  label: { fontFamily: Fonts.semibold, fontSize: 11 },
});
