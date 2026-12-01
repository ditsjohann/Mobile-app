import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { Space } from '@/constants/theme';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame, shuffleNotSame, Tile } from './frame';

export function OrderActivity({ prompt, items, color }: { prompt: string; items: string[]; color: string }) {
  const [seed, setSeed] = useState(0);
  const pool = useMemo(() => shuffleNotSame(items), [items, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const remaining = pool.filter((p) => !picked.includes(p));
  const score = picked.filter((p, i) => p === items[i]).length;

  const tap = (item: string) => {
    if (checked) return;
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
    setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]));
  };
  const reset = () => {
    setPicked([]);
    setChecked(false);
    setSeed((s) => s + 1);
  };

  return (
    <ActivityFrame
      kind="Practice · Put it in order"
      icon="swap-vertical"
      prompt={prompt}
      color={color}
      footer={
        checked ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood={score === items.length ? 'happy' : 'think'} />
            <Text variant="label" style={{ flex: 1 }}>
              {score === items.length ? 'Perfect order!' : `${score} of ${items.length} in the right place.`}
            </Text>
            <Button label="Again" compact variant="secondary" onPress={reset} />
          </Animated.View>
        ) : (
          <Text variant="mono" tone="textMuted">
            Tap the steps in order · tap a placed step to remove it
          </Text>
        )
      }>
      <View style={styles.list}>
        {items.map((_, i) => {
          const item = picked[i];
          const right = checked && item === items[i];
          return (
            <Animated.View key={i} layout={LinearTransition}>
              {item ? (
                <Tile
                  label={item}
                  badge={String(i + 1)}
                  state={checked ? (right ? 'correct' : 'wrong') : 'done'}
                  color={color}
                  onPress={() => tap(item)}
                  disabled={checked}
                />
              ) : (
                <Tile label="…" badge={String(i + 1)} state="muted" disabled />
              )}
              {checked && !right && (
                <Text variant="caption" tone="textSecondary" style={styles.fix}>
                  → {items[i]}
                </Text>
              )}
            </Animated.View>
          );
        })}
      </View>
      {remaining.length > 0 && (
        <View style={styles.pool}>
          {remaining.map((item) => (
            <Animated.View key={item} layout={LinearTransition} entering={FadeIn}>
              <Tile label={item} onPress={() => tap(item)} />
            </Animated.View>
          ))}
        </View>
      )}
      {!checked && picked.length === items.length && (
        <Button
          label="Check my order"
          onPress={() => {
            play(picked.every((p, i) => p === items[i]) ? 'success' : 'wrong', 0.7);
            setChecked(true);
          }}
        />
      )}
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  list: { gap: Space.sm },
  pool: { gap: Space.sm, paddingTop: Space.sm },
  fix: { marginTop: 4, marginLeft: Space.md },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});
