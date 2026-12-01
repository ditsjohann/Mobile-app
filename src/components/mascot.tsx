import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

export type Mood = 'idle' | 'happy' | 'wow' | 'think' | 'sad' | 'sleep';

const YELLOW = '#FFD21F';
// A puffy four-point spark.
const BODY = 'M50 4 Q68 32 96 50 Q68 68 50 96 Q32 68 4 50 Q32 32 50 4 Z';

/**
 * Kip, the Daily Spark mascot: a little spark that bobs, blinks and reacts.
 */
export function Kip({ size = 72, mood = 'idle', style }: { size?: number; mood?: Mood; style?: StyleProp<ViewStyle> }) {
  const bob = useSharedValue(0);
  const blink = useSharedValue(1);
  const jump = useSharedValue(0);
  const tilt = useSharedValue(0);

  useEffect(() => {
    bob.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }), -1, true);
    blink.value = withRepeat(
      withSequence(withDelay(2800, withTiming(0.1, { duration: 70 })), withTiming(1, { duration: 90 })),
      -1,
      false,
    );
    return () => {
      cancelAnimation(bob);
      cancelAnimation(blink);
    };
  }, [bob, blink]);

  useEffect(() => {
    if (mood === 'happy' || mood === 'wow') {
      jump.value = withSequence(withTiming(-size * 0.22, { duration: 160 }), withSpring(0, { damping: 6, stiffness: 220 }));
    }
    if (mood === 'sad') {
      tilt.value = withSequence(withTiming(-10, { duration: 90 }), withTiming(10, { duration: 90 }), withSpring(0));
    }
  }, [mood, jump, tilt, size]);

  const body = useAnimatedStyle(() => ({
    transform: [
      { translateY: jump.value + bob.value * -size * 0.05 },
      { rotate: `${tilt.value + (bob.value - 0.5) * 6}deg` },
      { scale: 1 + bob.value * 0.02 },
    ],
  }));
  const eyes = useAnimatedStyle(() => ({ transform: [{ scaleY: blink.value }] }));
  const blinks = mood === 'idle' || mood === 'think' || mood === 'sad';

  return (
    <Animated.View style={[{ width: size, height: size }, body, style]} accessibilityLabel="Kip, the Daily Spark mascot">
      <Svg width={size} height={size} viewBox="0 0 100 100" style={StyleSheet.absoluteFill}>
        {(mood === 'happy' || mood === 'wow') && (
          <G stroke={INK} strokeWidth={3} strokeLinecap="round">
            <Path d="M84 14 L90 8" />
            <Path d="M88 24 L96 22" />
            <Path d="M76 8 L77 1" />
          </G>
        )}
        <Path d={BODY} fill={YELLOW} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <Ellipse cx={34} cy={57} rx={4} ry={2.4} fill="#FF8FB1" opacity={0.8} />
        <Ellipse cx={66} cy={57} rx={4} ry={2.4} fill="#FF8FB1" opacity={0.8} />
        <Mouth mood={mood} />
        {!blinks && <Eyes mood={mood} />}
      </Svg>
      {blinks && (
        <Animated.View style={[StyleSheet.absoluteFill, eyes]}>
          <Svg width={size} height={size} viewBox="0 0 100 100">
            <Eyes mood={mood} />
          </Svg>
        </Animated.View>
      )}
    </Animated.View>
  );
}

function Eyes({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'happy':
      return (
        <G stroke={INK} strokeWidth={3.5} strokeLinecap="round" fill="none">
          <Path d="M36 49 Q41 42 46 49" />
          <Path d="M54 49 Q59 42 64 49" />
        </G>
      );
    case 'wow':
      return (
        <G>
          <Circle cx={41} cy={47} r={6} fill={INK} />
          <Circle cx={59} cy={47} r={6} fill={INK} />
          <Circle cx={43} cy={45} r={2} fill="#fff" />
          <Circle cx={61} cy={45} r={2} fill="#fff" />
        </G>
      );
    case 'sleep':
      return (
        <G stroke={INK} strokeWidth={3.5} strokeLinecap="round">
          <Path d="M36 49 Q41 52 46 49" fill="none" />
          <Path d="M54 49 Q59 52 64 49" fill="none" />
        </G>
      );
    case 'think':
      return (
        <G>
          <Ellipse cx={42} cy={46} rx={3.8} ry={5} fill={INK} />
          <Ellipse cx={60} cy={46} rx={3.8} ry={5} fill={INK} />
          <Circle cx={43.5} cy={44} r={1.4} fill="#fff" />
          <Circle cx={61.5} cy={44} r={1.4} fill="#fff" />
        </G>
      );
    case 'sad':
      return (
        <G>
          <Ellipse cx={41} cy={49} rx={3.6} ry={4.4} fill={INK} />
          <Ellipse cx={59} cy={49} rx={3.6} ry={4.4} fill={INK} />
          <Path d="M35 41 L45 43" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
          <Path d="M65 41 L55 43" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        </G>
      );
    default:
      return (
        <G>
          <Ellipse cx={41} cy={48} rx={3.8} ry={5} fill={INK} />
          <Ellipse cx={59} cy={48} rx={3.8} ry={5} fill={INK} />
          <Circle cx={42.3} cy={46} r={1.4} fill="#fff" />
          <Circle cx={60.3} cy={46} r={1.4} fill="#fff" />
        </G>
      );
  }
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'happy':
      return <Path d="M43 57 Q50 67 57 57 Z" fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round" />;
    case 'wow':
      return <Ellipse cx={50} cy={61} rx={3.4} ry={4.4} fill={INK} />;
    case 'sad':
      return <Path d="M45 62 Q50 57 55 62" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />;
    case 'think':
      return <Path d="M46 60 L55 58" stroke={INK} strokeWidth={3} strokeLinecap="round" />;
    case 'sleep':
      return <Ellipse cx={50} cy={60} rx={2.2} ry={2.6} fill={INK} />;
    default:
      return <Path d="M45 57 Q50 62 55 57" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />;
  }
}

/** Speech bubble with a square tail. Points left by default (Kip sits to its left). */
export function Bubble({ children, side = 'left', style }: { children: ReactNode; side?: 'left' | 'bottom'; style?: StyleProp<ViewStyle> }) {
  const c = useColors();
  return (
    <View style={[styles.bubble, { backgroundColor: c.surface, borderColor: c.line }, style]}>
      <View
        style={[
          styles.tail,
          { backgroundColor: c.surface, borderColor: c.line },
          side === 'left' ? styles.tailLeft : styles.tailBottom,
        ]}
      />
      {typeof children === 'string' ? (
        <Text variant="bodyMedium" style={{ fontSize: 14, lineHeight: 20 }}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

/** Kip + a speech bubble, the standard way Kip talks. */
export function KipSays({ mood = 'idle', size = 56, children }: { mood?: Mood; size?: number; children: ReactNode }) {
  return (
    <View style={styles.says}>
      <Kip size={size} mood={mood} />
      <Bubble style={{ flex: 1 }}>{children}</Bubble>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { borderWidth: Stroke.line, borderRadius: Radius.md, paddingHorizontal: Space.md, paddingVertical: Space.sm + 2 },
  tail: { position: 'absolute', width: 10, height: 10, transform: [{ rotate: '45deg' }] },
  tailLeft: { left: -6, top: 16, borderLeftWidth: Stroke.line, borderBottomWidth: Stroke.line },
  tailBottom: { bottom: -6, left: 22, borderRightWidth: Stroke.line, borderBottomWidth: Stroke.line },
  says: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});

export const KIP_FONT = Fonts.monoBold;
