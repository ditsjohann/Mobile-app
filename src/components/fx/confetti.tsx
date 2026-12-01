import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';

const PALETTE = ['#FF5A2C', '#FFC94D', '#8A5BFF', '#12A57C', '#3480F5', '#E5418F', '#FFFFFF'];
const DURATION = 2.2; // seconds of simulated flight
const GRAVITY = 1500;

/** Physics-based confetti burst. Increment `trigger` to fire again. */
export function Confetti({ trigger, colors = PALETTE, originY = 0.72 }: { trigger: number; colors?: string[]; originY?: number }) {
  const { width, height } = useWindowDimensions();
  const p = useSharedValue(0);
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, () => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.95;
        const speed = 650 + Math.random() * 750;
        return {
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          spin: (Math.random() - 0.5) * 1440,
          wobble: Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          w: 6 + Math.random() * 6,
          h: 10 + Math.random() * 8,
          round: Math.random() < 0.3,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trigger],
  );
  useEffect(() => {
    if (!trigger) return;
    p.value = 0;
    p.value = withTiming(1, { duration: DURATION * 1000, easing: Easing.linear });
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
