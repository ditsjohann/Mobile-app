import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { PanResponder, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useSharedValue } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame } from './frame';

type Q = { q: string; min: number; max: number; step: number; answer: number; tolerance: number; unit?: string; why: string };

const fmt = (n: number, unit?: string) => `${n.toLocaleString()}${unit ? (unit === '°' ? '°' : ` ${unit}`) : ''}`;

/** Guess a number on a slider, lock it in, then see how close you were. */
export function EstimateActivity({ prompt, questions, color }: { prompt: string; questions: Q[]; color: string }) {
  const [results, setResults] = useState<(boolean | null)[]>(() => questions.map(() => null));
  const done = results.every((r) => r !== null);
  const right = results.filter(Boolean).length;
  return (
    <ActivityFrame
      kind="Practice · Estimate it"
      icon="speedometer-outline"
      prompt={prompt}
      color={color}
      footer={
        done ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood={right === questions.length ? 'wow' : 'happy'} />
            <Text variant="label" style={{ flex: 1 }}>
              {right}/{questions.length} inside the range. {right === questions.length ? 'Sharp instincts!' : 'Estimating gets better with practice.'}
            </Text>
          </Animated.View>
        ) : (
          <Text variant="mono" tone="textMuted">
            Drag the slider, then lock in · {results.filter((r) => r !== null).length}/{questions.length} done
          </Text>
        )
      }>
      <View style={{ gap: Space.xl }}>
        {questions.map((q, i) => (
          <Estimate key={i} {...q} color={color} onDone={(ok) => setResults((r) => r.map((v, k) => (k === i ? ok : v)))} />
        ))}
      </View>
    </ActivityFrame>
  );
}

function Estimate({ q, min, max, step, answer, tolerance, unit, why, color, onDone }: Q & { color: string; onDone: (ok: boolean) => void }) {
  const c = useColors();
  const snap = (v: number) => Math.min(max, Math.max(min, min + Math.round((v - min) / step) * step));
  const [value, setValue] = useState(() => snap((min + max) / 2));
  const [locked, setLocked] = useState(false);
  const [width, setWidth] = useState(0);
  // Where the finger first landed on the track (kept outside React state; only read in handlers).
  const startX = useSharedValue(0);
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const ok = Math.abs(value - answer) <= tolerance;

  const pan = useMemo(() => {
    const at = (x: number) => min + Math.round(((Math.min(width, Math.max(0, x)) / (width || 1)) * (max - min)) / step) * step;
    const set = (v: number) =>
      setValue((old) => {
        const next = Math.min(max, Math.max(min, v));
        if (old !== next && Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
        return next;
      });
    return PanResponder.create({
      onStartShouldSetPanResponder: () => !locked && width > 0,
      onMoveShouldSetPanResponder: () => !locked && width > 0,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        startX.set(e.nativeEvent.locationX);
        set(at(e.nativeEvent.locationX));
      },
      onPanResponderMove: (_, g) => set(at(startX.get() + g.dx)),
    });
  }, [locked, width, min, max, step, startX]);

  const lock = () => {
    setLocked(true);
    play(ok ? 'pop' : 'wrong', 0.7);
    if (Platform.OS !== 'web')
      Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
    onDone(ok);
  };
  const nudge = (d: number) => !locked && setValue((v) => snap(v + d * step));

  return (
    <View style={{ gap: Space.sm }}>
      <Text variant="label">{q}</Text>
      <View style={styles.valueRow}>
        <Pressable onPress={() => nudge(-1)} disabled={locked} accessibilityRole="button" accessibilityLabel="Less" hitSlop={6} style={[styles.nudge, { borderColor: c.line, opacity: locked ? 0.3 : 1 }]}>
          <Ionicons name="remove" size={16} color={c.text} />
        </Pressable>
        <Text style={[styles.value, { color: c.text }]}>{fmt(value, unit)}</Text>
        <Pressable onPress={() => nudge(1)} disabled={locked} accessibilityRole="button" accessibilityLabel="More" hitSlop={6} style={[styles.nudge, { borderColor: c.line, opacity: locked ? 0.3 : 1 }]}>
          <Ionicons name="add" size={16} color={c.text} />
        </Pressable>
      </View>
      <View
        {...pan.panHandlers}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={q}
        accessibilityValue={{ min, max, now: value, text: fmt(value, unit) }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => nudge(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
        style={styles.hit}>
        <View pointerEvents="none" style={[styles.track, { borderColor: c.line, backgroundColor: c.surfaceAlt }]}>
          <View style={[styles.fill, { width: `${pct(value)}%`, backgroundColor: color }]} />
          {locked && (
            <Animated.View
              entering={FadeIn.duration(300)}
              style={[styles.band, { left: `${pct(Math.max(min, answer - tolerance))}%`, width: `${Math.max(1.5, pct(Math.min(max, answer + tolerance)) - pct(Math.max(min, answer - tolerance)))}%`, backgroundColor: c.success }]}
            />
          )}
        </View>
        {width > 0 && <View pointerEvents="none" style={[styles.thumb, { left: (pct(value) / 100) * width - 13, borderColor: c.line, backgroundColor: locked ? (ok ? c.success : c.danger) : c.accent }]} />}
        {locked && width > 0 && (
          <Animated.View pointerEvents="none" entering={FadeInDown} style={[styles.answerPin, { left: (pct(answer) / 100) * width - 1 }]}>
            <View style={[styles.pinLine, { backgroundColor: c.text }]} />
          </Animated.View>
        )}
      </View>
      <View style={styles.ends}>
        <Text variant="mono" tone="textMuted">
          {fmt(min, unit)}
        </Text>
        <Text variant="mono" tone="textMuted">
          {fmt(max, unit)}
        </Text>
      </View>
      {locked ? (
        <Animated.View entering={FadeIn} style={[styles.reveal, { borderColor: ok ? c.success : c.danger, backgroundColor: ok ? c.successSoft : c.dangerSoft }]}>
          <Text variant="label" style={{ color: INK }}>
            {ok ? 'Inside the range! ' : `Off by ${Math.abs(value - answer).toLocaleString()}. `}Answer: {fmt(answer, unit)}
          </Text>
          <Text variant="caption" style={{ color: INK }}>
            {why}
          </Text>
        </Animated.View>
      ) : (
        <Button label="Lock in" icon="lock-closed" compact style={{ alignSelf: 'flex-start' }} onPress={lock} accessibilityLabel={`Lock in ${fmt(value, unit)}`} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  valueRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  value: { fontFamily: Fonts.display, fontSize: 34, lineHeight: 36, minWidth: 90, textAlign: 'center' },
  nudge: { width: 30, height: 30, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  hit: { height: 40, justifyContent: 'center' },
  track: { height: 14, borderWidth: Stroke.line, borderRadius: Radius.sm, overflow: 'hidden' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  band: { position: 'absolute', top: 0, bottom: 0, opacity: 0.85 },
  thumb: { position: 'absolute', top: 7, width: 26, height: 26, borderWidth: Stroke.bold, borderRadius: Radius.sm },
  answerPin: { position: 'absolute', top: 0, bottom: 0, width: 2 },
  pinLine: { flex: 1, width: 2 },
  ends: { flexDirection: 'row', justifyContent: 'space-between' },
  reveal: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md, gap: 4 },
});
