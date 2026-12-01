import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { play } from '@/lib/sound';
import { Kip } from '../mascot';
import { Text } from '../text';
import { ActivityFrame } from './frame';

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

export function InputActivity({
  prompt,
  questions,
  color,
}: {
  prompt: string;
  questions: { q: string; answers: string[]; hint?: string }[];
  color: string;
}) {
  const [solved, setSolved] = useState<boolean[]>(() => questions.map(() => false));
  const done = solved.every(Boolean);
  return (
    <ActivityFrame
      kind="Practice · Type the answer"
      icon="keypad-outline"
      prompt={prompt}
      color={color}
      footer={
        done ? (
          <Animated.View entering={FadeIn} style={styles.result}>
            <Kip size={44} mood="happy" />
            <Text variant="label">All correct. Nicely done.</Text>
          </Animated.View>
        ) : (
          <Text variant="mono" tone="textMuted">
            {solved.filter(Boolean).length}/{questions.length} solved · press return to check
          </Text>
        )
      }>
      <View style={{ gap: Space.md }}>
        {questions.map((q, i) => (
          <Question key={i} {...q} color={color} onSolved={() => setSolved((s) => s.map((v, k) => (k === i ? true : v)))} />
        ))}
      </View>
    </ActivityFrame>
  );
}

function Question({ q, answers, hint, color, onSolved }: { q: string; answers: string[]; hint?: string; color: string; onSolved: () => void }) {
  const c = useColors();
  const [value, setValue] = useState('');
  const [state, setState] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [tries, setTries] = useState(0);
  const shake = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  const check = () => {
    if (!value.trim() || state === 'right') return;
    const ok = answers.some((a) => norm(a) === norm(value));
    play(ok ? 'pop' : 'wrong', 0.7);
    if (Platform.OS !== 'web')
      Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
    if (ok) {
      setState('right');
      onSolved();
    } else {
      setState('wrong');
      setTries((t) => t + 1);
      shake.set(withSequence(withTiming(-8, { duration: 50 }), withTiming(8, { duration: 50 }), withTiming(-5, { duration: 50 }), withTiming(0, { duration: 50 })));
    }
  };

  const border = state === 'right' ? c.success : state === 'wrong' ? c.danger : c.line;
  return (
    <View style={{ gap: 6 }}>
      <Text variant="label">{q}</Text>
      <Animated.View style={[styles.row, shakeStyle]}>
        <TextInput
          value={value}
          onChangeText={(t) => {
            setValue(t);
            if (state === 'wrong') setState('idle');
          }}
          onSubmitEditing={check}
          editable={state !== 'right'}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          placeholder="Your answer"
          placeholderTextColor={c.textMuted}
          style={[styles.input, { borderColor: border, color: c.text, backgroundColor: state === 'right' ? c.successSoft : c.background }]}
        />
        <Pressable
          onPress={check}
          accessibilityLabel="Check answer"
          style={[styles.go, { borderColor: c.line, backgroundColor: state === 'right' ? color : c.accent }]}>
          <Ionicons name={state === 'right' ? 'checkmark' : 'arrow-forward'} size={18} color={INK} />
        </Pressable>
      </Animated.View>
      {state === 'wrong' && tries >= 1 && (
        <Text variant="caption" style={{ color: c.danger }}>
          {tries >= 2 ? `Answer: ${answers[0]}` : hint ? `Hint: ${hint}` : 'Not quite. Try again.'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Space.sm },
  input: { flex: 1, height: 44, borderWidth: Stroke.line, borderRadius: Radius.md, paddingHorizontal: Space.md, fontFamily: Fonts.mono, fontSize: 16 },
  go: { width: 44, height: 44, borderWidth: Stroke.line, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
});
