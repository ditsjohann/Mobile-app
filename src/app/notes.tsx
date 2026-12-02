import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { KipSays } from '@/components/mascot';
import { Screen } from '@/components/screen';
import { SearchBox } from '@/components/search-box';
import { Text } from '@/components/text';
import { Categories, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { formatDay, lessonById } from '@/lib/daily';

/** A journal of everything you wrote in practice exercises. */
export default function NotesScreen() {
  const c = useColors();
  const app = useApp();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const notes = useMemo(
    () =>
      Object.entries(app.notes)
        .filter(([, text]) => text.trim())
        .map(([key, text]) => {
          const [day, lessonId] = key.split(':');
          return { key, day, lesson: lessonById(lessonId), text };
        })
        .sort((a, b) => b.day.localeCompare(a.day)),
    [app.notes],
  );
  const needle = q.trim().toLowerCase();
  const shown = needle ? notes.filter((n) => n.text.toLowerCase().includes(needle) || n.lesson?.title.toLowerCase().includes(needle)) : notes;

  const exportAll = async () => {
    const text = notes.map((n) => `${formatDay(n.day)} — ${n.lesson?.title ?? ''}\n${n.text}`).join('\n\n');
    const doc = `My Daily Spark notes\n\n${text}`;
    try {
      const r = await Share.share({ message: doc });
      if (r.action !== Share.dismissedAction) setStatus('Shared');
    } catch {
      try {
        await Clipboard.setStringAsync(doc);
        setStatus('All notes copied. Paste them anywhere to keep or print them.');
      } catch {
        setStatus('Could not copy. Select the text below instead.');
      }
    }
  };

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38 }}>
        Your notes
      </Text>
      <Text variant="mono" tone="textSecondary" style={{ marginTop: Space.sm, marginBottom: Space.lg }}>
        {notes.length} {notes.length === 1 ? 'note' : 'notes'} from practice: stories, haiku, reflections
      </Text>
      {notes.length === 0 ? (
        <KipSays mood="think">Nothing here yet. When a lesson asks you to write something, tap Save and it lands here.</KipSays>
      ) : (
        <View style={{ gap: Space.md }}>
          <SearchBox value={q} onChange={setQ} placeholder="Search your notes" />
          <View style={styles.row}>
            <Button label="Share or copy all" icon="share-outline" compact variant="secondary" onPress={exportAll} />
            {status && (
              <Text variant="caption" tone="success" style={{ flex: 1 }}>
                {status}
              </Text>
            )}
          </View>
          {shown.length === 0 && <KipSays mood="think">No notes match “{q}”.</KipSays>}
          {shown.map((n, i) => {
            const cat = n.lesson ? Categories[n.lesson.category] : null;
            return (
              <Animated.View key={n.key} entering={FadeInDown.delay(Math.min(i, 8) * 40).duration(300)} style={[styles.note, { borderColor: c.border, backgroundColor: c.surface }]}>
                <Pressable
                  onPress={() => n.lesson && router.push({ pathname: '/lesson/[day]', params: { day: n.day, id: n.lesson.id } })}
                  accessibilityRole="link"
                  accessibilityLabel={`Open ${n.lesson?.title ?? 'lesson'}`}
                  style={styles.head}>
                  {cat && (
                    <View style={[styles.icon, { backgroundColor: cat.tint, borderColor: c.line }]}>
                      <Ionicons name={cat.icon} size={13} color={INK} />
                    </View>
                  )}
                  <View style={{ flex: 1 }}>
                    <Text variant="label" numberOfLines={1}>
                      {n.lesson?.title}
                    </Text>
                    <Text variant="mono" tone="textMuted">
                      {formatDay(n.day, { weekday: 'short', month: 'short' })}
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" size={16} color={c.textMuted} />
                </Pressable>
                <Text variant="body" selectable style={styles.text}>
                  {n.text}
                </Text>
              </Animated.View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.md, flexWrap: 'wrap' },
  note: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
  head: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  icon: { width: 26, height: 26, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 17, lineHeight: 27 },
});
