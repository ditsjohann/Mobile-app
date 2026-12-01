import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Button } from '../button';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame } from './frame';

export function TrueFalseActivity({
  prompt,
  statements,
  color,
}: {
  prompt: string;
  statements: { text: string; answer: boolean; why: string }[];
  color: string;
}) {
  const c = useColors();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = i >= statements.length;
  const s = statements[Math.min(i, statements.length - 1)];
  const given = answers[i];
  const score = answers.filter((a, k) => a === statements[k].answer).length;

  const answer = (v: boolean) => {
    if (given !== undefined) return;
    const ok = v === s.answer;
    play(ok ? 'pop' : 'wrong', 0.8);
    if (Platform.OS !== 'web')
      Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
    setAnswers((a) => [...a, v]);
  };

  return (
    <ActivityFrame
      kind="Practice · True or false"
      icon="help-circle-outline"
      prompt={prompt}
      color={color}
      footer={
        <View style={styles.dots}>
          {statements.map((st, k) => (
            <View
              key={k}
              style={[
                styles.dot,
                {
                  borderColor: c.line,
                  backgroundColor: answers[k] === undefined ? 'transparent' : answers[k] === st.answer ? c.success : c.danger,
                },
              ]}
            />
          ))}
          <Text variant="mono" tone="textMuted" style={{ marginLeft: 'auto' }}>
            {Math.min(i + 1, statements.length)}/{statements.length}
          </Text>
        </View>
      }>
      {done ? (
        <Animated.View entering={FadeIn} style={styles.result}>
          <Kip size={56} mood={score === statements.length ? 'happy' : score > statements.length / 2 ? 'idle' : 'sad'} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.score, { color: c.text }]}>
              {score}/{statements.length}
            </Text>
            <Text variant="caption" tone="textSecondary">
              {score === statements.length ? 'Flawless.' : 'Read the explanations and try again.'}
            </Text>
          </View>
          <Button
            label="Again"
            compact
            variant="secondary"
            onPress={() => {
              setI(0);
              setAnswers([]);
            }}
          />
        </Animated.View>
      ) : (
        <Animated.View key={i} entering={SlideInRight.springify().damping(18)} style={{ gap: Space.md }}>
          <View style={[styles.card, { borderColor: c.line, backgroundColor: c.background }]}>
            <Text style={[styles.statement, { color: c.text }]}>“{s.text}”</Text>
          </View>
          {given === undefined ? (
            <View style={styles.row}>
              <Button label="True" icon="checkmark" style={{ flex: 1 }} color={c.successSoft} onPress={() => answer(true)} />
              <Button label="False" icon="close" style={{ flex: 1 }} color={c.dangerSoft} onPress={() => answer(false)} />
            </View>
          ) : (
            <Animated.View entering={FadeIn} style={{ gap: Space.md }}>
              <View style={[styles.verdict, { borderColor: given === s.answer ? c.success : c.danger, backgroundColor: given === s.answer ? c.successSoft : c.dangerSoft }]}>
                <Text variant="label" style={{ color: given === s.answer ? c.success : c.danger }}>
                  {given === s.answer ? 'Correct.' : `Not quite. It’s ${s.answer ? 'true' : 'false'}.`}
                </Text>
                <Text variant="body" style={{ marginTop: 4 }}>
                  {s.why}
                </Text>
              </View>
              <Button label={i + 1 < statements.length ? 'Next' : 'See score'} icon="arrow-forward" compact onPress={() => setI((x) => x + 1)} />
            </Animated.View>
          )}
        </Animated.View>
      )}
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg, minHeight: 96, justifyContent: 'center' },
  statement: { fontFamily: Fonts.semibold, fontSize: 19, lineHeight: 26 },
  row: { flexDirection: 'row', gap: Space.sm },
  verdict: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 14, height: 14, borderWidth: Stroke.line, borderRadius: Radius.sm },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  score: { fontFamily: Fonts.display, fontSize: 44, lineHeight: 44 },
});
