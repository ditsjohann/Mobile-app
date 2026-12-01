import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';

const PALETTE = ['#FFD21F', '#FF8A4C', '#B9A3FF', '#46DB9C', '#62B9FF', '#FF94C8', '#111110'];
const DURATION = 2.2; // seconds of simulated flight
const GRAVITY = 1500;

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Physics-based confetti burst. Increment `trigger` to fire again. */
export function Confetti({ trigger, colors = PALETTE, originY = 0.72 }: { trigger: number; colors?: string[]; originY?: number }) {
  const { width, height } = useWindowDimensions();
  const p = useSharedValue(0);
  // Seeded by `trigger`, so rendering stays pure and each burst looks different.
  const pieces = useMemo(() => {
    const rand = seeded(trigger * 9973 + 17);
    return Array.from({ length: 70 }, () => {
      const angle = -Math.PI / 2 + (rand() - 0.5) * Math.PI * 0.95;
      const speed = 650 + rand() * 750;
      return {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        spin: (rand() - 0.5) * 1440,
        wobble: rand() * 6,
        color: colors[Math.floor(rand() * colors.length)],
        w: 6 + rand() * 6,
        h: 10 + rand() * 8,
        round: false,
      };
    });
  }, [trigger, colors]);
  useEffect(() => {
    if (!trigger) return;
    p.set(0);
    p.set(withTiming(1, { duration: DURATION * 1000, easing: Easing.linear }));
  }, [trigger, p]);

  if (!trigger) return null;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((pc, i) => (
        <Piece key={`${trigger}-${i}`} p={p} {...pc} ox={width / 2} oy={height * originY} />
      ))}
    </View>
  );
}

function Piece({
  p,
  vx,
  vy,
  spin,
  wobble,
  color,
  w,
  h,
  round,
  ox,
  oy,
}: {
  p: SharedValue<number>;
  vx: number;
  vy: number;
  spin: number;
  wobble: number;
  color: string;
  w: number;
  h: number;
  round: boolean;
  ox: number;
  oy: number;
}) {
  const style = useAnimatedStyle(() => {
    const t = p.value * DURATION;
    const drag = 1 - Math.min(0.55, t * 0.35); // air resistance
    return {
      opacity: p.value < 0.7 ? 1 : (1 - p.value) / 0.3,
      transform: [
        { translateX: ox + vx * t * drag + Math.sin(t * wobble * 3) * 12 },
        { translateY: oy + vy * t * drag + 0.5 * GRAVITY * t * t },
        { rotate: `${spin * t}deg` },
        { scaleX: Math.cos(t * (6 + wobble)) },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        { position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: round ? w : h, borderRadius: round ? w : 2, backgroundColor: color },
        style,
      ]}
    />
  );
}
