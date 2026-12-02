import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { useRef, useState } from 'react';
import { Pressable, Share, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  ZoomIn,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Flame } from '@/components/flame';
import { Confetti } from '@/components/fx/confetti';
import { DotGrid } from '@/components/fx/dot-grid';
import { HoldButton } from '@/components/fx/hold-button';
import { RollingText } from '@/components/fx/rolling-time';
import { TearPage } from '@/components/fx/tear-page';
import { TiltCard } from '@/components/fx/tilt-card';
import { CHAPTERS, LessonChapters, QUICK_CHAPTERS } from '@/components/lesson-body';
import { Segmented } from '@/components/segmented';
import { LessonHero } from '@/components/lesson-hero';
import { KipSays } from '@/components/mascot';
import { Stars } from '@/components/stars';
import { Text } from '@/components/text';
import { Categories, Fonts, INK, MaxWidth, Radius, Space, Stroke } from '@/constants/theme';
import { useActiveDay } from '@/hooks/use-active-day';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import { useCommunity } from '@/hooks/use-community';
import { useSpark } from '@/hooks/use-spark';
import { useNow } from '@/hooks/use-today';
import { dateFromKey, formatCountdown, msUntilNextSpark, sparkNumber } from '@/lib/daily';
import { releaseTimeLocal } from '@/lib/reminders';

