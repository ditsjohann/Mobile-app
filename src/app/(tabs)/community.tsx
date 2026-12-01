import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Composer } from '@/components/composer';
import { DotGrid } from '@/components/fx/dot-grid';
import { KipSays } from '@/components/mascot';
import { AvatarStack, PostItem } from '@/components/post-item';
import { Segmented } from '@/components/segmented';
import { Text } from '@/components/text';
import { Categories, INK, MaxWidth, Radius, Space, Stroke } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useSpark } from '@/hooks/use-spark';
import type { PostKind } from '@/lib/backend';

export default function CommunityScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ tab?: string }>();
  const app = useApp();
  const { day, lesson, key } = useSpark();
  const cat = Categories[lesson.category];
  const { posts, stats, loading, error, post, toggleLike } = useCommunity(key);
  const [tab, setTab] = useState<PostKind>(params.tab === 'review' ? 'review' : 'discussion');
  const [lastParam, setLastParam] = useState(params.tab);
  if (params.tab !== lastParam) {
    setLastParam(params.tab);
    if (params.tab === 'review' || params.tab === 'discussion') setTab(params.tab);
  }

  const visible = useMemo(() => posts.filter((p) => p.kind === tab), [posts, tab]);
  const people = useMemo(() => [...new Set(posts.map((p) => p.authorName))], [posts]);

  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: c.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <DotGrid />
      <View style={[styles.column, styles.flex, { paddingTop: insets.top + Space.lg }]}>
        <View style={styles.pad}>
          <View style={styles.titleRow}>
            <Text variant="display" style={{ fontSize: 40, lineHeight: 40 }}>
              Community
            </Text>
            <Text variant="mono" tone={app.mode === 'live' ? 'success' : 'textMuted'}>
              {app.mode === 'live' ? '● Live' : '○ Demo'}
            </Text>
          </View>

          <View style={[styles.room, { borderColor: c.line, backgroundColor: cat.tint }]}>
            <View style={styles.roomIcon}>
              <Ionicons name={cat.icon} size={18} color={INK} />
            </View>
            <View style={styles.flex}>
              <Text variant="overline" tone="ink" style={{ opacity: 0.7 }}>
                Room · {cat.label}
              </Text>
              <Text variant="title" tone="ink" numberOfLines={2} style={{ fontSize: 22, lineHeight: 24 }}>
                {lesson.title}
              </Text>
            </View>
            {stats.ratingAvg != null && (
              <View style={{ alignItems: 'flex-end' }}>
                <Text variant="title" tone="ink" style={{ fontSize: 22, lineHeight: 24 }}>
                  {stats.ratingAvg.toFixed(1)}
                </Text>
                <Text variant="mono" tone="ink">
                  {stats.ratingCount} reviews
                </Text>
              </View>
            )}
          </View>

          {people.length > 0 && (
            <Animated.View entering={FadeInDown.duration(400)} style={styles.presence}>
              <AvatarStack names={people} size={24} />
              <Text variant="caption" tone="textSecondary" style={styles.flex}>
                {people.length} {people.length === 1 ? 'person is' : 'people are'} in this room today
              </Text>
            </Animated.View>
          )}

          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: 'discussion', label: 'Discussion' },
              { value: 'review', label: 'Reviews' },
            ]}
          />
          {app.mode === 'demo' && (
            <Text variant="mono" tone="textMuted" style={{ marginTop: Space.sm }}>
              Demo: posts stay on this device · sample posts are labelled
            </Text>
          )}
        </View>

        {loading ? (
          <ActivityIndicator style={{ marginTop: Space.xxxl }} color={c.text} />
        ) : (
          <FlatList
            data={visible}
            keyExtractor={(p) => p.id}
            contentContainerStyle={[styles.pad, { paddingBottom: Space.xl }]}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 50).springify().damping(16)} layout={LinearTransition.springify()}>
                <PostItem post={item} isMine={item.authorId === app.userId} myName={app.name} onLike={() => toggleLike(item)} />
              </Animated.View>
            )}
            ListHeaderComponent={
              error ? (
                <Text variant="caption" style={{ color: c.danger, marginTop: Space.md }}>
                  {error}
                </Text>
              ) : undefined
            }
            ListEmptyComponent={
              <View style={{ paddingVertical: Space.xxl }}>
                <KipSays mood="think">
                  {tab === 'review' ? 'No reviews yet. Finish the lesson and rate it!' : 'Quiet in here. Be the first person on Earth to say something.'}
                </KipSays>
              </View>
            }
          />
        )}
      </View>

      <View style={[styles.column, { flexShrink: 0 }]}>
        <Composer
          key={`${tab}-${app.ratings[day] ?? 0}`}
          withRating={tab === 'review'}
          initialRating={app.ratings[day] ?? 0}
          placeholder={tab === 'review' ? 'How was today’s Spark?' : 'Share a tip, a question, a result…'}
          onSubmit={async (body, rating) => {
            if (rating) app.rememberRating(day, rating);
            await post({ day, lessonId: lesson.id, kind: tab, body, rating, authorName: app.name });
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  column: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', flexShrink: 1 },
  pad: { paddingHorizontal: Space.xl },
  titleRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: Space.lg },
  room: { flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md, borderRadius: Radius.md, borderWidth: Stroke.bold, marginBottom: Space.md },
  roomIcon: { width: 36, height: 36, borderWidth: Stroke.line, borderColor: INK, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  presence: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, marginBottom: Space.md },
});

