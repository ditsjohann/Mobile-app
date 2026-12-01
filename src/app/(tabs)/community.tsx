import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Composer } from '@/components/composer';
import { LiveDot } from '@/components/live-dot';
import { Aurora } from '@/components/fx/aurora';
import { AvatarStack, PostItem } from '@/components/post-item';
import { useTabBarSpace } from '@/components/tab-bar';
import { Segmented } from '@/components/segmented';
import { Stars } from '@/components/stars';
import { Text } from '@/components/text';
import { Categories, MaxWidth, Radius, Space } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useKeyboardVisible } from '@/hooks/use-keyboard';
import { useToday } from '@/hooks/use-today';
import type { PostKind } from '@/lib/backend';
import { lessonForDay } from '@/lib/daily';

export default function CommunityScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ tab?: string }>();
  const day = useToday();
  const lesson = lessonForDay(day);
  const cat = Categories[lesson.category];
  const app = useApp();
  const { posts, stats, loading, error, post, toggleLike } = useCommunity(day);
  const [tab, setTab] = useState<PostKind>(params.tab === 'review' ? 'review' : 'discussion');

  useEffect(() => {
    if (params.tab === 'review' || params.tab === 'discussion') setTab(params.tab);
  }, [params.tab]);

  const visible = useMemo(() => posts.filter((p) => p.kind === tab), [posts, tab]);
  const people = useMemo(() => [...new Set(posts.map((p) => p.authorName))], [posts]);
  const tabSpace = useTabBarSpace();
  const keyboard = useKeyboardVisible();

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Aurora colors={[cat.gradient[0], cat.gradient[1], c.accent]} strength={0.55} />
      <View style={[styles.column, styles.flex, { paddingTop: insets.top + Space.lg }]}>
        <View style={styles.pad}>
          <View style={styles.titleRow}>
            <Text variant="title">Community</Text>
            <LiveDot label={app.mode === 'live' ? 'Live' : 'Demo'} color={app.mode === 'live' ? c.success : c.textMuted} />
          </View>
          {people.length > 0 && (
            <Animated.View entering={FadeInDown.duration(400)} style={styles.presence}>
              <AvatarStack names={people} />
              <Text variant="caption" tone="textSecondary">
                {people.length} {people.length === 1 ? 'person is' : 'people are'} talking about today’s Spark
              </Text>
            </Animated.View>
          )}
          <View style={[styles.lessonChip, { backgroundColor: c.surface, borderColor: c.border }]}>
            <View style={[styles.lessonIcon, { backgroundColor: cat.tint }]}>
              <Ionicons name={cat.icon} size={16} color="#fff" />
            </View>
            <View style={styles.flex}>
              <Text variant="caption" tone="textSecondary">
                Everyone is learning
              </Text>
              <Text variant="label" numberOfLines={1}>
                {lesson.title}
              </Text>
            </View>
            {stats.ratingAvg != null && (
              <View style={{ alignItems: 'flex-end' }}>
                <Stars value={stats.ratingAvg} size={12} />
                <Text variant="caption" tone="textMuted">
                  {stats.ratingAvg.toFixed(1)} · {stats.ratingCount}
                </Text>
              </View>
            )}
          </View>
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: 'discussion', label: 'Discussion' },
              { value: 'review', label: 'Reviews' },
            ]}
          />
          {app.mode === 'demo' && (
            <Text variant="caption" tone="textMuted" style={{ marginTop: Space.sm, textAlign: 'center' }}>
              Demo mode: your posts stay on this device. Connect Supabase to go global.
            </Text>
          )}
        </View>

        {loading ? (
          <ActivityIndicator style={{ marginTop: Space.xxxl }} color={c.accent} />
        ) : (
          <FlatList
            data={visible}
            keyExtractor={(p) => p.id}
            contentContainerStyle={[styles.pad, { paddingBottom: Space.xl }]}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 60).springify().damping(16)} layout={LinearTransition.springify()}>
                <PostItem post={item} isMine={item.authorId === app.userId} onLike={() => toggleLike(item)} />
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
              <View style={styles.empty}>
                <Ionicons name={tab === 'review' ? 'star-outline' : 'chatbubble-ellipses-outline'} size={36} color={c.textMuted} />
                <Text variant="heading" style={{ marginTop: Space.md }}>
                  {tab === 'review' ? 'No reviews yet' : 'Start the conversation'}
                </Text>
                <Text variant="caption" tone="textSecondary" style={{ textAlign: 'center', marginTop: 4 }}>
                  Be the first person on Earth to share today.
                </Text>
              </View>
            }
          />
        )}
      </View>

      <View style={[styles.column, { flexShrink: 0, marginBottom: keyboard ? 0 : tabSpace - 8 }]}>
        <Composer
          key={`${tab}-${app.ratings[day] ?? 0}`}
          withRating={tab === 'review'}
          initialRating={app.ratings[day] ?? 0}
          placeholder={tab === 'review' ? 'How was today’s Spark?' : 'Share a tip, a question, a result…'}
          onSubmit={async (body, rating) => {
            if (rating) app.rememberRating(day, rating);
            await post({ day, kind: tab, body, rating, authorName: app.name });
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
  presence: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, marginBottom: Space.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Space.lg },
  lessonChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
    padding: Space.md,
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    marginBottom: Space.lg,
  },
  lessonIcon: { width: 34, height: 34, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingVertical: Space.xxxl },
});
