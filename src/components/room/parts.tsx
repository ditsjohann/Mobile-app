import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { useApp } from '@/hooks/use-app';
import type { Post, PostEdit, ReportReason } from '@/lib/backend';
import { timeAgo } from '@/lib/daily';
import { Button } from '../button';
import { LinkText } from '../link-text';
import { Avatar } from '../post-item';
import { Stars } from '../stars';
import { Text } from '../text';

/** Like button with a pop. `label` changes its meaning (“Helpful” for reviews). */
export function LikeButton({ post, onPress, label = 'Like' }: { post: Post; onPress: () => void; label?: string }) {
  const c = useColors();
  const s = useSharedValue(1);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Pressable
      onPress={() => {
        s.set(withSequence(withSpring(post.likedByMe ? 0.75 : 1.4, { damping: 5, stiffness: 400 }), withSpring(1, { damping: 8 })));
        onPress();
      }}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`${post.likedByMe ? 'Undo ' : ''}${label}, ${post.likes}`}
      style={styles.like}>
      <Animated.View style={st}>
        <Ionicons name={post.likedByMe ? 'heart' : 'heart-outline'} size={17} color={post.likedByMe ? c.danger : c.textSecondary} />
      </Animated.View>
      <Text variant="mono" tone="textSecondary">
        {label === 'Like' ? post.likes : `${label} · ${post.likes}`}
      </Text>
    </Pressable>
  );
}

/** Edit + delete for your own posts. Delete asks for a second tap. */
export function OwnActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  const c = useColors();
  const [confirm, setConfirm] = useState(false);
  return (
    <View style={styles.own}>
      <Pressable onPress={onEdit} accessibilityRole="button" accessibilityLabel="Edit" hitSlop={6}>
        <Text variant="mono" style={{ textDecorationLine: 'underline' }}>
          Edit
        </Text>
      </Pressable>
      <Pressable
        onPress={() => {
          if (confirm) onDelete();
          else {
            setConfirm(true);
            setTimeout(() => setConfirm(false), 3500);
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={confirm ? 'Tap again to delete' : 'Delete'}
        hitSlop={6}>
        <Text variant="mono" style={{ color: c.danger, textDecorationLine: 'underline' }}>
          {confirm ? 'Tap again to delete' : 'Delete'}
        </Text>
      </Pressable>
    </View>
  );
}

/** The “…” button on other people's posts. */
export function MenuButton({ open, onPress, name }: { open: boolean; onPress: () => void; name: string }) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      accessibilityLabel={`More options for ${name}’s post`}
      style={[styles.menuBtn, { borderColor: open ? c.line : 'transparent', backgroundColor: open ? c.surfaceAlt : 'transparent' }]}>
      <Ionicons name="ellipsis-horizontal" size={16} color={c.textSecondary} />
    </Pressable>
  );
}

const REASONS: { value: ReportReason; label: string }[] = [
  { value: 'spam', label: 'Spam' },
  { value: 'harassment', label: 'Mean or harassing' },
  { value: 'off-topic', label: 'Off-topic' },
  { value: 'other', label: 'Something else' },
];

