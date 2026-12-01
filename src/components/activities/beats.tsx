import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming, ZoomIn } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Segmented } from '../segmented';
import { Text } from '../text';
import { FootSteps } from './footsteps';
import { ActivityFrame } from './frame';

const SPEEDS = { slow: 0.65, normal: 1, fast: 1.2 } as const;
const COUNT_IN = ['5', '6', '7', '8'];

export function BeatsActivity({ prompt, bpm, counts, color }: { prompt: string; bpm: number; counts: string[]; color: string }) {
  const c = useColors();
  const [mode, setMode] = useState<'idle' | 'countin' | 'running'>('idle');
  const [beat, setBeat] = useState(-1);
  const [countIn, setCountIn] = useState(-1);
  const [speed, setSpeed] = useState<keyof typeof SPEEDS>('slow');
  const pulse = useSharedValue(0);
  const tick = useRef(0);
  const tempo = Math.round(bpm * SPEEDS[speed]);

  useEffect(() => {
    if (mode === 'idle') return;
    tick.current = 0;
    const t = setInterval(() => {
      const n = tick.current++;
      pulse.set(withSequence(withTiming(1, { duration: 60 }), withTiming(0, { duration: 260 })));
      if (mode === 'countin') {
        if (n < COUNT_IN.length) {
          setCountIn(n);
          play(n === COUNT_IN.length - 1 ? 'accent' : 'click', 0.8);
          return;
        }
        setCountIn(-1);
        setMode('running');
        return;
      }
      setBeat((b) => {
        const next = (b + 1) % counts.length;
        play(next % 4 === 0 ? 'accent' : 'click', 0.8);
        if (Platform.OS !== 'web')
          Haptics.impactAsync(next % 4 === 0 ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        return next;
      });
    }, 60000 / tempo);
    return () => clearInterval(t);
  }, [mode, tempo, counts.length, pulse]);

  const flash = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const running = mode !== 'idle';

  return (
    <ActivityFrame
      kind="Practice · Step to the beat"
      icon="musical-notes"
      prompt={prompt}
      color={color}
      footer={
        <View style={styles.controls}>
          <Button
            label={running ? 'Stop' : 'Start'}
            icon={running ? 'stop' : 'play'}
            compact
            variant={running ? 'secondary' : 'primary'}
            onPress={() => {
              setBeat(-1);
              setCountIn(-1);
              setMode(running ? 'idle' : 'countin');
            }}
          />
          <View style={{ flex: 1 }}>
            <Segmented
              value={speed}
              onChange={setSpeed}
              options={[
                { value: 'slow', label: 'Slow' },
                { value: 'normal', label: 'Normal' },
                { value: 'fast', label: 'Fast' },
              ]}
            />
          </View>
        </View>
      }>
      <View>
        <FootSteps label={beat >= 0 ? counts[beat] : null} color={color} />
        {mode === 'countin' && countIn >= 0 && (
          <View style={[StyleSheet.absoluteFill, styles.countIn, { backgroundColor: c.background }]}>
            <Animated.Text key={countIn} entering={ZoomIn.springify().damping(10)} style={[styles.countInText, { color: c.text }]}>
              {COUNT_IN[countIn]}
            </Animated.Text>
            <Text variant="mono" tone="textSecondary">
              Get ready…
            </Text>
          </View>
        )}
      </View>
      <View style={styles.grid}>
        {counts.map((label, i) => {
          const on = i === beat;
          return (
            <View key={i} style={[styles.cell, { borderColor: c.line, backgroundColor: on ? color : c.background, transform: [{ scale: on ? 1.04 : 1 }] }]}>
              <Text style={[styles.num, { color: on ? INK : c.text }]}>{i + 1}</Text>
              <Text style={[styles.label, { color: on ? INK : c.textSecondary }]} numberOfLines={1}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>
      <View style={styles.tempoRow}>
        <Animated.View style={[styles.led, { backgroundColor: c.accent, borderColor: c.line }, flash]} />
        <Text variant="mono" tone="textSecondary">
          {tempo} beats per minute · count-in 5-6-7-8
        </Text>
      </View>
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  cell: { width: '23%', flexGrow: 1, borderWidth: Stroke.line, borderRadius: Radius.sm, paddingVertical: Space.sm, alignItems: 'center' },
  num: { fontFamily: Fonts.display, fontSize: 30, lineHeight: 32 },
  label: { fontFamily: Fonts.monoBold, fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase' },
  tempoRow: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  led: { width: 12, height: 12, borderWidth: Stroke.line, borderRadius: Radius.sm },
  controls: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  countIn: { alignItems: 'center', justifyContent: 'center', borderRadius: 3 },
  countInText: { fontFamily: Fonts.display, fontSize: 96, lineHeight: 96 },
});
