import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DotGrid } from '@/components/fx/dot-grid';
import { AvatarStack } from '@/components/post-item';
import { RoomView } from '@/components/room/room-view';
import { Text } from '@/components/text';
import { Categories, INK, MaxWidth, Radius, Space, Stroke } from '@/constants/theme';
import { useActivity } from '@/hooks/use-activity';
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
  const { unread } = useActivity();
  const { day, lesson, key } = useSpark();
  const cat = Categories[lesson.category];
  const { posts, stats } = useCommunity(key);
  const [tab, setTab] = useState<PostKind>(params.tab === 'review' ? 'review' : 'discussion');
  const [lastParam, setLastParam] = useState(params.tab);
  if (params.tab !== lastParam) {
    setLastParam(params.tab);
    if (params.tab === 'review' || params.tab === 'discussion') setTab(params.tab);
  }
  const people = useMemo(() => [...new Set(posts.map((p) => (p.authorId === app.userId ? app.name : p.authorName)))], [posts, app.userId, app.name]);

  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      <DotGrid />
      <ScrollView
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + Space.lg, paddingBottom: Space.xxxl }}>
        <View style={styles.column}>
          <View style={styles.titleRow}>
            <Text variant="display" style={{ fontSize: 40, lineHeight: 40 }}>
              Community
            </Text>
            <View style={styles.titleRight}>
              <Text variant="mono" tone={app.mode === 'live' ? 'success' : 'textMuted'}>
                {app.mode === 'live' ? '● Live' : '○ Demo'}
              </Text>
              <Pressable
                onPress={() => router.push('/activity')}
                accessibilityRole="button"
                accessibilityLabel={unread ? `Activity, ${unread} new ${unread === 1 ? 'reply' : 'replies'}` : 'Activity'}
                hitSlop={6}
                style={[styles.bell, { borderColor: c.line, backgroundColor: unread ? c.accent : c.surface }]}>
                <Ionicons name={unread ? 'notifications' : 'notifications-outline'} size={18} color={unread ? INK : c.text} />
                {unread > 0 && (
                  <Text variant="mono" tone="ink">
                    {unread > 9 ? '9+' : unread}
                  </Text>
                )}
              </Pressable>
            </View>
          </View>

          <View style={[styles.room, { borderColor: c.line, backgroundColor: cat.tint }]}>
            <View style={styles.roomIcon}>
              <Ionicons name={cat.icon} size={18} color={INK} />
            </View>
            <View style={styles.flex}>
              <Text variant="overline" tone="ink" style={{ opacity: 0.7 }}>
                Today’s room · {cat.label}
              </Text>
              <Text variant="title" tone="ink" numberOfLines={2} style={{ fontSize: 22, lineHeight: 24 }}>
                {lesson.title}
              </Text>
            </View>
            {stats.ratingAvg != null && (
              <View style={{ alignItems: 'flex-end' }}>
                <Text variant="title" tone="ink" style={{ fontSize: 22, lineHeight: 24 }}>
                  {stats.ratingAvg.toFixed(1)}★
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
                {people.length} {people.length === 1 ? 'person has' : 'people have'} posted in this room today
              </Text>
            </Animated.View>
          )}

          <RoomView day={day} lessonId={lesson.id} canPost tab={tab} onTab={setTab} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  column: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl },
  titleRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: Space.lg },
  titleRight: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  bell: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: Stroke.line, borderRadius: Radius.sm, paddingHorizontal: 8, height: 34 },
  room: { flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md, borderRadius: Radius.md, borderWidth: Stroke.bold, marginBottom: Space.md },
  roomIcon: { width: 36, height: 36, borderWidth: Stroke.line, borderColor: INK, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  presence: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, marginBottom: Space.md },
});
