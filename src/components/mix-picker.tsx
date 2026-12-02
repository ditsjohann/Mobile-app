import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Categories, CATEGORY_IDS, Fonts, INK, Radius, Space, Stroke, type CategoryId, type IconName } from '@/constants/theme';
import { GENRES } from '@/data/lessons';
import { useColors } from '@/hooks/use-colors';
import type { Prefs } from '@/lib/daily';
import { Button } from './button';
import { Text } from './text';

export function MixPicker({ initial, cta, onSave }: { initial: Prefs; cta: string; onSave: (p: Prefs) => void }) {
  const c = useColors();
  const [mode, setMode] = useState<Prefs['mode']>(initial.mode);
  const [topics, setTopics] = useState<CategoryId[]>(initial.topics);
  const tick = () => Platform.OS !== 'web' && Haptics.selectionAsync().catch(() => {});

  const toggle = (id: CategoryId) => {
    tick();
    setTopics((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));
  };
  const canSave = mode === 'world' || topics.length > 0;

  return (
    <View style={{ gap: Space.md }}>
      <ModeCard
        active={mode === 'world'}
        icon="dice"
        title="Surprise me"
        body="One random topic a day, the same for the whole world. Totally unpredictable."
        onPress={() => {
          tick();
          setMode('world');
        }}
      />
      <ModeCard
        active={mode === 'mix'}
        icon="options"
        title="My mix"
        body="Pick the topics you care about. You share each day’s lesson with everyone learning that topic."
        onPress={() => {
          tick();
          setMode('mix');
        }}
      />

      {mode === 'mix' && (
        <Animated.View entering={FadeInDown.springify().damping(16)} style={{ gap: Space.sm, marginTop: Space.sm }}>
          <View style={styles.gridHead}>
            <Text variant="overline" tone="textSecondary">
              Topics
            </Text>
            <Text variant="mono" tone="textMuted">
              {topics.length} picked
            </Text>
          </View>
          <View style={styles.grid}>
            {CATEGORY_IDS.map((id, i) => {
              const cat = Categories[id];
              const on = topics.includes(id);
              return (
                <Animated.View key={id} entering={FadeIn.delay(i * 30)} style={styles.cell}>
                  <Pressable
                    onPress={() => toggle(id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    accessibilityLabel={cat.label}
                    style={({ pressed }) => [
                      styles.tile,
                      { borderColor: on ? c.line : c.border, backgroundColor: on ? cat.tint : c.surface, transform: [{ scale: pressed ? 0.96 : 1 }] },
                    ]}>
                    <View style={styles.tileTop}>
                      <Ionicons name={cat.icon} size={20} color={on ? INK : c.text} />
                      <View style={[styles.box, { borderColor: on ? INK : c.border, backgroundColor: on ? INK : 'transparent' }]}>
                        {on && <Ionicons name="checkmark" size={11} color={cat.tint} />}
                      </View>
                    </View>
                    <Text style={[styles.tileLabel, { color: on ? INK : c.text }]}>{cat.label}</Text>
                    <Text style={[styles.tileBlurb, { color: on ? INK : c.textSecondary }]} numberOfLines={2}>
                      {cat.blurb}
                    </Text>
                    <Text style={[styles.tileGenres, { color: on ? INK : c.textMuted }]} numberOfLines={2}>
                      {(GENRES[id] ?? []).join(' · ')}
                    </Text>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
          <Text variant="caption" tone="textSecondary">
            Tip: if the world’s Spark is in your mix, you’ll get it, so you learn alongside everyone.
          </Text>
        </Animated.View>
      )}

      <Button label={canSave ? cta : 'Pick at least one topic'} disabled={!canSave} icon="arrow-forward" style={{ marginTop: Space.md }} onPress={() => onSave({ mode, topics })} />
    </View>
  );
}

function ModeCard({ active, icon, title, body, onPress }: { active: boolean; icon: IconName; title: string; body: string; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityLabel={title}
      accessibilityState={{ selected: active, checked: active }}
      style={({ pressed }) => [
        styles.mode,
        { borderColor: active ? c.line : c.border, backgroundColor: active ? c.surface : 'transparent', transform: [{ translateX: pressed ? 2 : 0 }] },
        active && { borderWidth: Stroke.bold },
      ]}>
      <View style={[styles.modeIcon, { borderColor: c.line, backgroundColor: active ? c.accent : c.surface }]}>
        <Ionicons name={icon} size={20} color={active ? INK : c.text} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="title" style={{ fontSize: 24, lineHeight: 26 }}>
          {title}
        </Text>
        <Text variant="caption" tone="textSecondary">
          {body}
        </Text>
      </View>
      <View style={[styles.radio, { borderColor: c.line }]}>{active && <View style={[styles.radioDot, { backgroundColor: c.text }]} />}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  mode: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  modeIcon: { width: 42, height: 42, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  radio: { width: 20, height: 20, borderWidth: Stroke.bold, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10 },
  gridHead: { flexDirection: 'row', justifyContent: 'space-between' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  cell: { width: '33.333%', padding: 4 },
  tile: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.sm + 2, minHeight: 108, gap: 4 },
  tileTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  box: { width: 16, height: 16, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  tileLabel: { fontFamily: Fonts.display, fontSize: 20, lineHeight: 21, textTransform: 'uppercase' },
  tileBlurb: { fontFamily: Fonts.medium, fontSize: 11, lineHeight: 14 },
  tileGenres: { fontFamily: Fonts.monoBold, fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginTop: 4 },
});
