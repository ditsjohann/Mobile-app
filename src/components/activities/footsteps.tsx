import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G } from 'react-native-svg';

import { Fonts, INK } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from '../text';

type Foot = 'L' | 'R';
const HOME: Record<Foot, number> = { L: -26, R: 26 };

/** Reads a count label like "L fwd", "Slide R" or "R behind" into a foot and a move. */
export function parseCount(label: string): { foot: Foot | null; dx: number; dy: number; lift: boolean } {
  const t = label.toLowerCase();
  const foot: Foot | null = /\bl\b/.test(t) ? 'L' : /\br\b/.test(t) ? 'R' : null;
  if (!foot || t.includes('pause')) return { foot: null, dx: 0, dy: 0, lift: false };
  const out = foot === 'L' ? -1 : 1;
  if (t.includes('behind')) return { foot, dx: -out * 40, dy: 18, lift: false };
  if (t.includes('side')) return { foot, dx: out * 26, dy: 0, lift: false };
  if (t.includes('kick')) return { foot, dx: 0, dy: -40, lift: true };
  if (t.includes('fwd')) return { foot, dx: 0, dy: -30, lift: false };
  if (t.includes('back') || t.includes('slide')) return { foot, dx: 0, dy: 30, lift: false };
  if (t.includes('tog') || t.includes('tap')) return { foot, dx: -out * 10, dy: 0, lift: false };
  if (t.includes('pop')) return { foot, dx: 0, dy: 0, lift: true };
  return { foot, dx: 0, dy: 0, lift: false }; // weight shift
}

function FootShape({ foot, active, color }: { foot: Foot; active: boolean; color: string }) {
  const c = useColors();
  const fill = active ? color : c.surface;
  return (
    <Svg width={30} height={52} viewBox="0 0 30 52" style={foot === 'L' ? { transform: [{ scaleX: -1 }] } : undefined}>
      <G stroke={c.line} strokeWidth={2}>
        <Ellipse cx={16} cy={31} rx={11} ry={19} fill={fill} />
        <Circle cx={8} cy={7} r={4} fill={fill} />
        <Circle cx={15} cy={5} r={3.2} fill={fill} />
        <Circle cx={21} cy={6} r={2.8} fill={fill} />
        <Circle cx={26} cy={9} r={2.4} fill={fill} />
      </G>
    </Svg>
  );
}

function AnimatedFoot({ foot, move, color }: { foot: Foot; move: ReturnType<typeof parseCount>; color: string }) {
  const x = useSharedValue(HOME[foot]);
  const y = useSharedValue(0);
  const s = useSharedValue(1);
  const active = move.foot === foot;
  useEffect(() => {
    x.set(withSpring(HOME[foot] + (active ? move.dx : 0), { damping: 14, stiffness: 220 }));
    y.set(withSpring(active ? move.dy : 0, { damping: 14, stiffness: 220 }));
    s.set(withSpring(active && move.lift ? 1.15 : 1));
  }, [active, move, foot, x, y, s]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { translateY: y.value }, { scale: s.value }] }));
  return (
    <Animated.View style={[styles.foot, st]}>
      <FootShape foot={foot} active={active} color={color} />
      <Text style={[styles.letter, { color: active ? INK : '#8A8A83' }]}>{foot}</Text>
    </Animated.View>
  );
}

/** Two footprints that step through the counts: which foot moves, and where. */
export function FootSteps({ label, color }: { label: string | null; color: string }) {
  const c = useColors();
  const move = parseCount(label ?? 'pause');
  return (
    <View style={[styles.stage, { borderColor: c.border, backgroundColor: c.background }]}>
      <AnimatedFoot foot="L" move={move} color={color} />
      <AnimatedFoot foot="R" move={move} color={color} />
      <Text style={[styles.caption, { color: c.textSecondary }]}>{label ?? 'Feet together'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { height: 170, borderWidth: 1, borderStyle: 'dashed', borderRadius: 3, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  foot: { position: 'absolute', alignItems: 'center' },
  letter: { position: 'absolute', top: 24, fontFamily: Fonts.monoBold, fontSize: 11 },
  caption: { position: 'absolute', bottom: 8, fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' },
});
