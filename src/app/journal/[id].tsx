import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ExampleCard, EXAMPLES } from '@/components/examples';
import { KipSays } from '@/components/mascot';
import { Avatar } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Categories, Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { ARTICLE_BY_ID } from '@/data/articles';
import { useColors } from '@/hooks/use-colors';
import { useToday } from '@/hooks/use-today';
import { lastDayFor, lessonById } from '@/lib/daily';

/** One Journal article: headings, pictures, tips and pull quotes, then the lessons it belongs to. */
export default function ArticleScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const c = useColors();
  const today = useToday();
  const a = ARTICLE_BY_ID[id];
  if (!a) {
    return (
      <Screen safeTop={false}>
        <KipSays mood="sad">This article isn’t here anymore.</KipSays>
      </Screen>
    );
  }
  const cat = Categories[a.category];
  return (
    <Screen safeTop={false}>
      <Stack.Screen options={{ title: 'JOURNAL' }} />
      <Animated.View entering={FadeInDown.duration(350)} style={{ gap: Space.md }}>
        <View style={[styles.tag, { backgroundColor: cat.tint }]}>
          <Ionicons name={cat.icon} size={12} color={INK} />
          <Text variant="mono" tone="ink">
            {cat.label} · {a.minutes} min read
          </Text>
        </View>
        <Text variant="display" style={{ fontSize: 40, lineHeight: 40 }}>
          {a.title}
        </Text>
        <Text variant="heading" tone="textSecondary" style={{ fontSize: 19, lineHeight: 27 }}>
          {a.dek}
        </Text>
        <View style={styles.byline}>
          <Avatar name="Kip" size={28} />
          <Text variant="mono" tone="textSecondary">
            The Daily Spark Journal
          </Text>
        </View>
        <View style={[styles.rule, { backgroundColor: c.line }]} />
      </Animated.View>

      <View style={{ gap: Space.lg, marginTop: Space.lg }}>
        {a.blocks.map((b, i) => {
          switch (b.type) {
            case 'p':
              return (
                <Text key={i} variant="body" style={[styles.p, i === 0 && styles.lead]}>
                  {b.text}
                </Text>
              );
            case 'h':
              return (
                <Text key={i} variant="title" style={{ fontSize: 26, lineHeight: 28, marginTop: Space.md }}>
                  {b.text}
                </Text>
              );
            case 'img': {
              const ex = EXAMPLES[b.lessonId]?.[b.index];
              const tint = Categories[lessonById(b.lessonId)?.category ?? a.category].tint;
              return ex ? <ExampleCard key={i} ex={ex} color={tint} /> : null;
            }
            case 'quote':
              return (
                <View key={i} style={[styles.quote, { borderLeftColor: cat.tint }]}>
                  <Text style={[styles.quoteText, { color: c.text }]}>“{b.text}”</Text>
                </View>
              );
            case 'tip':
              return (
                <View key={i} style={[styles.tip, { backgroundColor: c.accent, borderColor: c.line }]}>
                  <View style={styles.tipHead}>
                    <Ionicons name="bulb" size={15} color={INK} />
                    <Text variant="overline" tone="ink">
                      Try this
                    </Text>
                  </View>
                  <Text variant="bodyMedium" tone="ink">
                    {b.text}
                  </Text>
                </View>
              );
          }
        })}
      </View>

      <View style={[styles.rule, { backgroundColor: c.line, marginTop: Space.xxl }]} />
      <Text variant="overline" tone="textSecondary" style={{ marginTop: Space.lg, marginBottom: Space.sm }}>
        Lessons in this article
      </Text>
      <View style={{ gap: Space.sm }}>
        {a.lessonIds.map((lid) => {
          const l = lessonById(lid);
          if (!l) return null;
          const lc = Categories[l.category];
          return (
            <Pressable
              key={lid}
              onPress={() => router.push({ pathname: '/lesson/[day]', params: { day: lastDayFor(l, today), id: l.id } })}
              accessibilityRole="link"
              accessibilityLabel={`Lesson: ${l.title}`}
              style={({ pressed }) => [styles.lesson, { borderColor: c.line, backgroundColor: c.surface, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
              <View style={[styles.icon, { backgroundColor: lc.tint, borderColor: c.line }]}>
                <Ionicons name={lc.icon} size={16} color={INK} />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="label">{l.title}</Text>
                <Text variant="caption" tone="textSecondary" numberOfLines={1}>
                  {l.hook}
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={18} color={c.text} />
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tag: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.sm },
  byline: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  rule: { height: Stroke.bold },
  p: { fontSize: 17, lineHeight: 28 },
  lead: { fontSize: 19, lineHeight: 30, fontFamily: Fonts.medium },
  quote: { borderLeftWidth: 6, paddingLeft: Space.lg, paddingVertical: Space.sm },
  quoteText: { fontFamily: Fonts.display, fontSize: 28, lineHeight: 30, textTransform: 'uppercase' },
  tip: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
  tipHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lesson: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  icon: { width: 32, height: 32, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
});
