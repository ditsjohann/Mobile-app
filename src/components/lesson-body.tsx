import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring, ZoomIn } from 'react-native-reanimated';

import { Categories, Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import type { Lesson } from '@/data/types';
import { useColors } from '@/hooks/use-colors';
import { SOURCES } from '@/data/sources';
import { ActivityView } from './activities';
import { articleForLesson } from '@/data/articles';
import { router } from 'expo-router';
import { ExampleGallery } from './examples';
import { LessonFigure } from './figures';
import { Chapter } from './chapter';
import { Quiz } from './quiz';
import { Text } from './text';
import { TutorialVideo } from './video/tutorial-video';

export const CHAPTERS = ['Story', 'Lesson', 'Example', 'Practice', 'Quiz', 'Challenge'];
/** Quick mode: about two minutes. */
export const QUICK_CHAPTERS = ['Gist', 'Quiz', 'Challenge'];

/**
 * The full lesson in six chapters. The final chapter's content (completion
 * controls) is passed in as `finale`.
 */
export function LessonChapters({
  lesson,
  note,
  bestScore,
  onSaveNote,
  onShare,
  onQuizDone,
  onChapterY,
  finale,
  quick = false,
}: {
  quick?: boolean;
  lesson: Lesson;
  note?: string;
  bestScore?: number;
  onSaveNote: (text: string) => void;
  onShare?: (text: string) => Promise<void>;
  onQuizDone: (score: number) => void;
  onChapterY?: (index: number, y: number) => void;
  finale?: React.ReactNode;
}) {
  const c = useColors();
  const color = Categories[lesson.category].tint;
  return (
    <View>
      {quick ? (
        <>
      <Chapter n={1} title="The gist" color={color} onLayoutY={(y) => onChapterY?.(0, y)}>
        <Text variant="mono" tone="textSecondary">
          Quick mode · about 2 minutes · switch to Full lesson for the story, example and practice
        </Text>
        <TutorialVideo key={`qv-${lesson.id}`} lesson={lesson} />
        <Text variant="body" style={[styles.reading, styles.lead]}>
          {lesson.lesson[0]}
        </Text>
        {lesson.steps && <Steps key={lesson.id} steps={lesson.steps} color={color} />}
        <View style={[styles.sticky, { backgroundColor: c.accent, borderColor: c.line }]}>
          <View style={styles.stickyHead}>
            <Ionicons name="bulb" size={16} color={INK} />
            <Text style={styles.stickyLabel}>Did you know?</Text>
          </View>
          <Text variant="bodyMedium" tone="ink">
            {lesson.fact}
          </Text>
        </View>
      </Chapter>
        </>
      ) : (
        <>
      <Chapter n={1} title="Story" color={color} onLayoutY={(y) => onChapterY?.(0, y)}>
        <View style={[styles.story, { borderLeftColor: color }]}>
          <Text variant="heading" style={{ fontSize: 19 }}>
            {lesson.story.title}
          </Text>
          <Text variant="body" style={styles.reading}>
            {lesson.story.body}
          </Text>
        </View>
      </Chapter>

      <Chapter n={2} title="The lesson" color={color} onLayoutY={(y) => onChapterY?.(1, y)}>
        <TutorialVideo key={`v-${lesson.id}`} lesson={lesson} />
        {lesson.lesson.map((p, i) => (
          <Text key={i} variant="body" style={[styles.reading, i === 0 && styles.lead]}>
            {p}
          </Text>
        ))}
        <LessonFigure lessonId={lesson.id} color={color} />
        {lesson.steps && <Steps key={lesson.id} steps={lesson.steps} color={color} />}
        {lesson.deeper && <Deeper key={`d-${lesson.id}`} deeper={lesson.deeper} color={color} />}
      </Chapter>

      <Chapter n={3} title="Example" color={color} onLayoutY={(y) => onChapterY?.(2, y)}>
        <View style={[styles.example, { borderColor: c.line, backgroundColor: c.surface }]}>
          <Text variant="overline" tone="textSecondary">
            {lesson.example.title}
          </Text>
          <Text variant="body" style={[styles.reading, { marginTop: Space.sm }]}>
            {lesson.example.body}
          </Text>
        </View>
        <ExampleGallery key={`ex-${lesson.id}`} lessonId={lesson.id} color={color} />
        <JournalLink lessonId={lesson.id} color={color} />
        <View style={[styles.sticky, { backgroundColor: c.accent, borderColor: c.line }]}>
          <View style={styles.stickyHead}>
            <Ionicons name="bulb" size={16} color={INK} />
            <Text style={styles.stickyLabel}>Did you know?</Text>
          </View>
          <Text variant="bodyMedium" tone="ink">
            {lesson.fact}
          </Text>
        </View>
      </Chapter>

      <Chapter n={4} title="Practice" color={color} onLayoutY={(y) => onChapterY?.(3, y)}>
        <ActivityView activity={lesson.activity} color={color} note={note} onSaveNote={onSaveNote} onShare={onShare} />
      </Chapter>

        </>
      )}
      <Chapter n={quick ? 2 : 5} title="Quiz" color={color} onLayoutY={(y) => onChapterY?.(quick ? 1 : 4, y)}>
        <Quiz questions={lesson.quiz} color={color} best={bestScore} onFinish={onQuizDone} />
      </Chapter>

      <Chapter n={quick ? 3 : 6} title="Your challenge" color={color} onLayoutY={(y) => onChapterY?.(quick ? 2 : 5, y)}>
        <Text style={[styles.challenge, { color: c.text }]}>{lesson.challenge}</Text>
        {finale}
        {SOURCES[lesson.id] && (
          <View style={[styles.sources, { borderTopColor: c.border }]}>
            <Text variant="overline" tone="textSecondary">
              Sources & further reading
            </Text>
            {SOURCES[lesson.id].map((s) => (
              <Pressable
                key={s.url}
                accessibilityRole="link"
                accessibilityLabel={`${s.label}, opens Wikipedia`}
                onPress={() => Linking.openURL(s.url).catch(() => {})}
                style={({ pressed }) => [styles.source, { opacity: pressed ? 0.6 : 1 }]}>
                <Ionicons name="book-outline" size={15} color={c.text} />
                <Text variant="label" style={{ textDecorationLine: 'underline', flex: 1 }}>
                  {s.label}
                </Text>
                <Text variant="mono" tone="textMuted">
                  Wikipedia ↗
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </Chapter>
    </View>
  );
}

/** “From the Journal”: a longer illustrated article about this lesson, if there is one. */
function JournalLink({ lessonId, color }: { lessonId: string; color: string }) {
  const c = useColors();
  const article = articleForLesson(lessonId);
  if (!article) return null;
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/journal/[id]', params: { id: article.id } })}
      accessibilityRole="link"
      accessibilityLabel={`From the Journal: ${article.title}, ${article.minutes} minute read`}
      style={({ pressed }) => [styles.journal, { borderColor: c.line, backgroundColor: c.surface, transform: [{ translateX: pressed ? 2 : 0 }] }]}>
      <View style={[styles.deeperIcon, { backgroundColor: color, borderColor: c.line }]}>
        <Ionicons name="newspaper-outline" size={15} color={INK} />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="overline" tone="textSecondary">
          From the Journal · {article.minutes} min read
        </Text>
        <Text variant="label">{article.title}</Text>
      </View>
      <Ionicons name="arrow-forward" size={18} color={c.text} />
    </Pressable>
  );
}

/** Optional extra depth, collapsed by default. */
function Deeper({ deeper, color }: { deeper: { title: string; body: string[] }; color: string }) {
  const c = useColors();
  const [open, setOpen] = useState(false);
  return (
    <View style={[styles.deeper, { borderColor: c.line, backgroundColor: c.surface }]}>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`Go deeper: ${deeper.title}`}
        style={styles.deeperHead}>
        <View style={[styles.deeperIcon, { backgroundColor: color, borderColor: c.line }]}>
          <Ionicons name="layers-outline" size={15} color={INK} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="overline" tone="textSecondary">
            Go deeper
          </Text>
          <Text variant="label">{deeper.title}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={c.text} />
      </Pressable>
      {open && (
        <Animated.View entering={FadeInDown.duration(250)} style={{ gap: Space.md, marginTop: Space.md }}>
          {deeper.body.map((para, i) => (
            <Text key={i} variant="body" style={styles.reading}>
              {para}
            </Text>
          ))}
        </Animated.View>
      )}
    </View>
  );
}

function Steps({ steps, color }: { steps: string[]; color: string }) {
  const c = useColors();
  const [done, setDone] = useState<Set<number>>(new Set());
  const bar = useSharedValue(0);
  useEffect(() => {
    bar.value = withSpring(done.size / steps.length, { damping: 18 });
  }, [done, steps.length, bar]);
  const barStyle = useAnimatedStyle(() => ({ width: `${bar.value * 100}%` }));

  return (
    <View style={{ gap: Space.sm, marginTop: Space.sm }}>
      <View style={styles.stepsHead}>
        <Text variant="overline" tone="textSecondary">
          How to do it
        </Text>
        <Text variant="mono" tone="textSecondary">
          {done.size}/{steps.length} tried
        </Text>
      </View>
      <View style={[styles.track, { borderColor: c.line }]}>
        <Animated.View style={[styles.trackFill, { backgroundColor: color }, barStyle]} />
      </View>
      {steps.map((s, i) => {
        const on = done.has(i);
        return (
          <Pressable
            key={i}
            onPress={() => {
              if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              setDone((d) => {
                const n = new Set(d);
                if (n.has(i)) n.delete(i);
                else n.add(i);
                return n;
              });
            }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            style={({ pressed }) => [
              styles.step,
              { backgroundColor: c.surface, borderColor: on ? c.line : c.border, transform: [{ translateX: pressed ? 2 : 0 }] },
            ]}>
            <View style={[styles.check, { borderColor: c.line, backgroundColor: on ? color : 'transparent' }]}>
              {on ? (
                <Animated.View entering={ZoomIn.springify()}>
                  <Ionicons name="checkmark" size={15} color={INK} />
                </Animated.View>
              ) : (
                <Text style={[styles.stepNum, { color: c.text }]}>{i + 1}</Text>
              )}
            </View>
            <Text variant="body" style={{ flex: 1, opacity: on ? 0.55 : 1 }}>
              {s}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  reading: { fontSize: 17, lineHeight: 27 },
  lead: { fontFamily: Fonts.medium, fontSize: 18, lineHeight: 28 },
  story: { borderLeftWidth: 4, paddingLeft: Space.lg, gap: Space.sm },
  example: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.lg },
  sticky: { borderWidth: Stroke.line, borderRadius: Radius.sm, padding: Space.lg, gap: Space.sm, transform: [{ rotate: '-1deg' }], marginHorizontal: 4 },
  stickyHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  stickyLabel: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1.3, textTransform: 'uppercase', color: INK },
  stepsHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  track: { height: 8, borderWidth: Stroke.line, borderRadius: Radius.sm, overflow: 'hidden', marginBottom: Space.xs },
  trackFill: { height: '100%' },
  step: { flexDirection: 'row', gap: Space.md, alignItems: 'flex-start', borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md },
  check: { width: 26, height: 26, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  stepNum: { fontFamily: Fonts.monoBold, fontSize: 12 },
  challenge: { fontFamily: Fonts.display, fontSize: 34, lineHeight: 35, textTransform: 'uppercase' },
  journal: { flexDirection: 'row', alignItems: 'center', gap: Space.md, borderWidth: Stroke.bold, borderRadius: Radius.md, padding: Space.md },
  deeper: { borderWidth: Stroke.line, borderRadius: Radius.md, padding: Space.md, marginTop: Space.sm },
  deeperHead: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  deeperIcon: { width: 30, height: 30, borderWidth: Stroke.line, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  sources: { borderTopWidth: 1, paddingTop: Space.lg, marginTop: Space.lg, gap: Space.sm },
  source: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, paddingVertical: 4 },
});
