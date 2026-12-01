import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, SlideInRight } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import type { QuizQuestion } from '@/data/types';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Button } from './button';
import { Bubble, Kip } from './mascot';
import { Text } from './text';

const LETTERS = ['A', 'B', 'C', 'D'];

export function Quiz({
  questions,
  color,
  best,
  onFinish,
}: {
  questions: QuizQuestion[];
  color: string;
  best?: number;
  onFinish: (score: number) => void;
}) {
  const c = useColors();
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const done = i >= questions.length;
  const q = questions[Math.min(i, questions.length - 1)];
  const pick = picks[i];
  const score = picks.filter((p, k) => p === questions[k].answer).length;

  const choose = (o: number) => {
    if (pick !== undefined) return;
    const ok = o === q.answer;
    play(ok ? 'pop' : 'wrong', 0.8);
    if (Platform.OS !== 'web')
      Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
    setPicks((p) => [...p, o]);
  };
  const next = () => {
    if (i + 1 >= questions.length) onFinish(picks.filter((p, k) => p === questions[k].answer).length);
    setI((x) => x + 1);
  };

  return (
    <View style={{ gap: Space.md }}>
      <View style={styles.progress}>
        {questions.map((_, k) => (
          <View
            key={k}
            style={[
              styles.seg,
              {
                borderColor: c.line,
                backgroundColor: picks[k] === undefined ? (k === i ? c.accent : 'transparent') : picks[k] === questions[k].answer ? c.success : c.danger,
              },
            ]}
          />
        ))}
        {best != null && (
          <Text variant="mono" tone="textMuted" style={{ marginLeft: Space.sm }}>
            Best {best}/{questions.length}
          </Text>
        )}
      </View>

      {done ? (
        <Animated.View entering={FadeIn} style={[styles.end, { borderColor: c.line, backgroundColor: c.surface }]}>
          <Kip size={78} mood={score === questions.length ? 'happy' : score === 0 ? 'sad' : 'idle'} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[styles.score, { color: c.text }]}>
              {score}/{questions.length}
            </Text>
            <Text variant="caption" tone="textSecondary">
              {score === questions.length ? 'Full marks. Kip is impressed.' : score === 0 ? 'Tough one. Reread the lesson and retry.' : 'Solid. Retry for full marks?'}
            </Text>
            <Button
              label="Retry quiz"
              compact
              variant="secondary"
              style={{ alignSelf: 'flex-start', marginTop: Space.sm }}
              onPress={() => {
                setI(0);
                setPicks([]);
              }}
            />
          </View>
        </Animated.View>
      ) : (
        <Animated.View key={i} entering={SlideInRight.springify().damping(18)} style={{ gap: Space.md }}>
          <Text variant="mono" tone="textMuted">
            Question {i + 1} of {questions.length}
          </Text>
          <Text style={[styles.q, { color: c.text }]}>{q.q}</Text>
          <View style={{ gap: Space.sm }}>
            {q.options.map((o, k) => {
              const state = pick === undefined ? 'idle' : k === q.answer ? 'right' : k === pick ? 'wrong' : 'off';
              const bg = state === 'right' ? c.successSoft : state === 'wrong' ? c.dangerSoft : c.surface;
              const border = state === 'right' ? c.success : state === 'wrong' ? c.danger : state === 'off' ? c.border : c.line;
              return (
                <Pressable
                  key={k}
                  onPress={() => choose(k)}
                  disabled={pick !== undefined}
                  accessibilityRole="button"
                  accessibilityLabel={o}
                  style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: bg, borderColor: border, opacity: state === 'off' ? 0.55 : 1, transform: [{ translateX: pressed ? 3 : 0 }] },
                  ]}>
                  <View style={[styles.letter, { borderColor: border, backgroundColor: state === 'idle' ? color : 'transparent' }]}>
                    <Text style={[styles.letterText, { color: state === 'idle' ? INK : border }]}>{LETTERS[k]}</Text>
                  </View>
                  <Text variant="bodyMedium" style={{ flex: 1 }}>
                    {o}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          {pick !== undefined && (
            <Animated.View entering={FadeInDown.springify().damping(16)} style={styles.feedback}>
              <Kip size={52} mood={pick === q.answer ? 'happy' : 'sad'} />
              <Bubble style={{ flex: 1 }}>
                <Text variant="label" style={{ color: pick === q.answer ? c.success : c.danger }}>
                  {pick === q.answer ? 'Yes!' : 'Not quite.'}
                </Text>
                <Text variant="caption" style={{ marginTop: 2 }}>
                  {q.why}
                </Text>
              </Bubble>
            </Animated.View>
          )}
          {pick !== undefined && <Button label={i + 1 < questions.length ? 'Next question' : 'See my score'} icon="arrow-forward" onPress={next} />}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  progress: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  seg: { width: 28, height: 10, borderWidth: Stroke.line, borderRadius: Radius.sm },
  q: { fontFamily: Fonts.display, fontSize: 30, lineHeight: 31, textTransform: 'uppercase' },
  option: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  letter: { width: 28, height: 28, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  letterText: { fontFamily: Fonts.monoBold, fontSize: 13 },
  feedback: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  end: { flexDirection: 'row', alignItems: 'center', gap: Space.lg, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg },
  score: { fontFamily: Fonts.display, fontSize: 56, lineHeight: 54 },
});
