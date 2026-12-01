import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Fonts, Radius, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Stars } from './stars';
import { Text } from './text';

export function Composer({
  placeholder,
  withRating,
  initialRating = 0,
  prefill = '',
  onSubmit,
}: {
  prefill?: string;
  placeholder: string;
  withRating?: boolean;
  initialRating?: number;
  onSubmit: (body: string, rating: number | null) => Promise<void>;
}) {
  const c = useColors();
  const [body, setBody] = useState(prefill);
  const [rating, setRating] = useState(initialRating);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canSend = body.trim().length > 0 && (!withRating || rating > 0) && !busy;

  const send = async () => {
    if (!canSend) return;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(body.trim(), withRating ? rating : null);
      setBody('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not post');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={[styles.wrap, { backgroundColor: c.surface, borderColor: c.line }]}>
      {withRating && (
        <View style={styles.ratingRow}>
          <Text variant="caption" tone="textSecondary">
            Your rating
          </Text>
          <Stars value={rating} onChange={setRating} size={24} />
        </View>
      )}
      <View style={styles.inputRow}>
        <TextInput
          value={body}
          onChangeText={setBody}
          placeholder={placeholder}
          placeholderTextColor={c.textMuted}
          multiline
          numberOfLines={1}
          maxLength={1000}
          onKeyPress={(e) => {
            // On a computer, Enter sends and Shift+Enter adds a line.
            const ne = e.nativeEvent as { key?: string; shiftKey?: boolean };
            if (Platform.OS === 'web' && ne.key === 'Enter' && !ne.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          style={[styles.input, { color: c.text, backgroundColor: c.background, borderWidth: 1, borderColor: c.border }]}
        />
        <Pressable
          onPress={send}
          disabled={!canSend}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canSend, busy }}
          accessibilityLabel="Send"
          style={[styles.send, { backgroundColor: canSend ? c.accent : c.surfaceAlt, borderColor: canSend ? c.line : c.border }]}>
          {busy ? <ActivityIndicator color="#111" /> : <Ionicons name="arrow-up" size={20} color={canSend ? '#111110' : c.textMuted} />}
        </Pressable>
      </View>
      {error && (
        <Text variant="caption" style={{ color: c.danger, marginTop: 6 }}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderTopWidth: 2,
    padding: Space.sm,
    paddingHorizontal: Space.lg,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Space.sm, paddingRight: Space.xs, paddingTop: Space.xs },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Space.sm },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderRadius: Radius.md,
    paddingHorizontal: Space.md,
    paddingTop: 12,
    paddingBottom: 12,
    fontFamily: Fonts.body,
    fontSize: 16,
  },
  send: { width: 44, height: 44, borderRadius: Radius.md, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
