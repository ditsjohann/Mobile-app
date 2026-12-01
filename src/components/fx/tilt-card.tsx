import { DeviceMotion } from 'expo-sensors';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, type ReactNode } from 'react';

import { useColors } from '@/hooks/use-colors';
import { Platform, StyleSheet, View, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * 3D card that tilts with your phone (gyroscope) or your finger,
 * with a holographic glare sweeping across it.
 */
export function TiltCard({ children, radius = 3, offset = 6, style }: { children: ReactNode; radius?: number; offset?: number; style?: StyleProp<ViewStyle> }) {
  const c = useColors();
  const rx = useSharedValue(0); // finger
  const ry = useSharedValue(0);
  const mx = useSharedValue(0); // motion
  const my = useSharedValue(0);
  const idle = useSharedValue(0);
  const start = useRef({ x: 0, y: 0 });

  useEffect(() => {
    idle.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [idle]);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let sub: { remove(): void } | undefined;
    let base: { b: number; g: number } | null = null;
    let alive = true;
    DeviceMotion.isAvailableAsync()
      .then((ok) => {
        if (!ok || !alive) return;
        DeviceMotion.setUpdateInterval(40);
        sub = DeviceMotion.addListener(({ rotation }) => {
          if (!rotation) return;
          if (!base) base = { b: rotation.beta, g: rotation.gamma };
          // Slowly re-center so the resting angle always reads as "flat".
          base.b += (rotation.beta - base.b) * 0.015;
          base.g += (rotation.gamma - base.g) * 0.015;
          my.value = withTiming(clamp((rotation.beta - base.b) * -45, -10, 10), { duration: 90 });
          mx.value = withTiming(clamp((rotation.gamma - base.g) * 55, -14, 14), { duration: 90 });
        });
      })
      .catch(() => {});
    return () => {
      alive = false;
      sub?.remove();
    };
  }, [mx, my]);

  const onStart = (e: GestureResponderEvent) => {
    start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
  };
  const onMove = (e: GestureResponderEvent) => {
    const dx = e.nativeEvent.pageX - start.current.x;
    const dy = e.nativeEvent.pageY - start.current.y;
    ry.value = withSpring(clamp(dx / 5, -16, 16), { damping: 14 });
    rx.value = withSpring(clamp(-dy / 12, -8, 8), { damping: 14 });
  };
  const onEnd = () => {
    rx.value = withSpring(0, { damping: 6, stiffness: 120 });
    ry.value = withSpring(0, { damping: 6, stiffness: 120 });
  };

  const card = useAnimatedStyle(() => {
    const y = ry.value + mx.value + (idle.value - 0.5) * 5;
    const x = rx.value + my.value + (idle.value - 0.5) * -2.5;
    return { transform: [{ perspective: 900 }, { rotateX: `${x}deg` }, { rotateY: `${y}deg` }] };
  });
  const glare = useAnimatedStyle(() => {
    const y = ry.value + mx.value + (idle.value - 0.5) * 5;
    return {
      opacity: interpolate(Math.abs(y), [0, 14], [0.18, 0.5]),
      transform: [{ translateX: interpolate(y, [-16, 16], [-260, 260]) }, { rotate: '18deg' }],
    };
  });

  return (
    <Animated.View
      onTouchStart={onStart}
      onTouchMove={onMove}
      onTouchEnd={onEnd}
      onTouchCancel={onEnd}
      style={[{ borderRadius: radius, marginRight: offset, marginBottom: offset }, card, style]}>
      <View style={{ position: 'absolute', top: offset, left: offset, right: -offset, bottom: -offset, borderRadius: radius, backgroundColor: c.line }} />
      {children}
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden', pointerEvents: 'none', opacity: 0.6 }]}>
        <Animated.View style={[styles.glare, glare]}>
          <LinearGradient
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  glare: { position: 'absolute', top: -160, bottom: -160, left: '35%', width: 110 },
});
