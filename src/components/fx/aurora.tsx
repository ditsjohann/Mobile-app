import { useEffect, useId } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { useIsDark } from '@/hooks/use-colors';

/** Slowly drifting, glowing color blobs — an animated mesh-gradient backdrop. */
export function Aurora({ colors, strength = 1 }: { colors: string[]; strength?: number }) {
  const { width, height } = useWindowDimensions();
  const dark = useIsDark();
  const base = (dark ? 0.55 : 0.38) * strength;
  const s = Math.max(width, 420);
  const blobs = [
    { color: colors[0], size: s * 1.3, from: [-s * 0.45, -s * 0.5], to: [s * 0.05, -s * 0.25], d: 11000 },
    { color: colors[1] ?? colors[0], size: s * 1.1, from: [s * 0.35, s * 0.05], to: [-s * 0.05, s * 0.35], d: 14000 },
    { color: colors[2] ?? colors[0], size: s * 1.2, from: [-s * 0.3, height * 0.55], to: [s * 0.25, height * 0.35], d: 17000 },
  ];
  return (
    <View style={[StyleSheet.absoluteFill, styles.clip]} pointerEvents="none">
      {blobs.map((b, i) => (
        <Blob key={i} {...b} delay={i * 900} opacity={base} />
      ))}
    </View>
  );
}

function Blob({
  color,
  size,
  from,
  to,
  d,
  delay,
  opacity,
}: {
  color: string;
  size: number;
  from: number[];
  to: number[];
  d: number;
  delay: number;
  opacity: number;
}) {
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(delay, withRepeat(withTiming(1, { duration: d, easing: Easing.inOut(Easing.sin) }), -1, true));
    return () => cancelAnimation(t);
  }, [d, delay, t]);
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: from[0] + (to[0] - from[0]) * t.value },
      { translateY: from[1] + (to[1] - from[1]) * t.value },
      { scale: 1 + 0.18 * Math.sin(t.value * Math.PI) },
    ],
  }));
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset="0.55" stopColor={color} stopOpacity={opacity * 0.35} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ clip: { overflow: 'hidden' } });
