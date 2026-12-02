import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight, ZoomIn } from 'react-native-reanimated';

import { Categories, Fonts, INK, Radius, Space, Stroke } from '@/constants/theme';
import { CLIPS } from '@/data/clips';
import type { Lesson } from '@/data/types';
import { useApp } from '@/hooks/use-app';
import { Kip } from '../mascot';
import { Text } from '../text';
import { lerpPose, StickFigure, type Pose } from './stick-figure';

const PAPER = '#F3F3EE';
const DIM = 'rgba(243,243,238,0.55)';

type Scene =
  | { kind: 'title'; text: string; say: string; dur: number }
  | { kind: 'move'; text: string; say: string; dur: number; from: Pose; to: Pose; n: number; total: number }
  | { kind: 'step'; text: string; say: string; dur: number; n: number; total: number }
  | { kind: 'point'; text: string; say: string; dur: number; n: number; total: number }
  | { kind: 'fact'; text: string; say: string; dur: number }
  | { kind: 'challenge'; text: string; say: string; dur: number };

/** Roughly how long it takes to say something out loud. */
const durFor = (s: string) => Math.min(10, Math.max(3.2, s.split(/\s+/).length * 0.42 + 1.2));
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

/** Turns a lesson into a short narrated video: title, the moves or steps, a fact, the challenge. */
export function buildScenes(lesson: Lesson): Scene[] {
  const out: Scene[] = [];
  const intro = `${lesson.title}. ${lesson.hook}`;
  out.push({ kind: 'title', text: lesson.hook, say: intro, dur: durFor(intro) + 0.5 });
  const clip = CLIPS[lesson.id];
  if (clip) {
    clip.frames.forEach((f, i) =>
      out.push({ kind: 'move', text: f.say, say: f.say, dur: Math.max(3.4, durFor(f.say)), from: clip.frames[Math.max(0, i - 1)].pose, to: f.pose, n: i + 1, total: clip.frames.length }),
    );
  } else if (lesson.steps?.length) {
    const steps = lesson.steps.slice(0, 6);
    steps.forEach((s, i) => out.push({ kind: 'step', text: s, say: s, dur: durFor(s), n: i + 1, total: steps.length }));
  } else {
    const points = lesson.lesson.slice(0, 3);
    points.forEach((p, i) => {
      const s = firstSentence(p);
      out.push({ kind: 'point', text: s, say: s, dur: durFor(s), n: i + 1, total: points.length });
    });
  }
  out.push({ kind: 'fact', text: lesson.fact, say: `Did you know? ${lesson.fact}`, dur: durFor(lesson.fact) + 1 });
  out.push({ kind: 'challenge', text: lesson.challenge, say: `Your challenge: ${lesson.challenge}`, dur: durFor(lesson.challenge) + 1 });
  return out;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * A short animated tutorial for any lesson, drawn live (no video files):
 * narrated with the phone's text-to-speech, with captions, chapters and replay.
 */
export function TutorialVideo({ lesson }: { lesson: Lesson }) {
  const app = useApp();
  const tint = Categories[lesson.category].tint;
  const scenes = useMemo(() => buildScenes(lesson), [lesson]);
  const starts = useMemo(() => scenes.reduce<number[]>((a, s, i) => [...a, i ? a[i - 1] + scenes[i - 1].dur : 0], []), [scenes]);
  const total = scenes.reduce((s, x) => s + x.dur, 0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  // Narration follows the app's Sounds setting until you flip it here.
  const [voiceChoice, setVoice] = useState<boolean | null>(null);
  const voice = voiceChoice ?? app.settings.sound;
  const ended = t >= total;
  const index = Math.min(scenes.length - 1, Math.max(0, starts.findLastIndex((s) => s <= t)));
  const scene = scenes[index];
  const local = Math.min(1, (t - starts[index]) / scene.dur);

  // The clock: 20 ticks a second while playing.
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setT((x) => {
        const next = x + 0.05;
        if (next >= total) setPlaying(false);
        return Math.min(total, next);
      });
    }, 50);
    return () => clearInterval(id);
  }, [playing, total]);

  // Narrate each scene as it starts.
  useEffect(() => {
    if (!playing || !voice) return;
    Speech.stop();
    Speech.speak(scenes[index].say, { rate: 1, pitch: 1.05 });
  }, [index, playing, voice, scenes]);
  useEffect(() => () => void Speech.stop(), []);

  const seek = (i: number) => {
    Speech.stop();
    setT(starts[Math.max(0, Math.min(scenes.length - 1, i))] + 0.001);
  };
  const toggle = () => {
    if (ended) {
      setT(0);
      setPlaying(true);
      return;
    }
    if (playing) Speech.stop();
    setStarted(true);
    setPlaying((p) => !p);
  };

  return (
    <View style={[styles.player, { borderColor: INK }]}>
      <View style={styles.screen}>
      <Pressable onPress={toggle} accessibilityRole="button" accessibilityLabel={playing ? 'Pause tutorial video' : ended ? 'Replay tutorial video' : 'Play tutorial video'} style={StyleSheet.absoluteFill}>
        {!started ? (
          <Poster lesson={lesson} tint={tint} total={total} />
        ) : ended ? (
          <Animated.View entering={FadeIn} style={styles.center}>
            <Kip size={70} mood="happy" />
            <Text style={[styles.big, { color: PAPER }]}>That’s the gist!</Text>
            <View style={[styles.pill, { backgroundColor: tint }]}>
              <Ionicons name="refresh" size={14} color={INK} />
              <Text style={styles.pillText}>Watch again</Text>
            </View>
          </Animated.View>
        ) : (
          <SceneView key={index} scene={scene} p={local} tint={tint} lesson={lesson} />
        )}
        {started && !ended && !playing && (
          <View style={styles.pausedBadge} pointerEvents="none">
            <Ionicons name="play" size={30} color={INK} />
          </View>
        )}
      </Pressable>
      </View>

      <View style={styles.segments}>
        {scenes.map((s, i) => (
          <Pressable key={i} onPress={() => seek(i)} accessibilityRole="button" accessibilityLabel={`Go to part ${i + 1} of ${scenes.length}`} hitSlop={{ top: 8, bottom: 8 }} style={[styles.seg, { flex: s.dur }]}>
            <View style={[styles.segFill, { width: `${i < index || ended ? 100 : i === index ? local * 100 : 0}%`, backgroundColor: tint }]} />
          </Pressable>
        ))}
      </View>

      <View style={styles.controls}>
        <Ctrl icon="play-skip-back" label="Previous part" onPress={() => seek(local < 0.15 ? index - 1 : index)} />
        <Ctrl icon={playing ? 'pause' : ended ? 'refresh' : 'play'} label={playing ? 'Pause' : ended ? 'Replay' : 'Play'} onPress={toggle} main tint={tint} />
        <Ctrl icon="play-skip-forward" label="Next part" onPress={() => seek(index + 1)} />
        <Text style={styles.time}>
          {clock(Math.min(t, total))} / {clock(total)}
        </Text>
        <View style={{ flex: 1 }} />
        <Ctrl
          icon={voice ? 'volume-high' : 'volume-mute'}
          label={voice ? 'Turn narration off' : 'Turn narration on'}
          onPress={() => {
            if (voice) Speech.stop();
            setVoice(!voice);
          }}
        />
      </View>
    </View>
  );
}