export default function TodayScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const app = useApp();
  const active = useActiveDay();
  const { day, lesson, world, key } = useSpark(active.day);
  const quick = app.settings.quick;
  const chapters = quick ? QUICK_CHAPTERS : CHAPTERS;
  const saved = Boolean(app.bookmarks[lesson.id]);
  const cat = Categories[lesson.category];
  const { stats, post } = useCommunity(key);
  const learned = Boolean(app.learned[day]);
  const revealed = Boolean(app.revealed[day]);
  const noteKey = `${day}:${lesson.id}`;
  const myRating = app.ratings[day] ?? 0;
  const [burst, setBurst] = useState({ n: 0, y: 0.5 });
  const [rated, setRated] = useState(false);
  const [shared, setShared] = useState<string | null>(null);
  const quizDone = app.scores[noteKey] !== undefined;
  const scrollRef = useRef<Animated.ScrollView>(null);
  const HEADER_H = insets.top + 70;
  const jumpTo = (i: number) => scrollRef.current?.scrollTo({ y: Math.max(0, chaptersTop.value + ys.value[i] - HEADER_H), animated: true });

  const scrollY = useSharedValue(0);
  const chaptersTop = useSharedValue(0);
  const ys = useSharedValue<number[]>([0, 0, 0, 0, 0, 0]);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const heroStyle = useAnimatedStyle(() => {
    const y = scrollY.value;
    return {
      transform: [
        { translateY: y < 0 ? y * 0.4 : y * 0.15 },
        { scale: y < 0 ? 1 - y / 800 : interpolate(y, [0, 400], [1, 0.95], Extrapolation.CLAMP) },
      ],
    };
  });
  const headerStyle = useAnimatedStyle(() => {
    const start = chaptersTop.value - 140;
    const k = interpolate(scrollY.value, [start, start + 60], [0, 1], Extrapolation.CLAMP);
    // Fully hidden = moved off screen, so it never catches taps meant for the content.
    return { opacity: k, transform: [{ translateY: k < 0.02 ? -400 : (k - 1) * 20 }] };
  });

  const tear = () => {
    app.reveal(day, lesson.id);
    setBurst((b) => ({ n: b.n + 1, y: 0.35 }));
  };
  const complete = async () => {
    setBurst((b) => ({ n: b.n + 1, y: 0.8 }));
    if (active.carried) active.keepOpen();
    await app.markLearned(day, lesson.id);
  };
  const shareResult = async () => {
    const msg = `I learned “${lesson.title}” today on Daily Spark (Spark №${sparkNumber(day)}).${app.streak > 1 ? ` ${app.streak}-day streak 🔥` : ''} Everyone on Earth gets the same lesson. Join me!`;
    try {
      const r = await Share.share({ message: msg });
      if (r.action === Share.dismissedAction) return;
      setShared('Shared!');
    } catch {
      try {
        await Clipboard.setStringAsync(msg);
        setShared('Copied to clipboard');
      } catch {
        setShared(msg);
      }
    }
  };
  const share = async (text: string) => {
    await post({ day, lessonId: lesson.id, kind: 'discussion', title: `My answer: ${lesson.title}`, body: text, rating: null, authorName: app.name });
  };

  const date = dateFromKey(day);
  const kipLine = learned
    ? `Learned! ${app.streak > 1 ? `That’s a ${app.streak}-day streak.` : 'Come back tomorrow to start a streak.'}`
    : quick
      ? `Quick mode: the gist, a ${lesson.quiz.length}-question quiz and a challenge. About 2 minutes.`
      : `Six chapters on ${cat.label.toLowerCase()} today. Start with the story, then try it yourself.`;

  return (
    <View style={[styles.flex, { backgroundColor: c.background }]}>
      <DotGrid />
      <Animated.ScrollView
        ref={scrollRef}
        scrollEnabled={revealed}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingTop: insets.top + Space.lg, paddingBottom: Space.xxxl * 2 }}>
        <View style={styles.inner}>
          <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
            <View style={styles.flex}>
              <Text variant="overline" tone="textSecondary">
                {date.toLocaleDateString(undefined, { weekday: 'short', day: '2-digit', month: 'short', timeZone: 'UTC' })} · №{sparkNumber(day)}
              </Text>
              <Text variant="display" style={{ fontSize: 40, lineHeight: 40, marginTop: 4 }}>
                {active.carried ? 'Yesterday’s Spark' : 'Today’s Spark'}
              </Text>
            </View>
            <Pressable onPress={() => router.push('/mix')} accessibilityLabel="Change your topic mix" style={[styles.square, { borderColor: c.line, backgroundColor: c.surface }]}>
              <Ionicons name="options" size={18} color={c.text} />
            </Pressable>
            <View
              accessible
              accessibilityLabel={`${app.streak}-day streak${app.freezes ? `, ${app.freezes} streak ${app.freezes === 1 ? 'freeze' : 'freezes'}` : ''}`}
              style={[styles.streak, { borderColor: c.line, backgroundColor: c.accent }]}>
              <Flame color={INK} size={16} lit={app.streak > 0} />
              <Text style={styles.streakText}>{app.streak}</Text>
            </View>
          </Animated.View>

          {active.carried && (
            <Animated.View entering={FadeInDown.springify().damping(16)} style={[styles.carry, { borderColor: c.line, backgroundColor: c.accent }]}>
              <KipSays mood={learned ? 'happy' : 'wow'} size={46}>
                {learned
                  ? 'Done! It counts for yesterday. Today’s page is waiting for you.'
                  : `A new page dropped while you were on this one. Finish it before ${active.until} and it still counts for yesterday.`}
              </KipSays>
              <Button label="Go to today’s page" icon="arrow-forward" compact variant="secondary" onPress={active.leave} />
            </Animated.View>
          )}

          {!revealed ? (
            <TearPage
              day={day}
              spark={sparkNumber(day)}
              topic={world ? `${cat.label} · surprise` : cat.label}
              learners={stats.learners}
              onTorn={tear}
            />
          ) : (
            <>
              <Animated.View style={heroStyle}>
                <Animated.View entering={ZoomIn.springify().damping(15)}>
                  <TiltCard>
                    <LessonHero lesson={lesson} spark={sparkNumber(day)} world={world} footer={<Countdown />} />
                  </TiltCard>
                </Animated.View>
              </Animated.View>

              <View style={[styles.ticket, { borderColor: c.line, backgroundColor: c.surface }]}>
                <TicketStat value={String(stats.learners)} label="learned" />
                <View style={[styles.vr, { backgroundColor: c.line }]} />
                <TicketStat value={stats.ratingAvg != null ? stats.ratingAvg.toFixed(1) : '–'} label={`${stats.ratingCount} reviews`} />
                <View style={[styles.vr, { backgroundColor: c.line }]} />
                <TicketStat value={String(stats.posts)} label="posts" />
              </View>
              <Text variant="mono" tone="textMuted" style={{ marginTop: Space.sm }}>
                {app.mode === 'live' ? '● Live with the world' : '○ Demo mode · on this device'}
              </Text>

              <View style={styles.modeRow}>
                <View style={{ flex: 1 }}>
                  <Segmented
                    value={quick ? 'quick' : 'full'}
                    onChange={(v) => app.setSettings({ quick: v === 'quick' })}
                    options={[
                      { value: 'full', label: `Full · ${lesson.minutes} min` },
                      { value: 'quick', label: 'Quick · 2 min' },
                    ]}
                  />
                </View>
                <Pressable
                  onPress={() => app.toggleBookmark(lesson.id, day)}
                  accessibilityRole="button"
                  accessibilityLabel={saved ? 'Remove from saved lessons' : 'Save this lesson'}
                  accessibilityState={{ selected: saved }}
                  style={[styles.square, { borderColor: c.line, backgroundColor: saved ? c.accent : c.surface }]}>
                  <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={18} color={saved ? INK : c.text} />
                </Pressable>
              </View>

              <View style={{ marginTop: Space.xl, gap: Space.md }}>
                {app.freezeUsedOn === day && (
                  <KipSays mood="wow">You missed yesterday, but a streak freeze kept your streak alive. Earn another every 7 days.</KipSays>
                )}
                <KipSays mood={learned ? 'happy' : 'idle'}>{kipLine}</KipSays>
              </View>

              <View onLayout={(e) => (chaptersTop.value = e.nativeEvent.layout.y)}>
                <LessonChapters
                  key={quick ? 'quick' : 'full'}
                  quick={quick}
                  lesson={lesson}
                  note={app.notes[noteKey]}
                  bestScore={app.scores[noteKey]}
                  onSaveNote={(t) => app.saveNote(noteKey, t)}
                  onShare={active.carried ? undefined : share}
                  onQuizDone={(s) => app.saveScore(noteKey, Math.max(s, app.scores[noteKey] ?? 0))}
                  onChapterY={(i, y) => {
                    const next = [...ys.value];
                    next[i] = y;
                    ys.value = next;
                  }}
                  finale={
                    <View style={{ gap: Space.md, marginTop: Space.sm }}>
                      {learned ? (
                        <Animated.View entering={ZoomIn.springify().damping(13)} style={[styles.done, { borderColor: c.line, backgroundColor: cat.tint }]}>
                          <View style={styles.doneRow}>
                            <View style={[styles.stamp, { borderColor: INK }]}>
                              <Text style={styles.stampText}>Learned</Text>
                            </View>
                            <Text variant="caption" tone="ink" style={{ flex: 1 }}>
                              {app.streak > 1 ? `${app.streak}-day streak. Keep it going tomorrow.` : 'Come back tomorrow to start a streak.'}
                            </Text>
                          </View>
                          <View style={[styles.rateRow, { borderTopColor: INK }]}>
                            <Text style={styles.rateLabel}>{myRating ? 'Your rating' : 'Rate it'}</Text>
                            <Stars
                              value={myRating}
                              size={26}
                              onChange={(r) => {
                                app.rememberRating(day, r);
                                setRated(true);
                              }}
                            />
                          </View>
                          {rated && (
                            <Animated.View entering={FadeInDown.springify().damping(16)} style={[styles.rateRow, { borderTopColor: INK }]}>
                              <Text variant="caption" tone="ink" style={{ flex: 1 }}>
                                Thanks! Tell the room why?
                              </Text>
                              <Button
                                label="Write a review"
                                compact
                                variant="secondary"
                                onPress={() => router.navigate({ pathname: '/community', params: { tab: 'review' } })}
                              />
                            </Animated.View>
                          )}
                          <View style={[styles.rateRow, { borderTopColor: INK }]}>
                            <Text variant="caption" tone="ink" style={{ flex: 1 }}>
                              {shared ?? 'Tell a friend what you learned.'}
                            </Text>
                            <Button label="Share" icon="share-outline" compact variant="secondary" onPress={shareResult} />
                          </View>
                        </Animated.View>
                      ) : quizDone ? (
                        <HoldButton label="Hold to mark as learned" color={cat.tint} onComplete={complete} />
                      ) : (
                        <View style={[styles.locked, { borderColor: c.border }]}>
                          <KipSays mood="think" size={48}>
                            Finish the quiz first. It’s only {lesson.quiz.length} questions, then you can mark today as learned.
                          </KipSays>
                          <Button label="Go to the quiz" icon="arrow-up" compact variant="secondary" onPress={() => jumpTo(quick ? 1 : 4)} />
                        </View>
                      )}
                      <Button
                        label="Join the discussion"
                        icon="chatbubbles-outline"
                        variant="secondary"
                        onPress={() =>
                          active.carried
                            ? router.push({ pathname: '/room/[day]', params: { day, id: lesson.id } })
                            : router.navigate({ pathname: '/community', params: { tab: 'discussion' } })
                        }
                      />
                    </View>
                  }
                />
              </View>
            </>
          )}
        </View>
      </Animated.ScrollView>

      {revealed && (
        <Animated.View style={[styles.sticky, { paddingTop: insets.top + 6, backgroundColor: c.surface, borderBottomColor: c.line }, headerStyle]}>
          <View style={styles.stickyInner}>
            <View style={styles.stickyRow}>
              <View style={[styles.stickyIcon, { backgroundColor: cat.tint, borderColor: c.line }]}>
                <Ionicons name={cat.icon} size={13} color={INK} />
              </View>
              <Text variant="label" numberOfLines={1} style={styles.flex}>
                {lesson.title}
              </Text>
            </View>
            <View style={styles.segments}>
              {chapters.map((name, i) => (
                <Segment
                  key={name}
                  i={i}
                  last={i === chapters.length - 1}
                  name={name}
                  ys={ys}
                  top={chaptersTop}
                  scrollY={scrollY}
                  viewport={height}
                  color={cat.tint}
                  onPress={() => jumpTo(i)}
                />
              ))}
            </View>
          </View>
        </Animated.View>
      )}

      <Confetti trigger={burst.n} originY={burst.y} colors={[cat.tint, '#FFD21F', '#111110', '#FFFFFF']} />
    </View>
  );
}