/** Report a post (hidden for you right away) or block its author. */
export function SafetyPanel({ post, name, onClose }: { post: Post; name: string; onClose: () => void }) {
  const c = useColors();
  const app = useApp();
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [confirmBlock, setConfirmBlock] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const finish = (message: string, act: () => void) => {
    setDone(message);
    // Show the confirmation for a moment before the post disappears.
    setTimeout(act, 1400);
  };
  if (done) {
    return (
      <Animated.View entering={FadeIn} style={[styles.panel, { borderColor: c.line, backgroundColor: c.successSoft }]} accessibilityLiveRegion="polite">
        <Text variant="label">{done}</Text>
      </Animated.View>
    );
  }
  return (
    <Animated.View entering={FadeIn} style={[styles.panel, { borderColor: c.line, backgroundColor: c.surface }]}>
      <Text variant="overline" tone="textSecondary">
        Report this post
      </Text>
      <View style={styles.reasons}>
        {REASONS.map((r) => {
          const on = reason === r.value;
          return (
            <Pressable
              key={r.value}
              onPress={() => setReason(r.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              style={[styles.reason, { borderColor: on ? c.line : c.border, backgroundColor: on ? c.accent : 'transparent' }]}>
              <Text variant="mono" style={{ color: on ? INK : c.text }}>
                {r.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.formRow}>
        <Text variant="caption" tone="textSecondary" style={{ flex: 1 }}>
          {app.mode === 'live' ? 'Hidden for you now. Three reports hide it for everyone.' : 'Hidden for you now.'}
        </Text>
        <Button
          label="Report"
          compact
          disabled={!reason}
          onPress={() => reason && finish('Thanks. Reported, and hidden for you.', () => app.report(post, reason))}
        />
      </View>
      <View style={[styles.divider, { backgroundColor: c.border }]} />
      <View style={styles.formRow}>
        <Text variant="caption" tone="textSecondary" style={{ flex: 1 }}>
          Block {name}: you won’t see anything they post. Undo it in Journey → Account & safety.
        </Text>
        <Button
          label={confirmBlock ? 'Tap to confirm' : `Block`}
          compact
          variant={confirmBlock ? 'primary' : 'secondary'}
          onPress={() => {
            if (!confirmBlock) {
              setConfirmBlock(true);
              return;
            }
            finish(`${name} is blocked.`, () => app.block(post.authorId, name));
          }}
        />
      </View>
      <Pressable onPress={onClose} accessibilityRole="button" hitSlop={6} style={{ alignSelf: 'flex-start' }}>
        <Text variant="mono" style={{ textDecorationLine: 'underline' }}>
          Cancel
        </Text>
      </Pressable>
    </Animated.View>
  );
}

/** Inline editor used for threads, replies and reviews. */
export function EditForm({
  initial,
  withTitle,
  withRating,
  submitLabel = 'Save',
  placeholder = 'Write something…',
  onSave,
  onCancel,
}: {
  initial: { title?: string | null; body?: string; rating?: number | null };
  withTitle?: boolean;
  withRating?: boolean;
  submitLabel?: string;
  placeholder?: string;
  onSave: (edit: PostEdit) => Promise<void>;
  onCancel?: () => void;
}) {
  const c = useColors();
  const [title, setTitle] = useState(initial.title ?? '');
  const [body, setBody] = useState(initial.body ?? '');
  const [rating, setRating] = useState(initial.rating ?? 0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ok = body.trim().length > 0 && (!withTitle || title.trim().length > 0) && (!withRating || rating > 0);
  const input = [styles.input, { color: c.text, borderColor: c.line, backgroundColor: c.background }];

  return (
    <View style={{ gap: Space.sm }}>
      {withRating && (
        <View style={styles.rateRow}>
          <Text variant="mono" tone="textSecondary">
            Your rating
          </Text>
          <Stars value={rating} onChange={setRating} size={26} />
        </View>
      )}
      {withTitle && (
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          placeholderTextColor={c.textMuted}
          maxLength={120}
          accessibilityLabel="Title"
          style={[input, styles.titleInput]}
        />
      )}
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder={placeholder}
        placeholderTextColor={c.textMuted}
        multiline
        maxLength={2000}
        accessibilityLabel="Text"
        style={[input, styles.bodyInput]}
      />
      {error && (
        <Text variant="caption" tone="danger">
          {error}
        </Text>
      )}
      <View style={styles.formRow}>
        <Text variant="mono" tone="textMuted" style={{ flex: 1 }}>
          {body.length}/2000
        </Text>
        {onCancel && <Button label="Cancel" compact variant="ghost" onPress={onCancel} />}
        <Button
          label={submitLabel}
          compact
          disabled={!ok}
          loading={busy}
          onPress={async () => {
            setBusy(true);
            setError(null);
            try {
              await onSave({
                ...(withTitle ? { title: title.trim() } : {}),
                body: body.trim(),
                ...(withRating ? { rating } : {}),
              });
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Could not save');
            } finally {
              setBusy(false);
            }
          }}
        />
      </View>
    </View>
  );
}

function Byline({ post, name, isMine }: { post: Post; name: string; isMine: boolean }) {
  const c = useColors();
  return (
    <View style={styles.byline}>
      <Avatar name={name} size={26} />
      <Text variant="label" numberOfLines={1} style={{ flexShrink: 1 }}>
        {name}
      </Text>
      {isMine && <Tag label="You" color={c.text} />}
      {post.sample && <Tag label="Sample" color={c.textMuted} />}
      <Text variant="mono" tone="textMuted">
        {timeAgo(post.createdAt)}
        {post.editedAt ? ' · edited' : ''}
      </Text>
    </View>
  );
}

export function Tag({ label, color, fill }: { label: string; color: string; fill?: string }) {
  return (
    <View style={[styles.tag, { borderColor: color, backgroundColor: fill ?? 'transparent' }]}>
      <Text style={[styles.tagText, { color: fill ? INK : color }]}>{label}</Text>
    </View>
  );
}

/** A thread in the room's list: title, preview, counts. */
export function ThreadCard({ post, name, isMine, onPress }: { post: Post; name: string; isMine: boolean; onPress: () => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={`${post.title}, ${post.replyCount} replies`}
      style={({ pressed }) => [styles.thread, { backgroundColor: c.surface, borderColor: pressed ? c.line : c.border, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
      {post.pinned && (
        <View style={{ flexDirection: 'row' }}>
          <Tag label="📌 Pinned" color={c.line} fill={c.accent} />
        </View>
      )}
      <Text variant="title" numberOfLines={2} style={{ fontSize: 24, lineHeight: 25 }}>
        {post.title}
      </Text>
      <Text variant="body" tone="textSecondary" numberOfLines={2} style={{ fontSize: 15, lineHeight: 22 }}>
        {post.body}
      </Text>
      <View style={styles.threadFoot}>
        <Avatar name={name} size={20} />
        <Text variant="caption" numberOfLines={1} style={{ flexShrink: 1 }}>
          {name}
          {isMine ? ' (you)' : ''}
        </Text>
        <View style={{ flex: 1 }} />
        <View style={styles.count}>
          <Ionicons name="chatbubble-outline" size={14} color={c.textSecondary} />
          <Text variant="mono" tone="textSecondary">
            {post.replyCount}
          </Text>
        </View>
        <View style={styles.count}>
          <Ionicons name="heart-outline" size={14} color={c.textSecondary} />
          <Text variant="mono" tone="textSecondary">
            {post.likes}
          </Text>
        </View>
        <Text variant="mono" tone="textMuted">
          {post.replyCount ? `last ${timeAgo(post.lastActivityAt)}` : timeAgo(post.createdAt)}
        </Text>
      </View>
    </Pressable>
  );
}

/** A review: stars, text with “Read more”, helpful votes, and your own edit/delete. */
export function ReviewCard({
  post,
  name,
  isMine,
  canEdit,
  onLike,
  onEdit,
  onDelete,
  highlight,
}: {
  post: Post;
  name: string;
  isMine: boolean;
  canEdit?: boolean;
  onLike: () => void;
  onEdit?: (e: PostEdit) => Promise<void>;
  onDelete?: () => void;
  highlight?: boolean;
}) {
  const c = useColors();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [menu, setMenu] = useState(false);
  const long = post.body.length > 180;
  return (
    <Animated.View
      entering={FadeIn}
      style={[styles.review, { backgroundColor: c.surface, borderColor: highlight ? c.line : c.border, borderWidth: highlight ? Stroke.bold : Stroke.hair }]}>
      {highlight && (
        <Text variant="overline" tone="textSecondary">
          Your review
        </Text>
      )}
      <Byline post={post} name={name} isMine={isMine} />
      {editing && onEdit ? (
        <EditForm
          initial={{ body: post.body, rating: post.rating }}
          withRating
          onCancel={() => setEditing(false)}
          onSave={async (e) => {
            await onEdit(e);
            setEditing(false);
          }}
        />
      ) : (
        <>
          <Stars value={post.rating ?? 0} size={16} />
          <LinkText numberOfLines={open || !long ? undefined : 4}>{post.body}</LinkText>
          {long && (
            <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button" hitSlop={6}>
              <Text variant="mono" style={{ textDecorationLine: 'underline' }}>
                {open ? 'Show less' : 'Read more'}
              </Text>
            </Pressable>
          )}
          <View style={styles.actions}>
            <LikeButton post={post} onPress={onLike} label="Helpful" />
            {isMine && canEdit && onEdit && onDelete && <OwnActions onEdit={() => setEditing(true)} onDelete={onDelete} />}
            {!isMine && (
              <View style={{ marginLeft: 'auto' }}>
                <MenuButton open={menu} onPress={() => setMenu((m) => !m)} name={name} />
              </View>
            )}
          </View>
          {menu && <SafetyPanel post={post} name={name} onClose={() => setMenu(false)} />}
        </>
      )}
    </Animated.View>
  );
}

/** Average, count and a bar per star level. Tap a bar to filter. */
export function ReviewSummary({
  reviews,
  filter,
  onFilter,
}: {
  reviews: Post[];
  filter: number | null;
  onFilter: (stars: number | null) => void;
}) {
  const c = useColors();
  const n = reviews.length;
  const avg = n ? reviews.reduce((s, r) => s + (r.rating ?? 0), 0) / n : 0;
  const counts = [5, 4, 3, 2, 1].map((s) => reviews.filter((r) => r.rating === s).length);
  const max = Math.max(1, ...counts);
  return (
    <View style={[styles.summary, { borderColor: c.line, backgroundColor: c.surface }]}>
      <View style={styles.avgCol}>
        <Text style={[styles.avg, { color: c.text }]}>{n ? avg.toFixed(1) : '–'}</Text>
        <Stars value={Math.round(avg * 2) / 2} size={14} />
        <Text variant="mono" tone="textSecondary">
          {n} {n === 1 ? 'review' : 'reviews'}
        </Text>
      </View>
      <View style={{ flex: 1, gap: 5 }}>
        {[5, 4, 3, 2, 1].map((s, i) => {
          const on = filter === s;
          return (
            <Pressable
              key={s}
              onPress={() => onFilter(on ? null : s)}
              accessibilityRole="button"
              accessibilityLabel={`${s} stars: ${counts[i]} reviews${on ? ', filter on' : ''}`}
              style={[styles.barRow, on && { backgroundColor: c.accent }]}>
              <Text variant="mono" numberOfLines={1} style={{ width: 30, color: on ? INK : c.text }}>
                {s}★
              </Text>
              <View style={[styles.barTrack, { borderColor: on ? INK : c.line }]}>
                <View style={[styles.barFill, { width: `${(counts[i] / max) * 100}%`, backgroundColor: on ? INK : c.text }]} />
              </View>
              <Text variant="mono" style={{ width: 18, textAlign: 'right', color: on ? INK : c.textSecondary }}>
                {counts[i]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** A reply in a thread. */
export function ReplyItem({
  post,
  name,
  isMine,
  canAct,
  onLike,
  onReply,
  onEdit,
  onDelete,
}: {
  post: Post;
  name: string;
  isMine: boolean;
  canAct: boolean;
  onLike: () => void;
  onReply: () => void;
  onEdit: (e: PostEdit) => Promise<void>;
  onDelete: () => void;
}) {
  const c = useColors();
  const [editing, setEditing] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <Animated.View entering={FadeIn} style={[styles.reply, { borderLeftColor: isMine ? c.accent : c.border }]}>
      <Byline post={post} name={name} isMine={isMine} />
      {editing ? (
        <EditForm
          initial={{ body: post.body }}
          onCancel={() => setEditing(false)}
          onSave={async (e) => {
            await onEdit(e);
            setEditing(false);
          }}
        />
      ) : (
        <>
          <LinkText>{post.body}</LinkText>
          <View style={styles.actions}>
            <LikeButton post={post} onPress={onLike} />
            {canAct && (
              <Pressable onPress={onReply} accessibilityRole="button" accessibilityLabel={`Reply to ${name}`} hitSlop={6} style={styles.count}>
                <Ionicons name="return-down-forward" size={15} color={c.textSecondary} />
                <Text variant="mono" tone="textSecondary">
                  Reply
                </Text>
              </Pressable>
            )}
            {isMine && canAct && <OwnActions onEdit={() => setEditing(true)} onDelete={onDelete} />}
            {!isMine && (
              <View style={{ marginLeft: 'auto' }}>
                <MenuButton open={menu} onPress={() => setMenu((m) => !m)} name={name} />
              </View>
            )}
          </View>
          {menu && <SafetyPanel post={post} name={name} onClose={() => setMenu(false)} />}
        </>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  like: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  own: { flexDirection: 'row', gap: Space.md, marginLeft: 'auto' },
  input: { borderWidth: Stroke.line, borderRadius: Radius.md, paddingHorizontal: Space.md, paddingVertical: 10, fontFamily: Fonts.body, fontSize: 16 },
  titleInput: { fontFamily: Fonts.semibold, fontSize: 18 },
  bodyInput: { minHeight: 110, textAlignVertical: 'top' },
  rateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  formRow: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  byline: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  tag: { borderWidth: 1, borderRadius: Radius.sm, paddingHorizontal: 5, paddingVertical: 1 },
  tagText: { fontFamily: Fonts.monoBold, fontSize: 9, letterSpacing: 0.8, textTransform: 'uppercase' },
  thread: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
  threadFoot: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  review: { borderRadius: Radius.md, padding: Space.lg, gap: Space.sm },
  actions: { flexDirection: 'row', alignItems: 'center', gap: Space.lg, marginTop: 2 },
  summary: { flexDirection: 'row', gap: Space.lg, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, alignItems: 'center' },
  avgCol: { alignItems: 'center', gap: 4, minWidth: 86 },
  avg: { fontFamily: Fonts.display, fontSize: 56, lineHeight: 54 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4, paddingVertical: 2, borderRadius: Radius.sm },
  barTrack: { flex: 1, height: 10, borderWidth: 1, borderRadius: 1, overflow: 'hidden' },
  barFill: { height: '100%' },
  menuBtn: { borderWidth: 1, borderRadius: Radius.sm, paddingHorizontal: 6, paddingVertical: 2 },
  panel: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md, gap: Space.sm, marginTop: Space.xs },
  reasons: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  reason: { borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 5 },
  divider: { height: 1, marginVertical: 2 },
  reply: { borderLeftWidth: 3, paddingLeft: Space.md, paddingVertical: Space.sm, gap: 6 },
});