function Ctrl({ icon, label, onPress, main, tint }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void; main?: boolean; tint?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} hitSlop={6} style={[styles.ctrl, main && { backgroundColor: tint, borderColor: PAPER }]}>
      <Ionicons name={icon} size={main ? 18 : 16} color={main ? INK : PAPER} />
    </Pressable>
  );
}

function Poster({ lesson, tint, total }: { lesson: Lesson; tint: string; total: number }) {
  const cat = Categories[lesson.category];
  return (
    <View style={styles.posterWrap}>
      <View style={[styles.posterStripe, { backgroundColor: tint }]} />
      <View style={styles.posterBody}>
        <Text style={[styles.over, { color: DIM }]}>
          Tutorial · {cat.label}
          {lesson.genre ? ` · ${lesson.genre}` : ''}
        </Text>
        <Text style={[styles.posterTitle, { color: PAPER }]} numberOfLines={3}>
          {lesson.title}
        </Text>
        <View style={styles.posterRow}>
          <View style={[styles.playBig, { backgroundColor: tint }]}>
            <Ionicons name="play" size={26} color={INK} />
          </View>
          <Text style={[styles.mono, { color: PAPER }]}>Watch · {clock(total)}</Text>
        </View>
      </View>
      <View style={styles.posterKip}>
        <Kip size={64} mood="wow" />
      </View>
    </View>
  );
}

