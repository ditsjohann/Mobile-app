import type { ReactNode } from 'react';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import { Fonts, MaxWidth, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

interface Ctx {
  ink: string;
  muted: string;
  paper: string;
  soft: string;
  color: string;
  text: (x: number, y: number, t: string, o?: { anchor?: 'start' | 'middle' | 'end'; size?: number; fill?: string; bold?: boolean }) => ReactNode;
}

export interface ExampleArt {
  title: string;
  caption: string;
  /** viewBox height; width is always 300 */
  h: number;
  draw: (k: Ctx) => ReactNode;
}

// ---------- Creativity: example pictures ----------

const egg = 'M150 22 C205 22 222 80 218 120 C214 170 186 206 150 206 C114 206 86 170 82 120 C78 80 95 22 150 22 Z';

export const EXAMPLES: Record<string, ExampleArt[]> = {
  'face-proportions': [
    {
      title: 'Step 1 · The guidelines',
      caption: 'An egg, then one line halfway down for the eyes, halfway again for the nose, a third of the way on for the mouth.',
      h: 230,
      draw: (k) => (
        <G>
          <Path d={egg} fill={k.paper} stroke={k.ink} strokeWidth={2.5} />
          <Line x1={150} y1={22} x2={150} y2={206} stroke={k.muted} strokeWidth={1} strokeDasharray="4 4" />
          {[
            [114, 'EYES · ½'],
            [160, 'NOSE'],
            [176, 'MOUTH'],
          ].map(([y, t]) => (
            <G key={t as string}>
              <Line x1={70} y1={y as number} x2={232} y2={y as number} stroke={k.color} strokeWidth={2} />
              {k.text(238, (y as number) + 3, t as string, { anchor: 'start' })}
            </G>
          ))}
          {k.text(60, 26, 'TOP', { anchor: 'end', fill: k.muted })}
          {k.text(60, 209, 'CHIN', { anchor: 'end', fill: k.muted })}
        </G>
      ),
    },
    {
      title: 'Step 2 · Features on the lines',
      caption: 'Eyes on the eye line, one eye-width apart. Ears sit between the eye line and the bottom of the nose.',
      h: 230,
      draw: (k) => (
        <G>
          <Path d="M88 70 C90 30 210 30 212 70 C214 52 196 20 150 18 C104 20 86 52 88 70 Z" fill={k.ink} />
          <Path d={egg} fill="none" stroke={k.ink} strokeWidth={2.5} />
          {[114, 160, 176].map((y) => (
            <Line key={y} x1={82} y1={y} x2={218} y2={y} stroke={k.color} strokeWidth={1} strokeDasharray="3 3" />
          ))}
          <Ellipse cx={122} cy={114} rx={14} ry={7} fill={k.paper} stroke={k.ink} strokeWidth={2} />
          <Ellipse cx={178} cy={114} rx={14} ry={7} fill={k.paper} stroke={k.ink} strokeWidth={2} />
          <Circle cx={122} cy={114} r={4} fill={k.ink} />
          <Circle cx={178} cy={114} r={4} fill={k.ink} />
          <Path d="M108 100 q14 -8 28 0 M164 100 q14 -8 28 0" stroke={k.ink} strokeWidth={2.5} fill="none" />
          <Path d="M150 118 L144 156 Q150 162 158 156" stroke={k.ink} strokeWidth={2} fill="none" />
          <Path d="M132 178 Q150 190 168 178" stroke={k.ink} strokeWidth={2.5} fill="none" />
          <Path d="M82 112 q-12 4 -8 24 q3 18 10 22" stroke={k.ink} strokeWidth={2} fill="none" />
          <Path d="M218 112 q12 4 8 24 q-3 18 -10 22" stroke={k.ink} strokeWidth={2} fill="none" />
          <Line x1={136} y1={128} x2={164} y2={128} stroke={k.color} strokeWidth={2} />
          {k.text(150, 140, '1 EYE', { size: 7 })}
        </G>
      ),
    },
    {
      title: 'The common mistake',
      caption: 'Left: eyes too high, a tiny forehead. Right: eyes halfway down. Same features, only the eye line moved.',
      h: 200,
      draw: (k) => {
        const face = (cx: number, eyeY: number, label: string, ok: boolean) => (
          <G>
            <Ellipse cx={cx} cy={100} rx={56} ry={76} fill={k.paper} stroke={k.ink} strokeWidth={2.5} />
            <Circle cx={cx - 20} cy={eyeY} r={6} fill={k.ink} />
            <Circle cx={cx + 20} cy={eyeY} r={6} fill={k.ink} />
            <Path d={`M${cx} ${eyeY + 8} l-5 ${ok ? 30 : 22} h10`} stroke={k.ink} strokeWidth={2} fill="none" />
            <Path d={`M${cx - 16} ${ok ? 146 : eyeY + 46} q16 10 32 0`} stroke={k.ink} strokeWidth={2.5} fill="none" />
            <Line x1={cx - 62} y1={100} x2={cx + 62} y2={100} stroke={k.color} strokeWidth={1.5} strokeDasharray="4 3" />
            {k.text(cx, 194, label, { fill: ok ? k.ink : k.muted })}
          </G>
        );
        return (
          <G>
            {face(80, 66, '✗ EYES TOO HIGH', false)}
            {face(220, 100, '✓ EYES HALFWAY', true)}
          </G>
        );
      },
    },
    {
      title: 'Child vs adult',
      caption: 'A child’s eyes sit below the halfway line and the face is smaller under a big cranium. Part of why children look young.',
      h: 200,
      draw: (k) => (
        <G>
          <Circle cx={80} cy={100} r={66} fill={k.paper} stroke={k.ink} strokeWidth={2.5} />
          <Circle cx={60} cy={116} r={7} fill={k.ink} />
          <Circle cx={100} cy={116} r={7} fill={k.ink} />
          <Path d="M72 146 q8 6 16 0" stroke={k.ink} strokeWidth={2.5} fill="none" />
          <Line x1={10} y1={100} x2={150} y2={100} stroke={k.color} strokeWidth={1.5} strokeDasharray="4 3" />
          <Ellipse cx={220} cy={100} rx={54} ry={78} fill={k.paper} stroke={k.ink} strokeWidth={2.5} />
          <Circle cx={200} cy={100} r={6} fill={k.ink} />
          <Circle cx={240} cy={100} r={6} fill={k.ink} />
          <Path d="M204 148 q16 10 32 0" stroke={k.ink} strokeWidth={2.5} fill="none" />
          <Line x1={160} y1={100} x2={290} y2={100} stroke={k.color} strokeWidth={1.5} strokeDasharray="4 3" />
          {k.text(80, 194, 'CHILD')}
          {k.text(220, 194, 'ADULT')}
        </G>
      ),
    },
  ],
  'blind-contour': [
    {
      title: 'A blind contour of a hand',
      caption: 'Drawn without looking at the paper. Wobbly, overlapping, alive. That’s exactly what it should look like.',
      h: 210,
      draw: (k) => (
        <Path
          d="M70 200 C72 160 60 140 58 110 C56 92 70 88 76 104 L84 128 C86 90 78 50 84 36 C92 22 104 34 104 50 L108 112 C110 70 110 26 122 20 C136 16 136 40 136 60 L136 112 C140 74 146 42 158 40 C172 40 170 62 168 82 L164 124 C172 100 184 84 196 88 C210 94 200 116 190 132 C176 156 170 174 160 202 M104 112 C112 118 120 116 126 112 M144 124 q8 4 14 0 M90 160 C110 168 130 166 150 158"
          stroke={k.ink}
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
        />
      ),
    },
    {
      title: 'Modified contour',
      caption: 'Same hand, glancing at the paper now and then. The careful looking stays; the proportions improve.',
      h: 210,
      draw: (k) => (
        <G>
          <Path
            d="M88 200 L86 150 L70 108 C66 96 78 92 84 102 L96 126 L96 44 C96 34 110 34 110 44 L112 108 L114 30 C114 20 128 20 128 30 L130 108 L134 40 C134 30 148 30 148 40 L148 112 L156 62 C158 52 172 54 170 64 L166 136 C164 164 156 180 152 200"
            stroke={k.ink}
            strokeWidth={2.5}
            fill={k.soft}
            strokeLinejoin="round"
          />
          <Path d="M112 108 q8 4 18 0 M96 126 q6 4 14 2" stroke={k.ink} strokeWidth={1.5} fill="none" />
        </G>
      ),
    },
  ],
  'six-word-story': [
    {
      title: 'Three six-word stories',
      caption: 'Each one hints at a much bigger story. What’s left out does the work.',
      h: 200,
      draw: (k) =>
        ['Packed the boxes. Left the key.', 'Lost my phone. Found my friends.', 'Second date. Same table. Fifty years.'].map((s, i) => (
          <G key={s}>
            <Rect x={20 + i * 6} y={14 + i * 62} width={260} height={50} fill={i === 1 ? k.color : k.paper} stroke={k.ink} strokeWidth={2} />
            {k.text(150 + i * 6, 44 + i * 62, s, { size: 12, bold: true })}
          </G>
        )),
    },
    {
      title: 'Count the words',
      caption: 'Exactly six. Contractions count as one word, punctuation is free.',
      h: 120,
      draw: (k) => (
        <G>
          {['Second', 'date.', 'Same', 'table.', 'Fifty', 'years.'].map((w, i) => (
            <G key={i}>
              <Rect x={8 + i * 48} y={36} width={44} height={36} fill={k.paper} stroke={k.ink} strokeWidth={1.5} />
              {k.text(30 + i * 48, 58, w.toUpperCase(), { size: 8 })}
              {k.text(30 + i * 48, 26, String(i + 1), { fill: k.color, bold: true, size: 12 })}
            </G>
          ))}
          {k.text(150, 100, '= 6 WORDS ✓', { bold: true })}
        </G>
      ),
    },
  ],
  'complementary-colors': [
    {
      title: 'The three classic pairs',
      caption: 'Opposite each other on the painter’s colour wheel. Side by side, each makes the other look brighter.',
      h: 150,
      draw: (k) =>
        [
          ['#E53935', '#43A047', 'RED / GREEN'],
          ['#1E88E5', '#FB8C00', 'BLUE / ORANGE'],
          ['#FDD835', '#8E24AA', 'YELLOW / PURPLE'],
        ].map(([a, b, t], i) => (
          <G key={t}>
            <Rect x={14 + i * 96} y={16} width={42} height={90} fill={a} stroke={k.ink} strokeWidth={1.5} />
            <Rect x={56 + i * 96} y={16} width={42} height={90} fill={b} stroke={k.ink} strokeWidth={1.5} />
            {k.text(56 + i * 96, 128, t, { size: 8 })}
          </G>
        )),
    },
    {
      title: 'In a poster',
      caption: 'An orange sun on a blue sky. The contrast pulls your eye straight to the sun.',
      h: 200,
      draw: (k) => (
        <G>
          <Rect x={40} y={10} width={220} height={180} fill="#1E5FB4" stroke={k.ink} strokeWidth={2.5} />
          <Circle cx={150} cy={80} r={38} fill="#FB8C00" />
          <Path d="M40 150 Q100 120 150 148 T260 140 L260 190 L40 190 Z" fill="#0D3B78" />
        </G>
      ),
    },
  ],
  haiku: [
    {
      title: 'Five, seven, five',
      caption: 'An original haiku with its syllables marked. A season word (“frost”) and a cut (the dash) between two images.',
      h: 170,
      draw: (k) => {
        const lines: [string, number][] = [
          ['first frost on the bench', 5],
          ['the old man’s scarf still folded', 7],
          ['where he used to sit', 5],
        ];
        return (
          <G>
            {lines.map(([t, n], i) => (
              <G key={t}>
                {k.text(20, 36 + i * 50, t, { anchor: 'start', size: 13, bold: i === 0 })}
                {Array.from({ length: n }, (_, j) => (
                  <Rect key={j} x={20 + j * 14} y={46 + i * 50} width={10} height={6} fill={k.color} />
                ))}
                {k.text(280, 52 + i * 50, String(n), { anchor: 'end', fill: k.muted, bold: true })}
              </G>
            ))}
          </G>
        );
      },
    },
  ],
  'rule-of-thirds': [
    {
      title: 'Centred vs thirds',
      caption: 'The same tree. In the middle it feels static; on a third, with the horizon low, the picture breathes.',
      h: 170,
      draw: (k) => {
        const frame = (x: number, treeX: number, horizon: number, label: string) => (
          <G>
            <Rect x={x} y={10} width={130} height={130} fill={k.paper} stroke={k.ink} strokeWidth={2} />
            <Rect x={x + 1} y={horizon} width={128} height={139 - horizon} fill={k.color} />
            <Line x1={treeX} y1={horizon} x2={treeX} y2={horizon - 30} stroke={k.ink} strokeWidth={4} />
            <Circle cx={treeX} cy={horizon - 40} r={16} fill={k.ink} />
            {[1, 2].map((i) => (
              <G key={i}>
                <Line x1={x + (130 * i) / 3} y1={10} x2={x + (130 * i) / 3} y2={140} stroke={k.muted} strokeWidth={1} strokeDasharray="3 3" />
                <Line x1={x} y1={10 + (130 * i) / 3} x2={x + 130} y2={10 + (130 * i) / 3} stroke={k.muted} strokeWidth={1} strokeDasharray="3 3" />
              </G>
            ))}
            {k.text(x + 65, 160, label)}
          </G>
        );
        return (
          <G>
            {frame(12, 77, 75, 'CENTRED')}
            {frame(158, 158 + 87, 97, 'ON A THIRD')}
          </G>
        );
      },
    },
  ],
  'one-point-perspective': [
    {
      title: 'A road to the horizon',
      caption: 'Both road edges and the dashed centre line meet at one vanishing point.',
      h: 180,
      draw: (k) => (
        <G>
          <Rect x={10} y={10} width={280} height={160} fill={k.paper} stroke={k.ink} strokeWidth={2} />
          <Line x1={10} y1={70} x2={290} y2={70} stroke={k.ink} strokeWidth={1.5} />
          <Polygon points="150,70 40,170 260,170" fill={k.soft} stroke={k.ink} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => {
            const y1 = 80 + i * i * 7 + i * 10;
            const y2 = y1 + 4 + i * 4;
            return <Line key={i} x1={150} y1={y1} x2={150} y2={y2} stroke={k.color} strokeWidth={2 + i} />;
          })}
          {[0, 1, 2].map((i) => (
            <Line key={i} x1={60 - i * 14} y1={150 - i * 30} x2={60 - i * 14} y2={150 - i * 30 - 40 + i * 12} stroke={k.ink} strokeWidth={3 - i * 0.6} />
          ))}
          <Circle cx={150} cy={70} r={4} fill={k.color} stroke={k.ink} />
        </G>
      ),
    },
    {
      title: 'Inside a room',
      caption: 'Draw the back wall as a rectangle, then join its corners to the frame corners. Every receding line aims at the vanishing point.',
      h: 180,
      draw: (k) => (
        <G>
          <Rect x={10} y={10} width={280} height={160} fill={k.paper} stroke={k.ink} strokeWidth={2} />
          <Rect x={110} y={60} width={80} height={60} fill={k.soft} stroke={k.ink} strokeWidth={2} />
          {[
            [10, 10, 110, 60],
            [290, 10, 190, 60],
            [10, 170, 110, 120],
            [290, 170, 190, 120],
          ].map(([a, b, cc, d], i) => (
            <Line key={i} x1={a} y1={b} x2={cc} y2={d} stroke={k.ink} strokeWidth={2} />
          ))}
          <Rect x={136} y={78} width={28} height={42} fill={k.color} stroke={k.ink} strokeWidth={1.5} />
          <Circle cx={150} cy={90} r={3} fill={k.ink} />
          {k.text(150, 52, 'VP', { size: 8, fill: k.muted })}
        </G>
      ),
    },
  ],
  limerick: [
    {
      title: 'The AABBA rhyme scheme',
      caption: 'An original limerick. Lines 1, 2 and 5 rhyme and are long; lines 3 and 4 are short and rhyme with each other.',
      h: 190,
      draw: (k) => {
        const lines: [string, 'A' | 'B'][] = [
          ['A baker who lived down in Bude', 'A'],
          ['Once sculpted a swan out of food.', 'A'],
          ['It looked rather grand,', 'B'],
          ['Till it melted in hand,', 'B'],
          ['And the guests found it frankly quite rude.', 'A'],
        ];
        return lines.map(([t, r], i) => (
          <G key={t}>
            <Rect x={12} y={14 + i * 34} width={22} height={22} fill={r === 'A' ? k.color : k.paper} stroke={k.ink} strokeWidth={1.5} />
            {k.text(23, 29 + i * 34, r, { bold: true })}
            {k.text(r === 'B' ? 60 : 44, 30 + i * 34, t, { anchor: 'start', size: 11 })}
          </G>
        ));
      },
    },
  ],
  'yes-and': [
    {
      title: '“No, but” vs “Yes, and”',
      caption: 'Blocking stops the scene. Accepting an idea and adding one keeps it growing.',
      h: 220,
      draw: (k) => {
        const bubble = (x: number, y: number, t: string, fill: string) => (
          <G>
            <Rect x={x} y={y} width={128} height={34} fill={fill} stroke={k.ink} strokeWidth={1.5} />
            {k.text(x + 64, y + 21, t, { size: 9 })}
          </G>
        );
        return (
          <G>
            {k.text(78, 20, 'BLOCKING', { fill: k.muted, bold: true })}
            {bubble(14, 30, 'Let’s open a café on Mars!', k.paper)}
            {bubble(14, 76, 'No, there’s no air there.', k.paper)}
            {k.text(78, 136, '… scene over.', { fill: k.muted })}
            {k.text(222, 20, 'YES, AND', { bold: true })}
            {bubble(158, 30, 'Let’s open a café on Mars!', k.paper)}
            {bubble(158, 76, 'Yes, and we serve moon cake!', k.color)}
            {bubble(158, 122, 'Yes, and robots are waiters!', k.paper)}
            {bubble(158, 168, 'Yes, and one wants a raise!', k.color)}
          </G>
        );
      },
    },
  ],
  'color-mixing': [
    {
      title: 'Primaries make secondaries',
      caption: 'In paint: red + yellow = orange, yellow + blue = green, blue + red = purple.',
      h: 190,
      draw: (k) => (
        <G>
          <Circle cx={120} cy={74} r={52} fill="#E53935" opacity={0.85} />
          <Circle cx={180} cy={74} r={52} fill="#FDD835" opacity={0.85} />
          <Circle cx={150} cy={122} r={52} fill="#1E88E5" opacity={0.85} />
          {k.text(98, 60, 'RED', { size: 8, fill: '#111110' })}
          {k.text(204, 60, 'YELLOW', { size: 8, fill: '#111110' })}
          {k.text(150, 160, 'BLUE', { size: 8, fill: '#111110' })}
          {k.text(40, 30, 'PAINT', { anchor: 'start', fill: k.muted, bold: true })}
        </G>
      ),
    },
    {
      title: 'Tints and shades',
      caption: 'Add white for a tint, black for a shade. One colour gives you a whole range.',
      h: 120,
      draw: (k) => (
        <G>
          {['#0D3B78', '#155AA8', '#1E88E5', '#64A9EE', '#A9CCF4', '#E3EEFB'].map((f, i) => (
            <Rect key={f} x={12 + i * 46} y={20} width={46} height={56} fill={f} stroke={k.ink} strokeWidth={1.5} />
          ))}
          {k.text(20, 96, '← + BLACK (SHADES)', { anchor: 'start', size: 8 })}
          {k.text(288, 96, '+ WHITE (TINTS) →', { anchor: 'end', size: 8 })}
        </G>
      ),
    },
  ],
  'story-spine': [
    {
      title: 'The story spine',
      caption: 'Seven prompts that carry any story from setup to ending. Filled in here with a tiny tale.',
      h: 260,
      draw: (k) => {
        const rows = [
          ['Once upon a time…', 'a lighthouse keeper lived alone.'],
          ['Every day…', 'she lit the lamp at dusk.'],
          ['Until one day…', 'the bulb burned out in a storm.'],
          ['Because of that…', 'she lit every candle she owned.'],
          ['Because of that…', 'a lost boat found the harbour.'],
          ['Until finally…', 'the crew climbed up to thank her.'],
          ['Ever since then…', 'she has dinner guests on Sundays.'],
        ];
        return (
          <G>
            <Line x1={24} y1={20} x2={24} y2={244} stroke={k.ink} strokeWidth={3} />
            {rows.map(([a, b], i) => (
              <G key={i}>
                <Circle cx={24} cy={22 + i * 36} r={7} fill={i === 2 || i === 5 ? k.color : k.paper} stroke={k.ink} strokeWidth={2} />
                {k.text(40, 20 + i * 36, a.toUpperCase(), { anchor: 'start', size: 8, bold: true })}
                {k.text(40, 34 + i * 36, b, { anchor: 'start', size: 11, fill: k.muted })}
              </G>
            ))}
          </G>
        );
      },
    },
  ],
  'faux-calligraphy': [
    {
      title: 'Thicken the downstrokes',
      caption: 'Write the word normally, then add a second line beside every stroke that moves down, and fill the gap.',
      h: 170,
      draw: (k) => {
        const n = (x: number, thick: boolean) => (
          <G>
            <Path d={`M${x} 110 L${x + 6} 60 Q${x + 20} 50 ${x + 28} 62 L${x + 24} 110`} stroke={k.ink} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            {thick && (
              <>
                <Path d={`M${x} 110 L${x + 6} 60 L${x + 12} 60 L${x + 7} 110 Z`} fill={k.ink} />
                <Path d={`M${x + 24} 110 L${x + 28} 62 L${x + 34} 66 L${x + 31} 110 Z`} fill={k.ink} />
              </>
            )}
          </G>
        );
        return (
          <G>
            {n(50, false)}
            {n(100, false)}
            {k.text(90, 140, '1 · MONOLINE')}
            <Path d="M150 60 L150 120" stroke={k.muted} strokeWidth={1} strokeDasharray="3 3" />
            {n(180, true)}
            {n(230, true)}
            {k.text(220, 140, '2 · FAUX CALLIGRAPHY')}
            {k.text(150, 30, '↓ DOWN = THICK · ↑ UP = THIN', { fill: k.muted })}
          </G>
        );
      },
    },
  ],
};

