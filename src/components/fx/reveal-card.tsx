import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Categories } from '@/constants/theme';
import { Text } from '../text';
import { Particles } from './particles';

const TINTS = Object.values(Categories).map((c) => c.tint);
const RAINBOW: [string, string, ...string[]] = [TINTS[0], TINTS[1], ...TINTS.slice(2), TINTS[0]];

/** The sealed daily card. Spinning prismatic border, breathing core, tap to reveal. */
export function RevealCard({ spark, onReveal }: { spark: number; onReveal: () => void }) {
  const spin = useSharedValue(0);
  const breathe = useSharedValue(0);
  const shimmer = useSharedValue(0);
  const press = useSharedValue(1);

  useEffect(() => {
    spin.value = withRepeat(withTiming(1, { duration: 3800, easing: Easing.linear }), -1, false);
    breathe.value = withRepeat(withTiming(1, { duration: 1700, easing: Easing.inOut(Easing.sin) }), -1, true);
    shimmer.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.quad) }), -1, false);
    return () => {
      cancelAnimation(spin);
      cancelAnimation(breathe);
      cancelAnimation(shimmer);
    };
  }, [spin, breathe, shimmer]);

  const ring = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value * 360}deg` }] }));
  const core = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + breathe.value * 0.12 }, { rotate: `${(breathe.value - 0.5) * 14}deg` }],
    shadowOpacity: 0.5 + breathe.value * 0.5,
  }));
  const halo = useAnimatedStyle(() => ({ opacity: 0.55 + breathe.value * 0.45, transform: [{ scale: 0.85 + breathe.value * 0.3 }] }));
  const shine = useAnimatedStyle(() => ({ transform: [{ translateX: -200 + shimmer.value * 400 }] }));
  const card = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Reveal today's Spark"
      onPressIn={() => (press.value = withSpring(0.97))}
      onPressOut={() => (press.value = withSequence(withSpring(1.03), withSpring(1)))}
      onPress={onReveal}>
      <Animated.View entering={FadeIn.duration(600)} style={[styles.outer, card]}>
        <Animated.View style={[styles.spinner, ring]}>
          <LinearGradient colors={RAINBOW} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }} />
        </Animated.View>
        <View style={styles.inner}>
          <LinearGradient colors={['#17141F', '#0B0A0F']} style={StyleSheet.absoluteFill} />
          <Particles count={26} height={420} color="#FFD9A8" />
          <View style={styles.center}>
            <Animated.View style={[styles.halo, halo]}>
              <Svg width={280} height={280}>
                <Defs>
                  <RadialGradient id="revealHalo" cx="50%" cy="50%" r="50%">
                    <Stop offset="0" stopColor="#FF8A4C" stopOpacity={0.95} />
                    <Stop offset="0.45" stopColor="#FF5A2C" stopOpacity={0.35} />
                    <Stop offset="1" stopColor="#FF5A2C" stopOpacity={0} />
                  </RadialGradient>
                </Defs>
                <Circle cx={140} cy={140} r={140} fill="url(#revealHalo)" />
              </Svg>
            </Animated.View>
            <Animated.View style={[styles.core, core]}>
              <Ionicons name="sparkles" size={54} color="#fff" />
            </Animated.View>
          </View>
          <Text variant="overline" tone="inverse" style={{ opacity: 0.6, textAlign: 'center' }}>
            Spark #{spark}
          </Text>
          <Text variant="display" tone="inverse" style={styles.title}>
            Something new{'\n'}just unlocked
          </Text>
          <Text variant="bodyMedium" tone="inverse" style={styles.sub}>
            The whole world is learning the same thing today.
          </Text>
          <View style={styles.cta}>
            <Text variant="label" tone="inverse">
              Tap to reveal
            </Text>
            <Animated.View style={[styles.ctaShine, shine]}>
              <LinearGradient
                colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.45)', 'rgba(255,255,255,0)']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={{ flex: 1 }}
              />
            </Animated.View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: { borderRadius: 32, padding: 2.5, overflow: 'hidden', minHeight: 440 },
  spinner: { position: 'absolute', width: 900, height: 900, left: '50%', top: '50%', marginLeft: -450, marginTop: -450 },
  inner: { flex: 1, borderRadius: 30, overflow: 'hidden', padding: 28, justifyContent: 'flex-end', minHeight: 435 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 200, marginBottom: 12 },
  halo: { position: 'absolute', width: 280, height: 280 },
  core: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF5A2C',
    shadowColor: '#FFB36B',
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
  },
  title: { textAlign: 'center', marginTop: 10 },
  sub: { textAlign: 'center', opacity: 0.7, marginTop: 8 },
  cta: {
    marginTop: 22,
    alignSelf: 'center',
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  ctaShine: { position: 'absolute', top: 0, bottom: 0, width: 90 },
});