/** A big, faint topic icon that drifts in behind text scenes. */
function Watermark({ lesson, tint }: { lesson: Lesson; tint: string }) {
  return (
    <Animated.View entering={FadeIn.duration(900)} pointerEvents="none" style={styles.watermark}>
      <Ionicons name={Categories[lesson.category].icon} size={150} color={tint} />
    </Animated.View>
  );
}

/** Words appear one by one over the first 60% of the scene. */
function Typed({ text, p, style }: { text: string; p: number; style: object }) {
  const words = text.split(' ');
  const shown = Math.max(1, Math.ceil(Math.min(1, p / 0.6) * words.length));
  return (
    <Text style={style}>
      {words.slice(0, shown).join(' ')}
      <Text style={[style, { opacity: 0 }]}>{shown < words.length ? ` ${words.slice(shown).join(' ')}` : ''}</Text>
    </Text>
  );
}

function SceneView({ scene, p, tint, lesson }: { scene: Scene; p: number; tint: string; lesson: Lesson }) {
  switch (scene.kind) {
    case 'title':
      return (
        <View style={styles.pad}>
          <Animated.View entering={FadeInDown.duration(400)} style={[styles.pill, { backgroundColor: tint, alignSelf: 'flex-start' }]}>
            <Ionicons name={Categories[lesson.category].icon} size={13} color={INK} />
            <Text style={styles.pillText}>{lesson.genre ?? Categories[lesson.category].label}</Text>
          </Animated.View>
          <Animated.Text entering={FadeInDown.delay(150).duration(450)} style={[styles.titleText, { color: PAPER }]} numberOfLines={3}>
            {lesson.title}
          </Animated.Text>
          <Typed text={scene.text} p={p} style={[styles.body, { color: DIM }]} />
        </View>
      );
    case 'move': {
      const pose = lerpPose(scene.from, scene.to, ease(Math.min(1, p / 0.45)));
      return (
        <View style={styles.moveWrap}>
          <View style={styles.moveFig}>
            <StickFigure pose={pose} color={tint} ink={PAPER} />
          </View>
          <View style={styles.caption}>
            <Text style={[styles.counter, { color: tint }]}>
              {scene.n}/{scene.total}
            </Text>
            <Text style={[styles.capText, { color: PAPER }]}>{scene.text}</Text>
          </View>
        </View>
      );
    }
    case 'step':
      return (
        <View style={styles.pad}>
          <Watermark lesson={lesson} tint={tint} />
          <Animated.Text entering={ZoomIn.springify().damping(12)} style={[styles.stepNum, { color: tint }]}>
            {String(scene.n).padStart(2, '0')}
          </Animated.Text>
          <Typed text={scene.text} p={p} style={[styles.stepText, { color: PAPER }]} />
          <View style={styles.dots}>
            {Array.from({ length: scene.total }, (_, i) => (
              <View key={i} style={[styles.dot, { backgroundColor: i < scene.n ? tint : 'rgba(243,243,238,0.2)' }]} />
            ))}
          </View>
        </View>
      );
    case 'point':
      return (
        <View style={styles.pad}>
          <Watermark lesson={lesson} tint={tint} />
          <Text style={[styles.over, { color: tint }]}>
            Key idea {scene.n}/{scene.total}
          </Text>
          <Animated.View entering={FadeInRight.duration(400)} style={[styles.bar, { backgroundColor: tint, width: `${Math.min(100, p * 160)}%` }]} />
          <Typed text={scene.text} p={p} style={[styles.stepText, { color: PAPER }]} />
        </View>
      );
    case 'fact':
      return (
        <View style={[styles.pad, styles.centerJ]}>
          <Animated.View entering={ZoomIn.springify().damping(14)} style={[styles.sticky, { transform: [{ rotate: '-2deg' }] }]}>
            <View style={styles.stickyHead}>
              <Ionicons name="bulb" size={15} color={INK} />
              <Text style={styles.pillText}>Did you know?</Text>
            </View>
            <Text style={styles.stickyText} numberOfLines={6}>
              {scene.text}
            </Text>
          </Animated.View>
        </View>
      );
    case 'challenge':
      return (
        <View style={[styles.pad, styles.challengeRow]}>
          <Animated.View entering={ZoomIn.springify().damping(12)}>
            <Kip size={64} mood="happy" />
          </Animated.View>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={[styles.over, { color: tint }]}>Your challenge</Text>
            <Typed text={scene.text} p={p} style={[styles.capText, { color: PAPER }]} />
          </View>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  player: { borderWidth: Stroke.bold, borderRadius: Radius.md, overflow: 'hidden', backgroundColor: INK },
  screen: { width: '100%', aspectRatio: 16 / 11, overflow: 'hidden' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Space.sm },
  centerJ: { justifyContent: 'center' },
  big: { fontFamily: Fonts.display, fontSize: 30, letterSpacing: 0.5, textTransform: 'uppercase' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 4, borderRadius: Radius.sm },
  pillText: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: INK },
  pausedBadge: { position: 'absolute', alignSelf: 'center', top: '40%', width: 56, height: 56, borderRadius: Radius.md, backgroundColor: PAPER, alignItems: 'center', justifyContent: 'center' },
  segments: { flexDirection: 'row', gap: 3, paddingHorizontal: Space.md, paddingTop: Space.sm },
  seg: { height: 5, backgroundColor: 'rgba(243,243,238,0.18)', borderRadius: 1, overflow: 'hidden' },
  segFill: { height: '100%' },
  controls: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, padding: Space.md },
  ctrl: { width: 34, height: 34, borderRadius: Radius.sm, borderWidth: 1, borderColor: 'rgba(243,243,238,0.35)', alignItems: 'center', justifyContent: 'center' },
  time: { fontFamily: Fonts.mono, fontSize: 12, color: DIM, marginLeft: 4 },
  posterWrap: { flex: 1, flexDirection: 'row' },
  posterStripe: { width: 10 },
  posterBody: { flex: 1, padding: Space.lg, justifyContent: 'space-between' },
  posterTitle: { fontFamily: Fonts.display, fontSize: 34, lineHeight: 34, textTransform: 'uppercase' },
  posterRow: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  posterKip: { position: 'absolute', right: Space.lg, top: Space.lg },
  playBig: { width: 54, height: 54, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center', borderWidth: Stroke.bold, borderColor: PAPER },
  over: { fontFamily: Fonts.monoBold, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' },
  mono: { fontFamily: Fonts.monoBold, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' },
  pad: { flex: 1, padding: Space.lg, gap: Space.md },
  titleText: { fontFamily: Fonts.display, fontSize: 36, lineHeight: 36, textTransform: 'uppercase' },
  body: { fontFamily: Fonts.medium, fontSize: 16, lineHeight: 23 },
  moveWrap: { flex: 1 },
  moveFig: { flex: 1, paddingHorizontal: Space.xl, paddingTop: Space.sm },
  caption: { flexDirection: 'row', gap: Space.sm, alignItems: 'flex-start', paddingHorizontal: Space.lg, paddingBottom: Space.md, minHeight: 54 },
  counter: { fontFamily: Fonts.monoBold, fontSize: 13, marginTop: 2 },
  capText: { flex: 1, fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 22 },
  stepNum: { fontFamily: Fonts.display, fontSize: 64, lineHeight: 60 },
  stepText: { fontFamily: Fonts.semibold, fontSize: 19, lineHeight: 26 },
  watermark: { position: 'absolute', right: -18, bottom: -24, opacity: 0.14, transform: [{ rotate: '-12deg' }] },
  dots: { flexDirection: 'row', gap: 5, marginTop: 'auto' },
  dot: { width: 18, height: 4, borderRadius: 1 },
  bar: { height: 6, borderRadius: 1 },
  sticky: { backgroundColor: '#FFD21F', padding: Space.lg, borderRadius: Radius.sm, gap: Space.sm, borderWidth: Stroke.bold, borderColor: PAPER },
  stickyHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  stickyText: { fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 22, color: INK },
  challengeRow: { flexDirection: 'row', alignItems: 'center', gap: Space.lg },
});
