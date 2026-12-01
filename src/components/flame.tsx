import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

/** A flickering flame icon. */
export function Flame({ size = 16, color, lit = true }: { size?: number; color: string; lit?: boolean }) {
  const f = useSharedValue(0);
  useEffect(() => {
    if (!lit) return;
    f.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 180, easing: Easing.out(Easing.quad) }),
        withTiming(0.3, { duration: 140 }),
        withTiming(0.8, { duration: 200 }),
        withTiming(0, { duration: 260 }),
      ),
      -1,
      false,
    );
    return () => cancelAnimation(f);
  }, [f, lit]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: 1 + f.value * 0.12 }, { scaleX: 1 - f.value * 0.05 }, { rotate: `${(f.value - 0.5) * 8}deg` }],
  }));
  return (
    <Animated.View style={[{ transformOrigin: 'bottom' }, style]}>
      <Ionicons name="flame" size={size} color={color} />
    </Animated.View>
  );
}
