import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';

import { LinkText } from '@/components/link-text';
import { KipSays } from '@/components/mascot';
import { EditForm, OwnActions } from '@/components/room/parts';
import { Screen } from '@/components/screen';
import { Segmented } from '@/components/segmented';
import { Stars } from '@/components/stars';
import { Text } from '@/components/text';
import { Categories, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { useMine } from '@/hooks/use-community';
import { useToday } from '@/hooks/use-today';
import type { Post, PostKind } from '@/lib/backend';
import { ago, formatDay, lessonById } from '@/lib/daily';

const LABELS: Record<PostKind, string> = { review: 'Reviews', discussion: 'Threads', reply: 'Replies' };

/** Everything you've written: reviews, threads and replies, across all days. */
export default function MineScreen() {
  const { posts, loaded, refresh, edit, remove } = useMine();
  const [tab, setTab] = useState<PostKind>('review');
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );
  const counts = useMemo(() => ({
    review: posts.filter((p) => p.kind === 'review').length,
    discussion: posts.filter((p) => p.kind === 'discussion').length,
    reply: posts.filter((p) => p.kind === 'reply').length,
  }), [posts]);
  const list = posts.filter((p) => p.kind === tab);

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38, marginBottom: Space.lg }}>
        Your posts
      </Text>
      <Segmented
        value={tab}
        onChange={setTab}
        options={(['review', 'discussion', 'reply'] as PostKind[]).map((k) => ({ value: k, label: `${LABELS[k]} · ${counts[k]}` }))}
      />
      <View style={{ gap: Space.md, marginTop: Space.lg }}>
        {loaded && list.length === 0 && (
          <KipSays mood="think">
            {tab === 'review' ? 'You haven’t reviewed a Spark yet. Finish today’s and rate it!' : tab === 'discussion' ? 'No threads yet. Start one in today’s room.' : 'No replies yet. Jump into a thread!'}
          </KipSays>
        )}
        {list.map((p, i) => (
          <Animated.View key={p.id} entering={FadeInDown.delay(Math.min(i, 8) * 40).duration(300)} layout={LinearTransition.springify()}>
            <MineItem post={p} onEdit={(e) => edit(p, e)} onDelete={() => remove(p)} />
          </Animated.View>
        ))}
      </View>
    </Screen>
  );
}

function MineItem({ post, onEdit, onDelete }: { post: Post; onEdit: (e: { title?: string | null; body?: string; rating?: number | null }) => Promise<void>; onDelete: () => void }) {
  const c = useColors();
  const today = useToday();
  const [editing, setEditing] = useState(false);
  const lesson = lessonById(post.lessonId);
  const cat = lesson ? Categories[lesson.category] : null;

  const open = () => {
    if (post.kind === 'discussion') router.push({ pathname: '/thread/[id]', params: { id: post.id } });
    else if (post.kind === 'reply' && post.parentId) router.push({ pathname: '/thread/[id]', params: { id: post.parentId } });
    else if (post.day === today) router.navigate({ pathname: '/community', params: { tab: 'review' } });
    else router.push({ pathname: '/room/[day]', params: { day: post.day, id: post.lessonId, tab: 'review' } });
  };

  return (
    <View style={[styles.item, { borderColor: c.border, backgroundColor: c.surface }]}>
      <Pressable onPress={open} accessibilityRole="link" accessibilityLabel={`Open in ${lesson?.title ?? 'room'}`} style={styles.head}>
        {cat && (
          <View style={[styles.icon, { backgroundColor: cat.tint, borderColor: c.line }]}>
            <Ionicons name={cat.icon} size={13} color={INK} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text variant="label" numberOfLines={1}>
            {lesson?.title ?? post.lessonId}
          </Text>
          <Text variant="mono" tone="textMuted">
            {formatDay(post.day, { weekday: 'short', month: 'short' })} · {ago(post.createdAt)}
            {post.editedAt ? ' · edited' : ''}
          </Text>
        </View>
        <Ionicons name="arrow-forward" size={16} color={c.textMuted} />
      </Pressable>
      {editing ? (
        <EditForm
          initial={{ title: post.title, body: post.body, rating: post.rating }}
          withTitle={post.kind === 'discussion'}
          withRating={post.kind === 'review'}
          onCancel={() => setEditing(false)}
          onSave={async (e) => {
            await onEdit(e);
            setEditing(false);
          }}
        />
      ) : (
        <>
          {post.kind === 'review' && <Stars value={post.rating ?? 0} size={15} />}
          {post.kind === 'discussion' && (
            <Text variant="title" style={{ fontSize: 20, lineHeight: 22 }}>
              {post.title}
            </Text>
          )}
          <LinkText numberOfLines={4}>{post.body}</LinkText>
          <View style={styles.foot}>
            <Text variant="mono" tone="textSecondary">
              ♥ {post.likes}
              {post.kind === 'discussion' ? ` · ${post.replyCount} replies` : ''}
            </Text>
            <OwnActions onEdit={() => setEditing(true)} onDelete={onDelete} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  item: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
  head: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  icon: { width: 26, height: 26, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  foot: { flexDirection: 'row', alignItems: 'center' },
});