function Segment({
  i,
  name,
  ys,
  top,
  scrollY,
  viewport,
  color,
  onPress,
  last,
}: {
  onPress: () => void;
  last: boolean;
  i: number;
  name: string;
  ys: SharedValue<number[]>;
  top: SharedValue<number>;
  scrollY: SharedValue<number>;
  viewport: number;
  color: string;
}) {
  const c = useColors();
  const fill = useAnimatedStyle(() => {
    const start = top.value + ys.value[i];
    const end = !last ? top.value + ys.value[i + 1] : start + 400;
    const read = scrollY.value + viewport * 0.45;
    const k = end > start ? Math.min(1, Math.max(0, (read - start) / (end - start))) : 0;
    return { width: `${k * 100}%` };
  });
  return (
    <Pressable style={styles.segWrap} onPress={onPress} accessibilityRole="button" accessibilityLabel={`Jump to ${name}`} hitSlop={{ top: 8, bottom: 8 }}>
      <View style={[styles.seg, { borderColor: c.line }]}>
        <Animated.View style={[styles.segFill, { backgroundColor: color }, fill]} />
      </View>
      <Text style={[styles.segLabel, { color: c.textSecondary }]} numberOfLines={1}>
        {name}
      </Text>
    </Pressable>
  );
}

function TicketStat({ value, label }: { value: string; label: string }) {
  const c = useColors();
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, { color: c.text }]}>{value}</Text>
      <Text variant="mono" tone="textSecondary" numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

