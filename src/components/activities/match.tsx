import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Space } from '@/constants/theme';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame, shuffleNotSame, Tile } from './frame';

export function MatchActivity({ prompt, pairs, color }: { prompt: string; pairs: [string, string][]; color: string }) {
  const [seed, setSeed] = useState(0);
  const right = useMemo(() => shuffleNotSame(pairs.map((p) => p[1])), [pairs, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<Record<number, string>>({});
  const [wrong, setWrong] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const done = Object.keys(matched).length === pairs.length;
  const usedRight = new Set(Object.values(matched));

  const pickRight = (r: string) => {
    if (sel == null || usedRight.has(r)) return;
    setTries((t) => t + 1);
    if (pairs[sel][1] === r) {
      play('pop', 0.7);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setMatched((m) => ({ ...m, [sel]: r }));
      setSel(null);
    } else {
      play('wrong', 0.6);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setWrong(r);
      setTimeout(() => setWrong(null), 600);
    }
  };
  const reset = () => {
    setMatched({});
    setSel(null);
    setTries(0);
    setSeed((s) => s + 1);
  };

  return (
    <ActivityFrame
      kind="Practice · Match the pairs"
      icon="git-compare"
      prompt={prompt}
      color={color}
      footer={
        done ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood="happy" />
            <Text variant="label" style={{ flex: 1 }}>
              All matched in {tries} {tries === 1 ? 'try' : 'tries'}.
            </Text>
            <Button label="Again" compact variant="secondary" onPress={reset} />
          </Animated.View>
        ) : (
          <Text variant="mono" tone="textMuted">
            Tap a left card, then its partner on the right
          </Text>
        )
      }>
      <View style={styles.cols}>
        <View style={styles.col}>
          {pairs.map(([l], i) => (
            <Tile
              key={l}
              label={l}
              badge={matched[i] ? String(i + 1) : undefined}
              state={matched[i] ? 'done' : sel === i ? 'selected' : 'idle'}
              color={color}
              disabled={!!matched[i]}
              onPress={() => setSel(sel === i ? null : i)}
            />
          ))}
        </View>
        <View style={styles.col}>
          {right.map((r) => {
            const li = Number(Object.keys(matched).find((k) => matched[Number(k)] === r));
            const isMatched = usedRight.has(r);
            return (
              <Tile
                key={r}
                label={r}
                badge={isMatched ? String(li + 1) : undefined}
                state={isMatched ? 'done' : wrong === r ? 'wrong' : 'idle'}
                color={color}
                disabled={isMatched}
                onPress={() => pickRight(r)}
              />
            );
          })}
        </View>
      </View>
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  cols: { flexDirection: 'row', gap: Space.sm },
  col: { flex: 1, gap: Space.sm, minWidth: 0 },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});
