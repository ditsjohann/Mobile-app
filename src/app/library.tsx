import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';

import { KipSays } from '@/components/mascot';
import { Chips } from '@/components/room/room-view';
import { Screen } from '@/components/screen';
import { SearchBox } from '@/components/search-box';
import { Text } from '@/components/text';
import { Categories, CATEGORY_IDS, INK, Radius, Space, Stroke, type CategoryId } from '@/constants/theme';
import { ARTICLES } from '@/data/articles';
import { GENRES, LESSONS } from '@/data/lessons';
import type { Lesson } from '@/data/types';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useToday } from '@/hooks/use-today';
import { lastDayFor } from '@/lib/daily';

const text = (l: Lesson) =>
  [l.title, l.hook, l.story.title, l.story.body, ...l.lesson, ...(l.steps ?? []), l.example.title, l.example.body, l.fact, l.challenge].join(' ').toLowerCase();

/** Search and browse every lesson, or just the ones you saved. */
export default function LibraryScreen() {
  const c = useColors();
  const app = useApp();
  const today = useToday();
  const [q, setQ] = useState('');
  const [topic, setTopicRaw] = useState<'all' | 'saved' | CategoryId>('all');
  const [genre, setGenre] = useState('all');
  const setTopic = (t: typeof topic) => {
    setTopicRaw(t);
    setGenre('all');
  };
  const genres = topic !== 'all' && topic !== 'saved' ? (GENRES[topic] ?? []) : [];
  const learnedIds = useMemo(() => new Set(Object.values(app.history)), [app.history]);
  const index = useMemo(() => LESSONS.map((l) => ({ l, text: text(l) })), []);

  const needle = q.trim().toLowerCase();
  const list = index
    .filter(({ l, text: t }) => {
      if (topic === 'saved' && !app.bookmarks[l.id]) return false;
      if (topic !== 'all' && topic !== 'saved' && l.category !== topic) return false;
      if (genre !== 'all' && l.genre !== genre) return false;
      return !needle || needle.split(/\s+/).every((w) => t.includes(w));
    })
    .map(({ l }) => l)
    .sort((a, b) => (topic === 'saved' ? (app.bookmarks[b.id]?.at ?? '').localeCompare(app.bookmarks[a.id]?.at ?? '') : a.title.localeCompare(b.title)));

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38 }}>
        Library
      </Text>
      <Text variant="mono" tone="textSecondary" style={{ marginTop: Space.sm, marginBottom: Space.lg }}>
        {LESSONS.length} lessons · {learnedIds.size} learned · {Object.keys(app.bookmarks).length} saved
      </Text>
      <Pressable
        onPress={() => router.push('/journal')}
        accessibilityRole="link"
        accessibilityLabel="Open the Journal: illustrated long reads"
        style={({ pressed }) => [styles.journal, { borderColor: c.line, backgroundColor: c.accent, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
        <Ionicons name="newspaper-outline" size={20} color={INK} />
        <View style={{ flex: 1 }}>
          <Text variant="label" tone="ink">
            The Journal
          </Text>
          <Text variant="caption" tone="ink">
            {ARTICLES.length} illustrated long reads
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={18} color={INK} />
      </Pressable>
      <View style={{ gap: Space.md }}>
        <SearchBox value={q} onChange={setQ} placeholder="Search lessons, e.g. “knot” or “breathing”" />
        <Chips
          value={topic}
          onChange={setTopic}
          options={[
            { value: 'all', label: 'All' },
            { value: 'saved', label: `★ Saved` },
            ...CATEGORY_IDS.map((id) => ({ value: id, label: Categories[id].label })),
          ]}
        />
        {genres.length > 1 && (
          <Chips
            value={genre}
            onChange={setGenre}
            options={[{ value: 'all', label: `All ${Categories[topic as CategoryId].label}` }, ...genres.map((g) => ({ value: g, label: g }))]}
          />
        )}
        <Text variant="mono" tone="textMuted">
          {list.length} {list.length === 1 ? 'lesson' : 'lessons'}
        </Text>
        {list.length === 0 && (
          <KipSays mood="think">
            {topic === 'saved' ? 'No saved lessons yet. Tap the bookmark next to a lesson to keep it here.' : `Nothing matches “${q}”.`}
          </KipSays>
        )}
        {list.map((l, i) => {
          const cat = Categories[l.category];
          const day = app.bookmarks[l.id]?.day ?? lastDayFor(l, today);
          return (
            <Animated.View key={l.id} entering={FadeInDown.delay(Math.min(i, 10) * 25).duration(250)} layout={LinearTransition}>
              <Pressable
                onPress={() => router.push({ pathname: '/lesson/[day]', params: { day, id: l.id } })}
                accessibilityRole="link"
                accessibilityLabel={l.title}
                style={({ pressed }) => [styles.item, { borderColor: pressed ? c.line : c.border, backgroundColor: c.surface }]}>
                <View style={[styles.icon, { backgroundColor: cat.tint, borderColor: c.line }]}>
                  <Ionicons name={cat.icon} size={16} color={INK} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="label">{l.title}</Text>
                  <Text variant="caption" tone="textSecondary" numberOfLines={2}>
                    {l.hook}
                  </Text>
                  <Text variant="mono" tone="textMuted">
                    {cat.label} · {l.genre} · {l.minutes} min{learnedIds.has(l.id) ? ' · learned' : ''}
                  </Text>
                </View>
                {app.bookmarks[l.id] && <Ionicons name="bookmark" size={16} color={c.text} />}
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  journal: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.md, marginBottom: Space.lg },
  item: { flexDirection: 'row', gap: Space.md, alignItems: 'center', borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  icon: { width: 34, height: 34, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
});
