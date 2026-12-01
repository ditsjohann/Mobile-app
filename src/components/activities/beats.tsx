import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Button } from '../button';
import { Segmented } from '../segmented';
import { Text } from '../text';
import { ActivityFrame } from './frame';

const SPEEDS = { slow: 0.65, normal: 1, fast: 1.2 } as const;

export function BeatsActivity({ prompt, bpm, counts, color }: { prompt: string; bpm: number; counts: string[]; color: string }) {
  const c = useColors();
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(-1);
  const [speed, setSpeed] = useState<keyof typeof SPEEDS>('slow');
  const pulse = useSharedValue(0);
  const tempo = Math.round(bpm * SPEEDS[speed]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setBeat((b) => {
        const n = (b + 1) % counts.length;
        if (Platform.OS !== 'web') Haptics.impactAsync(n % 4 === 0 ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        return n;
      });
      pulse.value = withSequence(withTiming(1, { duration: 60 }), withTiming(0, { duration: 260 }));
    }, 60000 / tempo);
    return () => clearInterval(t);
  }, [running, tempo, counts.length, pulse]);

  const flash = useAnimatedStyle(() => ({ opacity: pulse.value }));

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
              setRunning((r) => !r);
              setBeat(-1);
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
          {tempo} beats per minute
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
});