/** Swipeable gallery of example pictures. */
export function ExampleGallery({ lessonId, color }: { lessonId: string; color: string }) {
  const list = EXAMPLES[lessonId];
  const c = useColors();
  const { width: screen } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [w, setW] = useState(Math.min(screen, MaxWidth) - 40);
  if (!list?.length) return null;
  return (
    <View style={{ gap: Space.sm }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <View style={styles.head}>
        <Text variant="overline" tone="textSecondary">
          Examples · {index + 1}/{list.length}
        </Text>
        {list.length > 1 && (
          <Text variant="mono" tone="textMuted">
            Swipe →
          </Text>
        )}
      </View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / Math.max(1, w)))}
        scrollEventThrottle={32}>
        {list.map((ex) => (
          <View key={ex.title} style={{ width: w }} accessible accessibilityLabel={`${ex.title}. ${ex.caption}`}>
            <ExampleCard ex={ex} color={color} />
          </View>
        ))}
      </ScrollView>
      {list.length > 1 && (
        <View style={styles.dots}>
          {list.map((ex, i) => (
            <View key={ex.title} style={[styles.dot, { backgroundColor: i === index ? c.text : c.border, width: i === index ? 18 : 8 }]} />
          ))}
        </View>
      )}
    </View>
  );
}

