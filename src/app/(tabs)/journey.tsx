import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeInRight, ZoomIn } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Flame } from '@/components/flame';
import { KipSays } from '@/components/mascot';
import { Avatar } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Categories, Fonts, INK, Radius, Space, Stroke, type CategoryId } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useToday } from '@/hooks/use-today';
import { Segmented } from '@/components/segmented';
import { addDays, dateFromKey, dayIndex, formatDay, lessonById, sparkFor } from '@/lib/daily';
import { releaseTimeLocal, setDailyReminder } from '@/lib/reminders';

const WEEKS = 5;
const MILESTONES = [3, 7, 14, 30, 60, 100, 365];

export default function JourneyScreen() {
  const c = useColors();
  const app = useApp();
  const today = useToday();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(app.name);
  const [reminderMsg, setReminderMsg] = useState<string | null>(null);
  const commitName = () => {
    if (draft.trim()) app.setName(draft.trim());
    else setDraft(app.name);
    setEditing(false);
  };
  const total = Object.keys(app.learned).length;
  const goal = MILESTONES.find((m) => m > app.streak) ?? app.streak + 1;
  const lessonOn = (d: string) => lessonById(app.history[d]) ?? sparkFor(d, app.prefs).lesson;

  const grid = useMemo(() => {
    const weekday = (dateFromKey(today).getUTCDay() + 6) % 7; // Mon=0
    const start = addDays(today, -weekday - (WEEKS - 1) * 7);
    const days = Array.from({ length: WEEKS * 7 }, (_, i) => addDays(start, i));
    return Array.from({ length: WEEKS }, (_, r) => days.slice(r * 7, r * 7 + 7));
  }, [today]);

  const past = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(today, -(i + 1))).filter((d) => dayIndex(d) >= 0), [today]);

  const byCategory = useMemo(() => {
    const counts = {} as Record<CategoryId, number>;
    for (const d of Object.keys(app.learned)) {
      const l = lessonById(app.history[d]);
      if (l) counts[l.category] = (counts[l.category] ?? 0) + 1;
    }
    return counts;
  }, [app.learned, app.history]);

  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(400)}>
        <Text variant="display" style={{ fontSize: 40, lineHeight: 40, marginBottom: Space.xl }}>
          Your journey
        </Text>
      </Animated.View>

      <Card variant="ink" offset={5} style={styles.profile}>
        <Avatar name={app.name} size={52} />
        <View style={{ flex: 1 }}>
          {editing ? (
            <View>
              <TextInput
                autoFocus
                value={draft}
                onChangeText={setDraft}
                onBlur={commitName}
                onSubmitEditing={commitName}
                maxLength={40}
                accessibilityLabel="Display name"
                style={[styles.nameInput, { color: c.text, borderColor: c.line }]}
              />
              <Text variant="mono" tone={draft.length >= 40 ? 'danger' : 'textMuted'}>
                {draft.length}/40 · also renames your posts
              </Text>
            </View>
          ) : (
            <Pressable
              onPress={() => {
                setDraft(app.name);
                setEditing(true);
              }}
              style={styles.nameRow}
              accessibilityRole="button"
              accessibilityLabel="Edit display name">
              <Text variant="title" numberOfLines={1} style={{ fontSize: 26, lineHeight: 28, flexShrink: 1 }}>
                {app.name}
              </Text>
              <Ionicons name="pencil" size={14} color={c.textMuted} />
            </Pressable>
          )}
          <Text variant="mono" tone="textSecondary">
            {app.mode === 'live' ? 'Learning with the world' : 'Demo · saved on this device'}
          </Text>
        </View>
      </Card>

      {/* Streak */}
      <Animated.View entering={ZoomIn.delay(120).springify().damping(15)} style={[styles.streakCard, { borderColor: c.line, backgroundColor: c.accent }]}>
        <View style={styles.streakTop}>
          <View>
            <Text variant="overline" tone="ink">
              Current streak
            </Text>
            <View style={styles.streakNum}>
              <Text style={styles.bigNum}>{app.streak}</Text>
              <Flame size={34} color={INK} lit={app.streak > 0} />
            </View>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 2 }}>
            <Text variant="overline" tone="ink">
              Best {app.bestStreak}
            </Text>
            <Text variant="overline" tone="ink">
              Learned {total}
            </Text>
            <Text variant="overline" tone="ink">
              Topics {Object.keys(byCategory).length}/9
            </Text>
            <Text variant="overline" tone="ink" accessibilityLabel={`${app.freezes} streak freezes`}>
              ❄ Freezes {app.freezes}/2
            </Text>
          </View>
        </View>
        <View style={styles.milestone}>
          {Array.from({ length: goal }, (_, i) => (
            <View key={i} style={[styles.mCell, { borderColor: INK, backgroundColor: i < app.streak ? INK : 'transparent' }]} />
          ))}
        </View>
        <Text variant="mono" tone="ink">
          {goal - app.streak} {goal - app.streak === 1 ? 'day' : 'days'} to your {goal}-day milestone · every 7 days earns a freeze that covers one missed day
        </Text>
      </Animated.View>

      <View style={{ marginTop: Space.xl }}>
        <KipSays mood={app.streak > 0 ? 'happy' : 'sleep'}>
          {app.streak > 0 ? `${app.streak} ${app.streak === 1 ? 'day' : 'days'} in a row. I’m glowing!` : 'Wake me up with today’s Spark!'}
        </KipSays>
      </View>

      {/* Mix */}
      <Section title="Your mix" />
      <Card style={{ gap: Space.md }}>
        {app.prefs.mode === 'world' || app.prefs.topics.length === 0 ? (
          <View style={styles.mixRow}>
            <Ionicons name="dice" size={22} color={c.text} />
            <View style={{ flex: 1 }}>
              <Text variant="label">Surprise me</Text>
              <Text variant="caption" tone="textSecondary">
                A random topic every day, the same for everyone.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.chips}>
            {app.prefs.topics.map((id) => (
              <View key={id} style={[styles.chip, { borderColor: c.line, backgroundColor: Categories[id].tint }]}>
                <Ionicons name={Categories[id].icon} size={13} color={INK} />
                <Text variant="mono" tone="ink">
                  {Categories[id].label}
                </Text>
              </View>
            ))}
          </View>
        )}
        <Button label="Change mix" icon="options" compact variant="secondary" style={{ alignSelf: 'flex-start' }} onPress={() => router.push('/mix')} />
      </Card>

      <Pressable
        onPress={() => router.push('/mine')}
        accessibilityRole="link"
        accessibilityLabel="Your posts"
        style={({ pressed }) => [styles.mineLink, { borderColor: c.line, backgroundColor: c.surface, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
        <Ionicons name="document-text-outline" size={20} color={c.text} />
        <View style={{ flex: 1 }}>
          <Text variant="label">Your posts</Text>
          <Text variant="caption" tone="textSecondary">
            Your reviews, threads and replies, all in one place
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={18} color={c.text} />
      </Pressable>

      {/* Settings */}
      <Section title="Settings" />
      <Card style={{ gap: Space.lg }}>
        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text variant="label">Sounds</Text>
            <Text variant="caption" tone="textSecondary">
              Clicks, chimes and the page tearing
            </Text>
          </View>
          <Switch
            value={app.settings.sound}
            onValueChange={(v) => app.setSettings({ sound: v })}
            accessibilityLabel="Sounds"
            trackColor={{ true: c.accent, false: c.surfaceAlt }}
            thumbColor={c.line}
          />
        </View>
        <View style={{ gap: Space.sm }}>
          <Text variant="label">Text size</Text>
          <Segmented
            value={String(app.settings.textScale)}
            onChange={(v) => app.setSettings({ textScale: Number(v) })}
            options={[
              { value: '1', label: 'Normal' },
              { value: '1.15', label: 'Large' },
              { value: '1.3', label: 'Largest' },
            ]}
          />
        </View>
        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text variant="label">Daily reminder</Text>
            <Text variant="caption" tone="textSecondary">
              {reminderMsg ?? `When the new page drops: ${releaseTimeLocal()} your time`}
            </Text>
          </View>
          <Switch
            value={app.settings.reminder}
            accessibilityLabel="Daily reminder"
            trackColor={{ true: c.accent, false: c.surfaceAlt }}
            thumbColor={c.line}
            onValueChange={async (v) => {
              const r = await setDailyReminder(v);
              if (r === 'scheduled' || r === 'off') {
                app.setSettings({ reminder: v });
                setReminderMsg(r === 'scheduled' ? `On: every day at ${releaseTimeLocal()}` : null);
              } else if (r === 'denied') setReminderMsg('Notifications are blocked. Allow them in your phone settings.');
              else setReminderMsg(Platform.OS === 'web' ? 'Reminders work in the phone app.' : 'Reminders aren’t available here.');
            }}
          />
        </View>
      </Card>

      {/* Calendar */}
      <Section title="Last 5 weeks" />
      <Card style={{ gap: 6 }}>
        <View style={styles.gridRow}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <Text key={i} variant="mono" tone="textMuted" style={styles.weekday}>
              {d}
            </Text>
          ))}
        </View>
        {grid.map((row, r) => (
          <View key={r} style={styles.gridRow}>
            {row.map((d, i) => {
              const future = d > today;
              const isToday = d === today;
              const learnedL = app.learned[d] ? lessonById(app.history[d]) : undefined;
              const frozen = Boolean(app.frozen[d]);
              return (
                <Animated.View
                  key={d}
                  entering={ZoomIn.delay(150 + (r * 7 + i) * 12).springify().damping(15)}
                  style={[
                    styles.cell,
                    {
                      backgroundColor: learnedL ? Categories[learnedL.category].tint : future || dayIndex(d) < 0 ? 'transparent' : c.surfaceAlt,
                      borderColor: isToday || learnedL ? c.line : future ? c.border : 'transparent',
                      borderWidth: isToday ? Stroke.bold : Stroke.line,
                      opacity: future ? 0.4 : 1,
                    },
                  ]}>
                  <Text
                    accessibilityLabel={frozen ? `${dateFromKey(d).getUTCDate()}, covered by a streak freeze` : undefined}
                    style={[styles.cellNum, { color: learnedL ? INK : frozen ? c.text : c.textMuted }]}>
                    {frozen ? '❄' : dateFromKey(d).getUTCDate()}
                  </Text>
                </Animated.View>
              );
            })}
          </View>
        ))}
      </Card>

      {Object.keys(byCategory).length > 0 && (
        <>
          <Section title="What you’ve explored" />
          <View style={styles.chips}>
            {(Object.keys(byCategory) as CategoryId[]).map((id, i) => (
              <Animated.View key={id} entering={FadeInRight.delay(i * 60).springify()} style={[styles.chip, { borderColor: c.line, backgroundColor: c.surface }]}>
                <View style={[styles.dot, { backgroundColor: Categories[id].tint, borderColor: c.line }]} />
                <Text variant="mono">
                  {Categories[id].label} × {byCategory[id]}
                </Text>
              </Animated.View>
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
          const l = lessonOn(d);
          const cat = Categories[l.category];
          return (
            <Animated.View key={d} entering={FadeInDown.delay(250 + i * 35).duration(350)}>
              <Pressable
                onPress={() => router.push({ pathname: '/lesson/[day]', params: { day: d, id: l.id } })}
                style={({ pressed }) => [
                  styles.pastRow,
                  { borderBottomColor: c.border, borderBottomWidth: i === past.length - 1 ? 0 : Stroke.hair, opacity: pressed ? 0.6 : 1 },
                ]}>
                <View style={[styles.pastIcon, { backgroundColor: cat.tint, borderColor: c.line }]}>
                  <Ionicons name={cat.icon} size={15} color={INK} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="label" numberOfLines={1}>
                    {l.title}
                  </Text>
                  <Text variant="mono" tone="textMuted">
                    {formatDay(d, { weekday: 'short', month: 'short' })}
                  </Text>
                </View>
                {app.learned[d] ? (
                  <View style={[styles.miniStamp, { borderColor: c.success }]}>
                    <Text variant="mono" tone="success">
                      Learned
                    </Text>
                  </View>
                ) : (
                  <Ionicons name="arrow-forward" size={16} color={c.textMuted} />
                )}
              </Pressable>
            </Animated.View>
          );
        })}
      </Card>
    </Screen>
  );
}

