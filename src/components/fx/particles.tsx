import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

/** Glowing sparks drifting upward. Fill the parent (which should clip). */
export function Particles({ count = 18, color = '#FFFFFF', height = 320 }: { count?: number; color?: string; height?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 4500 + Math.random() * 5000,
        delay: Math.random() * 5000,
        sway: 8 + Math.random() * 18,
      })),
    [count],
  );
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]} pointerEvents="none">
      {items.map((p, i) => (
        <Spark key={i} {...p} color={color} height={height} />
      ))}
    </View>
  );
}

function Spark({
  x,
  size,
  duration,
  delay,
  sway,
  color,
  height,
}: {
  x: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  color: string;
  height: number;
}) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(delay, withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false));
    return () => cancelAnimation(t);
  }, [delay, duration, t]);
  const style = useAnimatedStyle(() => ({
    opacity: t.value < 0.15 ? t.value / 0.15 : t.value > 0.7 ? (1 - t.value) / 0.3 : 1,
    transform: [
      { translateY: height + 10 - t.value * (height + 30) },
      { translateX: Math.sin(t.value * Math.PI * 3) * sway },
      { scale: 0.6 + 0.6 * Math.sin(t.value * Math.PI) },
    ],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: `${x}%`,
          top: 0,
          width: size,
          height: size,
          borderRadius: size,
          backgroundColor: color,
          shadowColor: color,
          shadowOpacity: 0.9,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    />
  );
}
