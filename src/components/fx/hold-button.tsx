import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Radius } from '@/constants/theme';
import { Text } from '../text';

const HOLD_MS = 1100;

/** Press-and-hold to confirm: a liquid fill sweeps across, then fires `onComplete`. */
export function HoldButton({ label, colors, onComplete }: { label: string; colors: [string, string]; onComplete: () => void }) {
  const progress = useSharedValue(0);
  const press = useSharedValue(1);
  const glow = useSharedValue(0);

  useEffect(() => {
    glow.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(glow);
  }, [glow]);

  const haptic = (kind: 'start' | 'done') => {
    if (Platform.OS === 'web') return;
    if (kind === 'start') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    else Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  const done = () => {
    haptic('done');
    onComplete();
  };

  const onPressIn = () => {
    haptic('start');
    press.value = withSpring(0.96);
    progress.value = withTiming(1, { duration: HOLD_MS, easing: Easing.inOut(Easing.quad) }, (finished) => {
      if (finished) scheduleOnRN(done);
    });
  };
  const onPressOut = () => {
    press.value = withSpring(1);
    if (progress.value < 1) progress.value = withTiming(0, { duration: 300 });
  };

  const wrap = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));
  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const halo = useAnimatedStyle(() => ({
    shadowOpacity: 0.35 + glow.value * 0.4,
    shadowRadius: 10 + glow.value * 14,
  }));

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut} accessibilityRole="button" accessibilityLabel={label}>
      <Animated.View style={[styles.halo, { shadowColor: colors[1] }, halo, wrap]}>
        <View style={styles.btn}>
          <LinearGradient colors={['#1B1A17', '#2E2B26']} style={StyleSheet.absoluteFill} />
          <Animated.View style={[styles.fill, fill]}>
            <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
          </Animated.View>
          <View style={styles.row}>
            <Ionicons name="finger-print" size={22} color="#fff" />
            <Text variant="label" tone="inverse" style={{ fontSize: 16 }}>
              {label}
            </Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  halo: { borderRadius: Radius.pill, backgroundColor: '#1B1A17', shadowOffset: { width: 0, height: 8 }, elevation: 10 },
  btn: { height: 62, borderRadius: Radius.pill, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
