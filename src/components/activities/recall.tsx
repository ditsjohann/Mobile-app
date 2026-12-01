import * as Haptics from 'expo-haptics';
import { useEffect, useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame, shuffle, Tile } from './frame';

export function RecallActivity({
  prompt,
  items,
  decoys,
  seconds,
  color,
}: {
  prompt: string;
  items: string[];
  decoys: string[];
  seconds: number;
  color: string;
}) {
  const c = useColors();
  const [stage, setStage] = useState<'intro' | 'memorize' | 'pick' | 'result'>('intro');
  const [left, setLeft] = useState(seconds);
  const [picked, setPicked] = useState<string[]>([]);
  const [round, setRound] = useState(0);
  const grid = useMemo(() => shuffle([...items, ...decoys]), [items, decoys, round]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (stage !== 'memorize') return;
    const end = Date.now() + seconds * 1000;
    const t = setInterval(() => {
      const s = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, s));
      if (s <= 0) {
        clearInterval(t);
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        setStage('pick');
      }
    }, 200);
    return () => clearInterval(t);
  }, [stage, seconds]);

  const hits = picked.filter((p) => items.includes(p)).length;
  const restart = () => {
    setPicked([]);
    setLeft(seconds);
    setRound((r) => r + 1);
    setStage('intro');
  };

  return (
    <ActivityFrame
      kind="Practice · Memory test"
      icon="eye-outline"
      prompt={prompt}
      color={color}
      footer={
        stage === 'result' ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood={hits === items.length ? 'happy' : 'think'} />
            <Text variant="label" style={{ flex: 1 }}>
              You remembered {hits} of {items.length}.
            </Text>
            <Button label="Again" compact variant="secondary" onPress={restart} />
          </Animated.View>
        ) : stage === 'pick' ? (
          <View style={styles.result}>
            <Text variant="mono" tone="textMuted" style={{ flex: 1 }}>
              Picked {picked.length}/{items.length}
            </Text>
            <Button label="Check" compact disabled={picked.length !== items.length} onPress={() => setStage('result')} />
          </View>
        ) : stage === 'memorize' ? (
          <Text variant="mono" tone="textMuted">
            Build a vivid image for each word
          </Text>
        ) : (
          <Button label={`Start · ${seconds}s`} icon="play" compact onPress={() => setStage('memorize')} />
        )
      }>
      {stage === 'intro' && (
        <View style={[styles.cover, { borderColor: c.line, backgroundColor: c.background }]}>
          <Text variant="mono" tone="textSecondary">
            {items.length} words · {seconds} seconds
          </Text>
        </View>
      )}
      {stage === 'memorize' && (
        <View style={{ gap: Space.md }}>
          <Text style={[styles.timer, { color: c.text }]}>{left}</Text>
          <View style={styles.grid}>
            {items.map((w, i) => (
              <Animated.View key={w} entering={ZoomIn.delay(i * 80)} style={[styles.word, { borderColor: c.line, backgroundColor: color }]}>
                <Text style={styles.wordText}>{w}</Text>
              </Animated.View>
            ))}
          </View>
        </View>
      )}
      {(stage === 'pick' || stage === 'result') && (
        <View style={styles.grid}>
          {grid.map((w) => {
            const sel = picked.includes(w);
            const real = items.includes(w);
            const state =
              stage === 'result' ? (sel && real ? 'correct' : sel && !real ? 'wrong' : real ? 'selected' : 'muted') : sel ? 'done' : 'idle';
            return (
              <Tile
                key={w}
                label={w}
                state={state}
                color={color}
                disabled={stage === 'result'}
                style={styles.pick}
                onPress={() =>
                  setPicked((p) => (p.includes(w) ? p.filter((x) => x !== w) : p.length < items.length ? [...p, w] : p))
                }
              />
            );
          })}
        </View>
      )}
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  cover: { height: 120, borderWidth: Stroke.line, borderStyle: 'dashed', borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  timer: { fontFamily: Fonts.display, fontSize: 48, lineHeight: 48 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  word: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 12, paddingVertical: 10 },
  wordText: { fontFamily: Fonts.display, fontSize: 24, lineHeight: 26, textTransform: 'uppercase', color: INK },
  pick: { minWidth: '30%', flexGrow: 1, justifyContent: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});
