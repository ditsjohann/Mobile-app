import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import type { Post, PostKind } from '@/lib/backend';
import { Button } from '../button';
import { KipSays } from '../mascot';
import { Segmented } from '../segmented';
import { Text } from '../text';
import { EditForm, ReviewCard, ReviewSummary, ThreadCard } from './parts';

type ThreadSort = 'active' | 'new' | 'top';
type ReviewSort = 'new' | 'helpful' | 'high' | 'low';

export function Chips<T extends string>({ value, options, onChange }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  const c = useColors();
  return (
    <View style={styles.chips}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[styles.chip, { borderColor: on ? c.line : c.border, backgroundColor: on ? c.accent : 'transparent' }]}>
            <Text style={[styles.chipText, { color: on ? INK : c.textSecondary }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/**
 * A lesson's room: threads you can open (a small blog per lesson) and reviews
 * you can read, filter and sort. Read-only for past days.
 */
export function RoomView({
  day,
  lessonId,
  canPost,
  tab,
  onTab,
}: {
  day: string;
  lessonId: string;
  canPost: boolean;
  tab: PostKind;
  onTab: (t: PostKind) => void;
}) {
  const c = useColors();
  const app = useApp();
  const { posts, loading, error, post, edit, remove, toggleLike } = useCommunity({ day, lessonId });
  const [threadSort, setThreadSort] = useState<ThreadSort>('active');
  const [reviewSort, setReviewSort] = useState<ReviewSort>('new');
  const [starFilter, setStarFilter] = useState<number | null>(null);

  const threads = useMemo(() => {
    const list = posts.filter((p) => p.kind === 'discussion');
    const by: Record<ThreadSort, (a: Post, b: Post) => number> = {
      active: (a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.lastActivityAt.localeCompare(a.lastActivityAt),
      new: (a, b) => b.createdAt.localeCompare(a.createdAt),
      top: (a, b) => b.likes + b.replyCount - (a.likes + a.replyCount),
    };
    return [...list].sort(by[threadSort]);
  }, [posts, threadSort]);

  const reviews = useMemo(() => posts.filter((p) => p.kind === 'review'), [posts]);
  const mine = reviews.find((r) => r.authorId === app.userId);
  const others = useMemo(() => {
    const by: Record<ReviewSort, (a: Post, b: Post) => number> = {
      new: (a, b) => b.createdAt.localeCompare(a.createdAt),
      helpful: (a, b) => b.likes - a.likes,
      high: (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.likes - a.likes,
      low: (a, b) => (a.rating ?? 0) - (b.rating ?? 0) || b.likes - a.likes,
    };
    return reviews.filter((r) => r !== mine && (starFilter == null || r.rating === starFilter)).sort(by[reviewSort]);
  }, [reviews, mine, starFilter, reviewSort]);

  const nameOf = (p: Post) => (p.authorId === app.userId ? app.name : p.authorName);

  return (
    <View style={{ gap: Space.md }}>
      <Segmented
        value={tab}
        onChange={onTab}
        options={[
          { value: 'discussion', label: `Threads · ${threads.length}` },
          { value: 'review', label: `Reviews · ${reviews.length}` },
        ]}
      />
      {!canPost && (
        <Text variant="mono" tone="textMuted">
          This room is from a past day. You can read everything; posting is open on the day itself.
        </Text>
      )}
      {app.mode === 'demo' && (
        <Text variant="mono" tone="textMuted">
          Demo: your posts stay on this device · sample posts are labelled
        </Text>
      )}
      {error && (
        <Text variant="caption" tone="danger">
          {error}
        </Text>
      )}
      {loading ? (
        <ActivityIndicator color={c.text} style={{ marginTop: Space.xl }} />
      ) : tab === 'discussion' ? (
        <>
          <View style={styles.toolbar}>
            <Chips
              value={threadSort}
              onChange={setThreadSort}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'new', label: 'New' },
                { value: 'top', label: 'Top' },
              ]}
            />
            {canPost && (
              <Button
                label="New thread"
                icon="add"
                compact
                onPress={() => router.push({ pathname: '/thread/new', params: { day, lessonId } })}
              />
            )}
          </View>
          {threads.length === 0 && (
            <KipSays mood="think">{canPost ? 'No threads yet. Start one: a question, a tip or your result.' : 'Nobody started a thread that day.'}</KipSays>
          )}
          {threads.map((t, i) => (
            <Animated.View key={t.id} entering={FadeInDown.delay(Math.min(i, 8) * 50).springify().damping(16)} layout={LinearTransition.springify()}>
              <ThreadCard post={t} name={nameOf(t)} isMine={t.authorId === app.userId} onPress={() => router.push({ pathname: '/thread/[id]', params: { id: t.id } })} />
            </Animated.View>
          ))}
        </>
      ) : (
        <>
          <ReviewSummary reviews={reviews} filter={starFilter} onFilter={setStarFilter} />
          {mine ? (
            <ReviewCard
              post={mine}
              name={app.name}
              isMine
              canEdit={canPost}
              highlight
              onLike={() => toggleLike(mine)}
              onEdit={(e) => edit(mine, e)}
              onDelete={() => remove(mine)}
            />
          ) : (
            canPost && (
              <View style={[styles.write, { borderColor: c.line, backgroundColor: c.surface }]}>
                <Text variant="overline" tone="textSecondary">
                  Write a review
                </Text>
                <EditForm
                  key={app.ratings[day] ?? 0}
                  initial={{ rating: app.ratings[day] ?? 0, body: '' }}
                  withRating
                  submitLabel="Post review"
                  placeholder="What did you think of today’s Spark?"
                  onSave={async (e) => {
                    if (e.rating) app.rememberRating(day, e.rating);
                    await post({ day, lessonId, kind: 'review', body: e.body ?? '', rating: e.rating ?? null, authorName: app.name });
                  }}
                />
              </View>
            )
          )}
          <View style={styles.toolbar}>
            <Chips
              value={reviewSort}
              onChange={setReviewSort}
              options={[
                { value: 'new', label: 'Newest' },
                { value: 'helpful', label: 'Helpful' },
                { value: 'high', label: 'Highest' },
                { value: 'low', label: 'Lowest' },
              ]}
            />
          </View>
          {starFilter != null && (
            <Pressable onPress={() => setStarFilter(null)} accessibilityRole="button">
              <Text variant="mono" style={{ textDecorationLine: 'underline' }}>
                Showing {starFilter}★ only · clear filter
              </Text>
            </Pressable>
          )}
          {others.length === 0 && (
            <KipSays mood="think">{starFilter != null ? `No ${starFilter}-star reviews.` : 'No other reviews yet.'}</KipSays>
          )}
          {others.map((r) => (
            <Animated.View key={r.id} layout={LinearTransition.springify()}>
              <ReviewCard post={r} name={nameOf(r)} isMine={r.authorId === app.userId} onLike={() => toggleLike(r)} />
            </Animated.View>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  toolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Space.sm, flexWrap: 'wrap' },
  chips: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  chip: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' },
  write: { borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
});
