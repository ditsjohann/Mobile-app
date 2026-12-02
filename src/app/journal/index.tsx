import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ExampleCard, EXAMPLES } from '@/components/examples';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Categories, INK, Radius, Space, Stroke } from '@/constants/theme';
import { ARTICLES } from '@/data/articles';
import { useColors } from '@/hooks/use-colors';

/** The Journal: illustrated long reads that go deeper than a daily lesson. */
export default function JournalScreen() {
  const c = useColors();
  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38, marginBottom: Space.sm }}>
        Journal
      </Text>
      <Text variant="body" tone="textSecondary" style={{ marginBottom: Space.lg }}>
        Illustrated long reads that go deeper than a daily lesson. New topics are added over time.
      </Text>
      <View style={{ gap: Space.lg }}>
        {ARTICLES.map((a, i) => {
          const cat = Categories[a.category];
          const cover = EXAMPLES[a.cover.lessonId]?.[a.cover.index];
          return (
            <Animated.View key={a.id} entering={FadeInDown.delay(i * 60).duration(350)}>
              <Pressable
                onPress={() => router.push({ pathname: '/journal/[id]', params: { id: a.id } })}
                accessibilityRole="link"
                accessibilityLabel={`${a.title}. ${a.dek}. ${a.minutes} minute read`}
                style={({ pressed }) => [styles.card, { borderColor: c.line, backgroundColor: c.surface, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
                {cover && (
                  <View pointerEvents="none" style={{ marginHorizontal: -1, marginTop: -1 }}>
                    <ExampleCard ex={{ ...cover, caption: '' }} color={cat.tint} bare />
                  </View>
                )}
                <View style={styles.body}>
                  <View style={styles.meta}>
                    <View style={[styles.tag, { backgroundColor: cat.tint }]}>
                      <Ionicons name={cat.icon} size={11} color={INK} />
                      <Text variant="mono" tone="ink">
                        {cat.label}
                      </Text>
                    </View>
                    <Text variant="mono" tone="textMuted">
                      {a.minutes} min read
                    </Text>
                  </View>
                  <Text variant="title" style={{ fontSize: 26, lineHeight: 27 }}>
                    {a.title}
                  </Text>
                  <Text variant="body" tone="textSecondary">
                    {a.dek}
                  </Text>
                </View>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: Stroke.bold, borderRadius: Radius.md, overflow: 'hidden' },
  body: { padding: Space.lg, gap: Space.sm },
  meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 6, paddingVertical: 2, borderRadius: Radius.sm },
});
