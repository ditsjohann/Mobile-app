import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame } from './frame';

type Phase = { label: string; seconds: number };
const BOX = 200;

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m}:${String(r).padStart(2, '0')}` : String(r);
}

export function TimerActivity({
  prompt,
  phases,
  rounds,
  shape,
  color,
}: {
  prompt: string;
  phases: Phase[];
  rounds: number;
  shape: 'box' | 'bar';
  color: string;
}) {
  const c = useColors();
  const [status, setStatus] = useState<'idle' | 'running' | 'paused' | 'done'>('idle');
  const [phase, setPhase] = useState(0);
  const [round, setRound] = useState(1);
  const [left, setLeft] = useState(phases[0].seconds);
  const end = useRef(0);
  const remaining = useRef(phases[0].seconds * 1000);
  const p = useSharedValue(0);
  const side = useSharedValue(0);

  const startAnim = (ms: number, total: number) => {
    p.set(1 - ms / total);
    p.set(withTiming(1, { duration: ms, easing: Easing.linear }));
  };

  // Clock
  useEffect(() => {
    if (status !== 'running') return;
    const t = setInterval(() => {
      const ms = end.current - Date.now();
      if (ms > 0) {
        setLeft(Math.ceil(ms / 1000));
        return;
      }
      // advance
      let nextPhase = phase + 1;
      let nextRound = round;
      if (nextPhase >= phases.length) {
        nextPhase = 0;
        nextRound = round + 1;
      }
      if (nextRound > rounds) {
        setStatus('done');
        play('success');
        if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        return;
      }
      // An audible cue, so you can follow along with your eyes closed.
      play('chime', 0.7);
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      const dur = phases[nextPhase].seconds * 1000;
      end.current = Date.now() + dur;
      side.set(nextPhase % 4);
      startAnim(dur, dur);
      setPhase(nextPhase);
      setRound(nextRound);
      setLeft(phases[nextPhase].seconds);
    }, 100);
    return () => clearInterval(t);
  }, [status, phase, round, phases, rounds]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    const total = phases[phase].seconds * 1000;
    end.current = Date.now() + remaining.current;
    side.set(phase % 4);
    startAnim(remaining.current, total);
    play('chime', 0.7);
    setStatus('running');
  };
  const pause = () => {
    remaining.current = Math.max(0, end.current - Date.now());
    cancelAnimation(p);
    setStatus('paused');
  };
  const reset = () => {
    cancelAnimation(p);
    p.set(0);
    side.set(0);
    remaining.current = phases[0].seconds * 1000;
    setPhase(0);
    setRound(1);
    setLeft(phases[0].seconds);
    setStatus('idle');
  };
  useEffect(() => {
    if (status === 'running' || status === 'done') remaining.current = phases[phase].seconds * 1000;
  }, [phase, status, phases]);

  const dot = useAnimatedStyle(() => {
    const t = p.value * BOX;
    const s = side.value;
    const x = s === 0 ? t : s === 1 ? BOX : s === 2 ? BOX - t : 0;
    const y = s === 0 ? 0 : s === 1 ? t : s === 2 ? BOX : BOX - t;
    return { transform: [{ translateX: x - 9 }, { translateY: y - 9 }] };
  });
  const lung = useAnimatedStyle(() => {
    const s = side.value;
    const k = s === 0 ? 0.45 + 0.55 * p.value : s === 1 ? 1 : s === 2 ? 1 - 0.55 * p.value : 0.45;
    return { transform: [{ scale: k }] };
  });
  const bar = useAnimatedStyle(() => ({ width: `${p.value * 100}%` }));

  const current = phases[phase];
  return (
    <ActivityFrame
      kind={shape === 'box' ? 'Practice · Breathe along' : 'Practice · Guided timer'}
      icon="timer-outline"
      prompt={prompt}
      color={color}
      footer={
        status === 'done' ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood="happy" />
            <Text variant="label" style={{ flex: 1 }}>
              Done. That’s practice, not just reading.
            </Text>
            <Button label="Again" compact variant="secondary" onPress={reset} />
          </Animated.View>
        ) : (
          <View style={styles.controls}>
            {status === 'running' ? (
              <Button label="Pause" icon="pause" compact variant="secondary" onPress={pause} />
            ) : (
              <Button label={status === 'paused' ? 'Resume' : 'Start'} icon="play" compact onPress={start} />
            )}
            {status !== 'idle' && <Button label="Reset" compact variant="ghost" onPress={reset} />}
            <Text variant="mono" tone="textMuted" style={{ marginLeft: 'auto' }}>
              Round {round}/{rounds}
            </Text>
          </View>
        )
      }>
      {shape === 'box' ? (
        <View style={styles.boxWrap}>
          <View style={[styles.box, { borderColor: c.line }]}>
            <Animated.View style={[styles.lung, { backgroundColor: color }, lung]} />
            <View style={styles.boxCenter}>
              <Text style={[styles.big, { color: INK }]}>{status === 'idle' ? phases[0].seconds : left}</Text>
              <Text style={[styles.phase, { color: INK }]}>{status === 'idle' ? 'Ready' : current.label}</Text>
            </View>
            <Animated.View style={[styles.dot, { backgroundColor: c.accent, borderColor: c.line }, dot]} />
          </View>
        </View>
      ) : (
        <View style={{ gap: Space.md }}>
          <View style={styles.barHead}>
            <Text style={[styles.big, { color: c.text }]}>{fmt(status === 'idle' ? current.seconds : left)}</Text>
            <Text variant="label" style={{ flex: 1, textAlign: 'right' }}>
              {current.label}
            </Text>
          </View>
          <View style={[styles.track, { borderColor: c.line }]}>
            <Animated.View style={[styles.fill, { backgroundColor: color }, bar]} />
          </View>
          <View style={styles.steps}>
            {phases.map((ph, i) => (
              <View
                key={i}
                style={[
                  styles.step,
                  { borderColor: i === phase && status !== 'idle' ? c.line : c.border, backgroundColor: i === phase && status !== 'idle' ? c.accent : 'transparent' },
                ]}>
                <Text variant="mono" style={{ color: i === phase && status !== 'idle' ? INK : c.textSecondary }}>
                  {ph.label} · {fmt(ph.seconds)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  boxWrap: { alignItems: 'center', paddingVertical: Space.md },
  box: { width: BOX, height: BOX, borderWidth: Stroke.bold, alignItems: 'center', justifyContent: 'center' },
  lung: { position: 'absolute', top: 14, left: 14, right: 14, bottom: 14, borderRadius: Radius.sm },
  boxCenter: { alignItems: 'center' },
  dot: { position: 'absolute', left: 0, top: 0, width: 18, height: 18, borderWidth: Stroke.bold, borderRadius: Radius.sm },
  big: { fontFamily: Fonts.display, fontSize: 56, lineHeight: 56 },
  phase: { fontFamily: Fonts.monoBold, fontSize: 12, letterSpacing: 1.3, textTransform: 'uppercase' },
  barHead: { flexDirection: 'row', alignItems: 'flex-end', gap: Space.md },
  track: { height: 18, borderWidth: Stroke.bold, borderRadius: Radius.sm, overflow: 'hidden' },
  fill: { height: '100%' },
  steps: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  step: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 4 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});
