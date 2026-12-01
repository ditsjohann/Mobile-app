import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Button } from '../button';
import { Text } from '../text';
import { ActivityFrame } from './frame';

/** Rough English syllable count: good enough for haiku practice. */
export function syllables(word: string) {
  let w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const m = w.match(/[aeiouy]{1,2}/g);
  return m ? m.length : 1;
}

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const LINE = 30;

export function ReflectActivity({
  prompt,
  placeholder,
  exactWords,
  syllables: targets,
  minWords,
  color,
  initial,
  onSave,
  onShare,
}: {
  prompt: string;
  placeholder: string;
  exactWords?: number;
  syllables?: number[];
  minWords?: number;
  color: string;
  initial?: string;
  onSave: (text: string) => void;
  onShare?: (text: string) => Promise<void>;
}) {
  const c = useColors();
  const [text, setText] = useState(initial ?? '');
  const [status, setStatus] = useState<'idle' | 'saved' | 'shared'>(initial ? 'saved' : 'idle');
  const [sharing, setSharing] = useState(false);
  const count = words(text).length;
  const lines = text.split('\n');
  const lineCounts = useMemo(() => lines.map((l) => words(l).reduce((n, w) => n + syllables(w), 0)), [text]); // eslint-disable-line react-hooks/exhaustive-deps

  const valid = targets
    ? targets.every((t, i) => lineCounts[i] === t) && lines.filter((l) => l.trim()).length === targets.length
    : exactWords
      ? count === exactWords
      : count >= (minWords ?? 1);
  const rows = Math.max(targets?.length ?? 0, 4, lines.length);

  return (
    <ActivityFrame
      kind="Practice · Write it"
      icon="create-outline"
      prompt={prompt}
      color={color}
      footer={
        <View style={styles.footer}>
          {targets ? (
            <View style={styles.counters}>
              {targets.map((t, i) => {
                const n = lineCounts[i] ?? 0;
                const ok = n === t;
                return (
                  <View key={i} style={[styles.chip, { borderColor: ok ? c.success : c.border, backgroundColor: ok ? c.successSoft : 'transparent' }]}>
                    <Text variant="mono" style={{ color: ok ? c.success : c.textSecondary }}>
                      L{i + 1} {n}/{t}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={[styles.chip, { borderColor: valid ? c.success : c.border, backgroundColor: valid ? c.successSoft : 'transparent' }]}>
              <Text variant="mono" style={{ color: valid ? c.success : c.textSecondary }}>
                {count}
                {exactWords ? `/${exactWords}` : minWords ? `/${minWords}+` : ''} words
              </Text>
            </View>
          )}
          {status !== 'idle' && (
            <View style={styles.saved}>
              <Ionicons name="checkmark" size={14} color={c.success} />
              <Text variant="mono" style={{ color: c.success }}>
                {status === 'shared' ? 'Shared' : 'Saved'}
              </Text>
            </View>
          )}
        </View>
      }>
      <View style={[styles.paper, { borderColor: c.line, backgroundColor: c.background }]}>
        {Array.from({ length: rows }, (_, i) => (
          <View key={i} style={[styles.rule, { top: 12 + (i + 1) * LINE - 1, backgroundColor: c.border }]} />
        ))}
        <View style={[styles.margin, { backgroundColor: color }]} />
        <TextInput
          value={text}
          onChangeText={(t) => {
            setText(t);
            setStatus('idle');
          }}
          placeholder={placeholder}
          placeholderTextColor={c.textMuted}
          multiline
          style={[styles.input, { color: c.text, minHeight: rows * LINE + 12 }]}
        />
      </View>
      <View style={styles.actions}>
        <Button
          label="Save"
          icon="bookmark-outline"
          compact
          variant="secondary"
          disabled={!text.trim()}
          onPress={() => {
            onSave(text.trim());
            setStatus('saved');
          }}
        />
        {onShare && (
          <Button
            label="Share with everyone"
            icon="paper-plane-outline"
            compact
            disabled={!valid || sharing}
            loading={sharing}
            onPress={async () => {
              setSharing(true);
              try {
                onSave(text.trim());
                await onShare(text.trim());
                setStatus('shared');
              } finally {
                setSharing(false);
              }
            }}
          />
        )}
      </View>
    </ActivityFrame>
  );
}

const styles = StyleSheet.create({
  paper: { borderWidth: Stroke.line, borderRadius: Radius.sm, overflow: 'hidden' },
  rule: { position: 'absolute', left: 0, right: 0, height: 1 },
  margin: { position: 'absolute', left: 30, top: 0, bottom: 0, width: 2 },
  input: { fontFamily: Fonts.medium, fontSize: 17, lineHeight: LINE, paddingTop: 12, paddingBottom: 0, paddingLeft: 42, paddingRight: 12, textAlignVertical: 'top' },
  footer: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, flexWrap: 'wrap' },
  counters: { flexDirection: 'row', gap: 6 },
  chip: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 3 },
  saved: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' },
  actions: { flexDirection: 'row', gap: Space.sm, flexWrap: 'wrap' },
});

