import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Fonts, Radius, Space } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Stars } from './stars';
import { Text } from './text';

export function Composer({
  placeholder,
  withRating,
  initialRating = 0,
  onSubmit,
}: {
  placeholder: string;
  withRating?: boolean;
  initialRating?: number;
  onSubmit: (body: string, rating: number | null) => Promise<void>;
}) {
  const c = useColors();
  const [body, setBody] = useState('');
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
    <View style={[styles.wrap, { backgroundColor: c.surface, borderColor: c.border }]}>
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
          style={[styles.input, { color: c.text, backgroundColor: c.surfaceAlt }]}
        />
        <Pressable
          onPress={send}
          disabled={!canSend}
          accessibilityLabel="Send"
          style={[styles.send, { backgroundColor: canSend ? c.accent : c.surfaceAlt }]}>
          {busy ? <ActivityIndicator color="#fff" /> : <Ionicons name="arrow-up" size={20} color={canSend ? '#fff' : c.textMuted} />}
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
    marginHorizontal: Space.lg,
    marginBottom: Space.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: Radius.xl,
    padding: Space.sm,
    paddingLeft: Space.md,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Space.sm, paddingRight: Space.xs, paddingTop: Space.xs },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Space.sm },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderRadius: Radius.lg,
    paddingHorizontal: Space.lg,
    paddingTop: 12,
    paddingBottom: 12,
    fontFamily: Fonts.body,
    fontSize: 16,
  },
  send: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