export function ExampleCard({ ex, color, bare }: { ex: ExampleArt; color: string; bare?: boolean }) {
  const c = useColors();
  const k: Ctx = {
    ink: c.line,
    muted: c.textMuted,
    paper: c.surface,
    soft: c.surfaceAlt,
    color,
    text: (x, y, t, o = {}) => (
      <SvgText key={`${x}-${y}-${t}`} x={x} y={y} fill={o.fill ?? c.text} fontSize={o.size ?? 9} fontFamily={o.bold ? Fonts.monoBold : Fonts.mono} textAnchor={o.anchor ?? 'middle'} letterSpacing={0.4}>
        {t}
      </SvgText>
    ),
  };
  const art = (
    <View style={{ width: '100%', maxWidth: 520, alignSelf: 'center', aspectRatio: 300 / ex.h }}>
      <Svg width="100%" height="100%" viewBox={`0 0 300 ${ex.h}`}>
        {ex.draw(k)}
      </Svg>
    </View>
  );
  if (bare) return <View style={{ backgroundColor: c.surfaceAlt, paddingVertical: Space.md }}>{art}</View>;
  return (
    <View style={[styles.card, { borderColor: c.line, backgroundColor: c.surface }]}>
      <Text variant="label" style={{ paddingHorizontal: Space.md, paddingTop: Space.md }}>
        {ex.title}
      </Text>
      {art}
      <Text variant="caption" tone="textSecondary" style={[styles.cap, { borderTopColor: c.border }]}>
        {ex.caption}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  card: { borderWidth: Stroke.line, borderRadius: Radius.md, overflow: 'hidden', marginRight: 0 },
  cap: { borderTopWidth: 1, padding: Space.md },
  dots: { flexDirection: 'row', gap: 5, alignSelf: 'center' },
  dot: { height: 6, borderRadius: 1 },
});
