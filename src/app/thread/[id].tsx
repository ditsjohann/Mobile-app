import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Composer } from '@/components/composer';
import { DotGrid } from '@/components/fx/dot-grid';
import { LinkText } from '@/components/link-text';
import { KipSays } from '@/components/mascot';
import { Avatar } from '@/components/post-item';
import { EditForm, LikeButton, MenuButton, OwnActions, ReplyItem, SafetyPanel, Tag } from '@/components/room/parts';
import { Text } from '@/components/text';
import { Categories, INK, MaxWidth, Radius, Space, Stroke } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useThread } from '@/hooks/use-community';
import { useToday } from '@/hooks/use-today';
import { ago, formatDay, lessonById } from '@/lib/daily';

export default function ThreadScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const c = useColors();
  const insets = useSafeAreaInsets();
  const app = useApp();
  const today = useToday();
  const { thread, replies, hiddenCount, state, reply, edit, remove, toggleLike } = useThread(id);
  const [editing, setEditing] = useState(false);
  const [menu, setMenu] = useState(false);
  const [replyTo, setReplyTo] = useState<{ name: string; n: number } | null>(null);

  if (state !== 'ready' || !thread) {
    return (
      <View style={[styles.flex, { backgroundColor: c.background, padding: Space.xl }]}>
        <Stack.Screen options={{ title: 'THREAD' }} />
        {state === 'missing' && <KipSays mood="sad">This thread isn’t here anymore. It may have been deleted.</KipSays>}
        {state === 'hidden' && (
          <KipSays mood="sleep">You reported this thread or blocked the person who started it, so it’s hidden for you.</KipSays>
        )}
      </View>
    );
  }

  const lesson = lessonById(thread.lessonId);
  const cat = lesson ? Categories[lesson.category] : null;
  const canAct = thread.day === today;
  const isMine = thread.authorId === app.userId;
  const name = isMine ? app.name : thread.authorName;
  const following = !!app.following[thread.id];

  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: c.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={insets.top + 44}>
      <Stack.Screen options={{ title: 'THREAD' }} />
      <DotGrid />
      <ScrollView style={styles.flex} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: Space.xxxl }}>
        <View style={styles.column}>
          {lesson && cat && (
            <Pressable
              onPress={() => (canAct ? router.navigate('/community') : router.push({ pathname: '/room/[day]', params: { day: thread.day, id: thread.lessonId } }))}
              accessibilityRole="link"
              style={[styles.crumb, { borderColor: c.line, backgroundColor: cat.tint }]}>
              <Ionicons name={cat.icon} size={14} color={INK} />
              <Text variant="mono" tone="ink" numberOfLines={1} style={{ flex: 1 }}>
                {lesson.title} · {formatDay(thread.day, { weekday: 'short', month: 'short' })}
              </Text>
              <Ionicons name="arrow-back" size={14} color={INK} />
            </Pressable>
          )}

          <Animated.View entering={FadeInDown.duration(350)} style={[styles.op, { borderColor: c.line, backgroundColor: c.surface }]}>
            {thread.pinned && (
              <View style={{ flexDirection: 'row' }}>
                <Tag label="📌 Pinned" color={c.line} fill={c.accent} />
              </View>
            )}
            {editing ? (
              <EditForm
                initial={{ title: thread.title, body: thread.body }}
                withTitle
                onCancel={() => setEditing(false)}
                onSave={async (e) => {
                  await edit(thread, e);
                  setEditing(false);
                }}
              />
            ) : (
              <>
                <Text variant="display" style={{ fontSize: 34, lineHeight: 34 }}>
                  {thread.title}
                </Text>
                <View style={styles.byline}>
                  <Avatar name={name} size={28} />
                  <View style={{ flex: 1 }}>
                    <Text variant="label">
                      {name}
                      {isMine ? ' (you)' : ''}
                    </Text>
                    <Text variant="mono" tone="textMuted">
                      {ago(thread.createdAt)}{thread.editedAt ? ' · edited' : ''}
                      {thread.sample ? ' · sample' : ''}
                    </Text>
                  </View>
                </View>
                <LinkText style={{ fontSize: 17, lineHeight: 27 }}>{thread.body}</LinkText>
                <View style={styles.actions}>
                  <LikeButton post={thread} onPress={() => toggleLike(thread)} />
                  <Pressable
                    onPress={() => (following ? app.unfollow(thread.id) : app.follow(thread))}
                    accessibilityRole="button"
                    accessibilityState={{ selected: following }}
                    accessibilityLabel={following ? 'Following this thread. Tap to unfollow' : 'Follow this thread'}
                    hitSlop={6}
                    style={[styles.follow, { borderColor: c.line, backgroundColor: following ? c.accent : 'transparent' }]}>
                    <Ionicons name={following ? 'notifications' : 'notifications-outline'} size={14} color={following ? INK : c.text} />
                    <Text variant="mono" style={{ color: following ? INK : c.text }}>
                      {following ? 'Following' : 'Follow'}
                    </Text>
                  </Pressable>
                  {!isMine && (
                    <View style={{ marginLeft: 'auto' }}>
                      <MenuButton open={menu} onPress={() => setMenu((m) => !m)} name={name} />
                    </View>
                  )}
                  {isMine && canAct && (
                    <OwnActions
                      onEdit={() => setEditing(true)}
                      onDelete={async () => {
                        await remove(thread);
                        if (router.canGoBack()) router.back();
                        else router.replace('/community');
                      }}
                    />
                  )}
                </View>
                {menu && !isMine && <SafetyPanel post={thread} name={name} onClose={() => setMenu(false)} />}
                {following && (
                  <Text variant="caption" tone="textSecondary">
                    You’ll see new replies in Activity (the bell on Community).
                  </Text>
                )}
              </>
            )}
          </Animated.View>

          <View style={styles.repliesHead}>
            <Text variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
              {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
            </Text>
            <View style={[styles.rule, { backgroundColor: c.line }]} />
          </View>

          {hiddenCount > 0 && (
            <Text variant="mono" tone="textMuted">
              {hiddenCount} {hiddenCount === 1 ? 'reply' : 'replies'} hidden (reported or blocked)
            </Text>
          )}
          {replies.length === 0 && (
            <KipSays mood="think">{canAct ? 'No replies yet. Be the first to answer!' : 'Nobody replied to this one.'}</KipSays>
          )}
          {replies.map((r) => {
            const mine = r.authorId === app.userId;
            const rName = mine ? app.name : r.authorName;
            return (
              <ReplyItem
                key={r.id}
                post={r}
                name={rName}
                isMine={mine}
                canAct={canAct}
                onLike={() => toggleLike(r)}
                onReply={() => setReplyTo((x) => ({ name: rName, n: (x?.n ?? 0) + 1 }))}
                onEdit={(e) => edit(r, e)}
                onDelete={() => remove(r)}
              />
            );
          })}
        </View>
      </ScrollView>

      {canAct ? (
        <View style={styles.column2}>
          {replyTo && (
            <View style={[styles.replying, { borderColor: c.border, backgroundColor: c.surface }]}>
              <Text variant="mono" tone="textSecondary" style={{ flex: 1 }}>
                Replying to {replyTo.name}
              </Text>
              <Pressable onPress={() => setReplyTo(null)} accessibilityRole="button" accessibilityLabel="Cancel reply" hitSlop={8}>
                <Ionicons name="close" size={16} color={c.textSecondary} />
              </Pressable>
            </View>
          )}
          <Composer
            key={replyTo ? `${replyTo.name}-${replyTo.n}` : 'new'}
            prefill={replyTo ? `@${replyTo.name} ` : ''}
            placeholder="Write a reply…"
            onSubmit={async (body) => {
              await reply({ day: thread.day, lessonId: thread.lessonId, kind: 'reply', parentId: thread.id, body, rating: null, authorName: app.name });
              setReplyTo(null);
            }}
          />
        </View>
      ) : (
        <View style={[styles.closed, { borderTopColor: c.line, backgroundColor: c.surface, paddingBottom: insets.bottom + Space.md }]}>
          <Text variant="mono" tone="textSecondary">
            This thread is from a past day · replies are closed
          </Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  column: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl, gap: Space.md, paddingTop: Space.md },
  column2: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center' },
  crumb: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 7 },
  op: { borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, gap: Space.md },
  byline: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  actions: { flexDirection: 'row', alignItems: 'center', gap: Space.lg, flexWrap: 'wrap' },
  follow: { flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 4 },
  repliesHead: { flexDirection: 'row', alignItems: 'center', gap: Space.md, marginTop: Space.md },
  rule: { flex: 1, height: Stroke.bold },
  replying: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, paddingHorizontal: Space.lg, paddingVertical: 6 },
  closed: { borderTopWidth: Stroke.bold, alignItems: 'center', paddingTop: Space.md },
});
