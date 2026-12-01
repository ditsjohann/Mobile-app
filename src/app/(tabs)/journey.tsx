import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Card } from '@/components/card';
import { Avatar } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Stat } from '@/components/stat';
import { Text } from '@/components/text';
import { Categories, Fonts, Radius, Space, type CategoryId } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useToday } from '@/hooks/use-today';
import { addDays, dateFromKey, dayIndex, formatDay, lessonForDay } from '@/lib/daily';

const WEEKS = 5;

export default function JourneyScreen() {
  const c = useColors();
  const app = useApp();
  const today = useToday();
  const [editing, setEditing] = useState(false);
  const total = Object.keys(app.learned).length;

  // Calendar grid: Monday-first weeks, the last row containing today.
  const grid = useMemo(() => {
    const weekday = (dateFromKey(today).getUTCDay() + 6) % 7; // Mon=0
    const start = addDays(today, -weekday - (WEEKS - 1) * 7);
    const days = Array.from({ length: WEEKS * 7 }, (_, i) => addDays(start, i));
    return Array.from({ length: WEEKS }, (_, r) => days.slice(r * 7, r * 7 + 7));
  }, [today]);

  const past = useMemo(
    () => Array.from({ length: 14 }, (_, i) => addDays(today, -(i + 1))).filter((d) => dayIndex(d) >= 0),
    [today],
  );

  const byCategory = useMemo(() => {
    const counts = {} as Record<CategoryId, number>;
    for (const d of Object.keys(app.learned)) {
      const cat = lessonForDay(d).category;
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    return counts;
  }, [app.learned]);

  return (
    <Screen>
      <Text variant="title" style={{ marginBottom: Space.lg }}>
        Your journey
      </Text>

      <Card style={styles.profile}>
        <Avatar name={app.name} size={56} />
        <View style={{ flex: 1 }}>
          {editing ? (
            <TextInput
              autoFocus
              value={app.name}
              onChangeText={app.setName}
              onBlur={() => setEditing(false)}
              onSubmitEditing={() => setEditing(false)}
              maxLength={40}
              style={[styles.nameInput, { color: c.text, borderColor: c.accent }]}
            />
          ) : (
            <Pressable onPress={() => setEditing(true)} style={styles.nameRow} accessibilityLabel="Edit display name">
              <Text variant="heading" numberOfLines={1} style={{ flexShrink: 1 }}>
                {app.name}
              </Text>
              <Ionicons name="pencil" size={14} color={c.textMuted} />
            </Pressable>
          )}
          <Text variant="caption" tone="textSecondary">
            {app.mode === 'live' ? 'Connected · learning with the world' : 'Demo mode · saved on this device'}
          </Text>
        </View>
      </Card>

      <View style={styles.stats}>
        <Stat icon="flame" value={String(app.streak)} label="day streak" />
        <Stat icon="ribbon" value={String(app.bestStreak)} label="best streak" color={c.star} />
        <Stat icon="checkmark-done" value={String(total)} label="learned" color={c.success} />
      </View>

      <Section title="Last 5 weeks" />
      <Card style={{ gap: 6 }}>
        <View style={styles.gridRow}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <Text key={i} variant="caption" tone="textMuted" style={styles.weekday}>
              {d}
            </Text>
          ))}
        </View>
        {grid.map((row, r) => (
          <View key={r} style={styles.gridRow}>
            {row.map((d) => {
              const future = d > today;
              const isToday = d === today;
              const done = Boolean(app.learned[d]);
              const tint = Categories[lessonForDay(d).category].tint;
              return (
                <View
                  key={d}
                  style={[
                    styles.cell,
                    {
                      backgroundColor: done ? tint : future || dayIndex(d) < 0 ? 'transparent' : c.surfaceAlt,
                      borderColor: isToday ? c.accent : future ? c.border : 'transparent',
                      opacity: future ? 0.35 : 1,
                    },
                  ]}>
                  {done && <Ionicons name="checkmark" size={12} color="#fff" />}
                </View>
              );
            })}
          </View>
        ))}
      </Card>

      {Object.keys(byCategory).length > 0 && (
        <>
          <Section title="What you’ve explored" />
          <View style={styles.chips}>
            {(Object.keys(byCategory) as CategoryId[]).map((id) => (
              <View key={id} style={[styles.chip, { backgroundColor: c.surface, borderColor: c.border }]}>
                <Ionicons name={Categories[id].icon} size={14} color={Categories[id].tint} />
                <Text variant="caption">
                  {Categories[id].label} · {byCategory[id]}
                </Text>
              </View>
            ))}
          </View>
        </>
      )}

      <Section title="Past Sparks" />
      <Card style={{ paddingVertical: Space.xs }}>
        {past.length === 0 && (
          <Text variant="caption" tone="textSecondary" style={{ paddingVertical: Space.md }}>
            Your archive will grow here day by day.
          </Text>
        )}
        {past.map((d, i) => {
          const l = lessonForDay(d);
          const cat = Categories[l.category];
          return (
            <Pressable
              key={d}
              onPress={() => router.push({ pathname: '/lesson/[day]', params: { day: d } })}
              style={({ pressed }) => [
                styles.pastRow,
                { borderBottomColor: c.border, borderBottomWidth: i === past.length - 1 ? 0 : StyleSheet.hairlineWidth, opacity: pressed ? 0.6 : 1 },
              ]}>
              <View style={[styles.pastIcon, { backgroundColor: cat.tint }]}>
                <Ionicons name={cat.icon} size={16} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="label" numberOfLines={1}>
                  {l.title}
                </Text>
                <Text variant="caption" tone="textMuted">
                  {formatDay(d, { weekday: 'short', month: 'short' })}
                </Text>
              </View>
              {app.learned[d] ? (
                <Ionicons name="checkmark-circle" size={20} color={c.success} />
              ) : (
                <Ionicons name="chevron-forward" size={18} color={c.textMuted} />
              )}
            </Pressable>
          );
        })}
      </Card>
    </Screen>
  );
}

function Section({ title }: { title: string }) {
  return (
    <Text variant="overline" tone="textSecondary" style={{ marginTop: Space.xxl, marginBottom: Space.md }}>
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: Space.lg },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nameInput: { fontFamily: Fonts.semibold, fontSize: 17, borderBottomWidth: 2, paddingVertical: 2 },
  stats: { flexDirection: 'row', gap: Space.sm, marginTop: Space.md },
  gridRow: { flexDirection: 'row', gap: 6 },
  weekday: { flex: 1, textAlign: 'center' },
  cell: { flex: 1, height: 34, borderRadius: 8, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  pastRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md, paddingVertical: Space.md },
  pastIcon: { width: 34, height: 34, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
});