function Countdown() {
  const now = useNow(1000);
  return (
    <View style={[styles.countdown, { borderColor: INK }]}>
      <Ionicons name="hourglass-outline" size={13} color={INK} />
      <Text style={styles.countLabel}>Next page in</Text>
      <RollingText text={formatCountdown(msUntilNextSpark(now))} height={16} style={styles.countText} />
      <Text style={styles.countLabel}>· {releaseTimeLocal()} your time</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inner: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl },
  header: { flexDirection: 'row', alignItems: 'flex-end', gap: Space.sm, marginBottom: Space.xl },
  square: { width: 40, height: 40, borderWidth: Stroke.bold, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  streak: { height: 40, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, borderWidth: Stroke.bold, borderRadius: Radius.md },
  streakText: { fontFamily: Fonts.display, fontSize: 22, color: INK },
  countdown: {
    marginTop: Space.lg,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    borderWidth: Stroke.line,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  countLabel: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: INK },
  countText: { fontFamily: Fonts.monoBold, fontSize: 13, color: INK },
  ticket: { flexDirection: 'row', borderWidth: Stroke.bold, borderRadius: Radius.md, marginTop: Space.xl, paddingVertical: Space.md },
  vr: { width: Stroke.line, marginVertical: 2 },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontFamily: Fonts.display, fontSize: 32, lineHeight: 34 },
  done: { borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.lg, gap: Space.md },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  stamp: { borderWidth: 2.5, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 4, transform: [{ rotate: '-6deg' }] },
  stampText: { fontFamily: Fonts.display, fontSize: 24, lineHeight: 26, color: INK, textTransform: 'uppercase', letterSpacing: 1 },
  rateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: Stroke.line, paddingTop: Space.md },
  carry: { borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.md, gap: Space.md, marginBottom: Space.lg },
  modeRow: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, marginTop: Space.lg },
  locked: { borderWidth: 1, borderStyle: 'dashed', borderRadius: Radius.md, padding: Space.md, gap: Space.md },
  rateLabel: { fontFamily: Fonts.monoBold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', color: INK },
  sticky: { position: 'absolute', top: 0, left: 0, right: 0, paddingBottom: 10, borderBottomWidth: Stroke.bold },
  stickyInner: { width: '100%', maxWidth: MaxWidth, alignSelf: 'center', paddingHorizontal: Space.xl, gap: 8 },
  stickyRow: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  stickyIcon: { width: 22, height: 22, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  segments: { flexDirection: 'row', gap: 4 },
  segWrap: { flex: 1, gap: 3 },
  seg: { height: 6, borderWidth: 1, borderRadius: 1, overflow: 'hidden' },
  segFill: { height: '100%' },
  segLabel: { fontFamily: Fonts.mono, fontSize: 8, letterSpacing: 0.5, textTransform: 'uppercase' },
});
