import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';

import { Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import type { Post } from '@/lib/backend';
import { timeAgo } from '@/lib/daily';
import { LinkText } from './link-text';
import { Kip } from './mascot';
import { Stars } from './stars';
import { Text } from './text';

const AVATAR_COLORS = ['#FF8A4C', '#B9A3FF', '#46DB9C', '#62B9FF', '#FF94C8', '#FFB443', '#D8B283', '#B2DD6E'];

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  if (name === 'Kip') return <Kip size={size} mood="happy" />;
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <View style={[styles.avatar, { width: size, height: size, backgroundColor: AVATAR_COLORS[h % AVATAR_COLORS.length] }]}>
      <Text variant="label" tone="ink" style={{ fontSize: size * 0.38, fontFamily: Fonts.monoBold }}>
        {initials || '?'}
      </Text>
    </View>
  );
}

export function AvatarStack({ names, size = 26 }: { names: string[]; size?: number }) {
  return (
    <View style={{ flexDirection: 'row' }}>
      {names.slice(0, 4).map((n, i) => (
        <View key={n} style={{ marginLeft: i ? -size * 0.3 : 0 }}>
          <Avatar name={n} size={size} />
        </View>
      ))}
    </View>
  );
}

export function PostItem({ post, isMine, myName, onLike }: { post: Post; isMine: boolean; myName?: string; onLike: () => void }) {
  const name = isMine && myName ? myName : post.authorName;
  const c = useColors();
  const heart = useSharedValue(1);
  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: heart.value }] }));
  const like = () => {
    heart.set(withSequence(withSpring(post.likedByMe ? 0.7 : 1.5, { damping: 5, stiffness: 400 }), withSpring(1, { damping: 8 })));
    onLike();
  };
  return (
    <View style={[styles.row, { borderColor: c.border }]}>
      <Avatar name={name} />
      <View style={styles.main}>
        <View style={styles.header}>
          <Text variant="label" numberOfLines={1} style={{ flexShrink: 1 }}>
            {name}
          </Text>
          {isMine && <Tag label="You" color={c.text} />}
          {post.sample && <Tag label="Sample" color={c.textMuted} />}
          <Text variant="caption" tone="textMuted">
            · {timeAgo(post.createdAt)}
          </Text>
        </View>
        {post.kind === 'review' && post.rating != null && (
          <View style={{ marginTop: 4 }}>
            <Stars value={post.rating} size={14} />
          </View>
        )}
        <LinkText style={{ marginTop: 4 }}>{post.body}</LinkText>
      </View>
      <Pressable onPress={like} hitSlop={10} style={styles.like} accessibilityLabel={post.likedByMe ? 'Unlike' : 'Like'}>
        <Animated.View style={heartStyle}>
          <Ionicons name={post.likedByMe ? 'heart' : 'heart-outline'} size={20} color={post.likedByMe ? c.danger : c.textMuted} />
        </Animated.View>
        <Text variant="caption" tone="textMuted">
          {post.likes || ''}
        </Text>
      </Pressable>
    </View>
  );
}

function Tag({ label, color }: { label: string; color: string }) {
  return (
    <View style={[styles.tag, { borderColor: color }]}>
      <Text variant="overline" style={{ color, fontSize: 9, letterSpacing: 0.8 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Space.md, paddingVertical: Space.lg, borderBottomWidth: StyleSheet.hairlineWidth },
  avatar: { borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center', borderWidth: Stroke.line, borderColor: INK },
  main: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  like: { alignItems: 'center', minWidth: 28, paddingTop: 2 },
  tag: { borderWidth: 1, borderRadius: Radius.sm, paddingHorizontal: 5, paddingVertical: 1 },
});