function Section({ title }: { title: string }) {
  const c = useColors();
  return (
    <View style={styles.section}>
      <Text variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
        {title}
      </Text>
      <View style={[styles.rule, { backgroundColor: c.line }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: Space.lg },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nameInput: { fontFamily: Fonts.display, fontSize: 24, borderBottomWidth: 2, paddingVertical: 2, textTransform: 'uppercase' },
  streakCard: { marginTop: Space.xl, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, gap: Space.md },
  streakTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  streakNum: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bigNum: { fontFamily: Fonts.display, fontSize: 84, lineHeight: 80, color: INK },
  milestone: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  mCell: { width: 22, height: 22, borderWidth: Stroke.line, borderRadius: 1 },
  section: { flexDirection: 'row', alignItems: 'center', gap: Space.md, marginTop: Space.xxl, marginBottom: Space.md },
  rule: { flex: 1, height: Stroke.bold },
  mixRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  mineLink: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, marginTop: Space.xxl },
  gridRow: { flexDirection: 'row', gap: 5 },
  weekday: { flex: 1, textAlign: 'center' },
  cell: { flex: 1, height: 36, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  cellNum: { fontFamily: Fonts.mono, fontSize: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radius.sm, borderWidth: Stroke.line },
  dot: { width: 10, height: 10, borderWidth: 1, borderRadius: 1 },
  pastRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md, paddingVertical: Space.md },
  pastIcon: { width: 32, height: 32, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  miniStamp: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 6, paddingVertical: 2, transform: [{ rotate: '-3deg' }] },
});
