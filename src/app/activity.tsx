import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';

import { KipSays } from '@/components/mascot';
import { Avatar } from '@/components/post-item';
import { Tag } from '@/components/room/parts';
import { Screen } from '@/components/screen';
import { Segmented } from '@/components/segmented';
import { Text } from '@/components/text';
import { Categories, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useActivity } from '@/hooks/use-activity';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import type { Post } from '@/lib/backend';
import { formatDay, lessonById, timeAgo } from '@/lib/daily';

type Tab = 'replies' | 'following';

/** Replies in threads you follow, and the list of threads you follow. */
export default function ActivityScreen() {
  const c = useColors();
  const app = useApp();
  const { items, isNew, loaded, refresh } = useActivity();
  const [tab, setTab] = useState<Tab>('replies');
  // Remember what was new when you arrived, so it stays marked while you read.
  const [arrivedNew, setArrivedNew] = useState<Set<string> | null>(null);
  if (loaded && !arrivedNew) setArrivedNew(new Set(items.filter(isNew).map((p) => p.id)));

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );
  const { markActivitySeen } = app;
  useEffect(() => {
    if (!arrivedNew) return;
    const t = setTimeout(markActivitySeen, 800);
    return () => {
      clearTimeout(t);
      markActivitySeen();
    };
  }, [arrivedNew, markActivitySeen]);

  const following = Object.entries(app.following).sort((a, b) => b[1].at.localeCompare(a[1].at));
  const fresh = (p: Post) => isNew(p) || !!arrivedNew?.has(p.id);
  const newCount = items.filter(fresh).length;

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38, marginBottom: Space.sm }}>
        Activity
      </Text>
      <Text variant="body" tone="textSecondary" style={{ marginBottom: Space.lg }}>
        Replies in threads you follow. You follow threads you start or reply to, or tap Follow on any thread.
      </Text>
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: 'replies', label: newCount ? `Replies · ${newCount} new` : `Replies · ${items.length}` },
          { value: 'following', label: `Following · ${following.length}` },
        ]}
      />
      <View style={{ gap: Space.md, marginTop: Space.lg }}>
        {tab === 'replies' ? (
          <>
            {loaded && items.length === 0 && (
              <KipSays mood="think">
                {following.length
                  ? 'No replies yet. When someone answers in a thread you follow, it shows up here.'
                  : 'You don’t follow any threads yet. Start one or reply in today’s room, and replies will land here.'}
              </KipSays>
            )}
            {items.map((p, i) => (
              <Animated.View key={p.id} entering={FadeInDown.delay(Math.min(i, 8) * 40).duration(300)} layout={LinearTransition.springify()}>
                <ReplyRow post={p} title={app.following[p.parentId ?? '']?.title ?? 'A thread'} fresh={fresh(p)} />
              </Animated.View>
            ))}
          </>
        ) : (
          <>
            {following.length === 0 && <KipSays mood="think">Nothing followed yet. Tap Follow on any thread to keep up with it.</KipSays>}
            {following.map(([id, f]) => {
              const lesson = lessonById(f.lessonId);
              const cat = lesson ? Categories[lesson.category] : null;
              return (
                <View key={id} style={[styles.row, { borderColor: c.border, backgroundColor: c.surface }]}>
                  <Pressable
                    onPress={() => router.push({ pathname: '/thread/[id]', params: { id } })}
                    accessibilityRole="link"
                    style={{ flex: 1, gap: 4 }}>
                    <Text variant="label" numberOfLines={2}>
                      {f.title || 'Thread'}
                    </Text>
                    <View style={styles.metaLine}>
                      {cat && (
                        <View style={[styles.dot, { backgroundColor: cat.tint, borderColor: c.line }]}>
                          <Ionicons name={cat.icon} size={10} color={INK} />
                        </View>
                      )}
                      <Text variant="mono" tone="textMuted" numberOfLines={1} style={{ flexShrink: 1 }}>
                        {lesson?.title ?? f.lessonId} · {formatDay(f.day, { weekday: 'short', month: 'short' })}
                      </Text>
                    </View>
                  </Pressable>
                  <Pressable
                    onPress={() => app.unfollow(id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Unfollow ${f.title}`}
                    hitSlop={6}
                    style={[styles.unfollow, { borderColor: c.line }]}>
                    <Text variant="mono">Unfollow</Text>
                  </Pressable>
                </View>
              );
            })}
          </>
        )}
      </View>
    </Screen>
  );
}

function ReplyRow({ post, title, fresh }: { post: Post; title: string; fresh: boolean }) {
  const c = useColors();
  return (
    <Pressable
      onPress={() => post.parentId && router.push({ pathname: '/thread/[id]', params: { id: post.parentId } })}
      accessibilityRole="link"
      accessibilityLabel={`${fresh ? 'New: ' : ''}${post.authorName} replied in ${title}: ${post.body}`}
      style={({ pressed }) => [
        styles.reply,
        { borderColor: fresh ? c.line : c.border, borderWidth: fresh ? Stroke.bold : Stroke.hair, backgroundColor: c.surface, transform: [{ translateX: pressed ? 2 : 0 }] },
      ]}>
      <Avatar name={post.authorName} size={30} />
      <View style={{ flex: 1, gap: 3 }}>
        <View style={styles.meta}>
          <Text variant="label" numberOfLines={1} style={{ flexShrink: 1 }}>
            {post.authorName}
            <Text variant="body" tone="textSecondary">
              {' '}
              replied in “{title}”
            </Text>
          </Text>
        </View>
        <Text variant="body" numberOfLines={2} style={{ fontSize: 15, lineHeight: 21 }}>
          {post.body}
        </Text>
        <View style={styles.meta}>
          {fresh && <Tag label="New" color={c.line} fill={c.accent} />}
          {post.sample && <Tag label="Sample" color={c.textMuted} />}
          <Text variant="mono" tone="textMuted">
            {timeAgo(post.createdAt)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.hair, borderRadius: Radius.md, padding: Space.md },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  metaLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 18, height: 18, borderWidth: 1, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  unfollow: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 5 },
  reply: { flexDirection: 'row', gap: Space.md, borderRadius: Radius.md, padding: Space.md },
});
