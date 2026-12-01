import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

const H: Record<string, number> = { 'rosetta-stone': 230, 'north-star': 250, 'complementary-colors': 240, 'fibonacci-nature': 186, 'blue-sky': 220 };

/** Hand-drawn diagrams for lessons that are easier to see than to read. */
export function LessonFigure({ lessonId, color }: { lessonId: string; color: string }) {
  const c = useColors();
  const ink = c.line;
  const muted = c.textMuted;
  const label = (x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'middle', fill = c.text) => (
    <SvgText x={x} y={y} fill={fill} fontSize={9} fontFamily={Fonts.monoBold} textAnchor={anchor} letterSpacing={0.8}>
      {t}
    </SvgText>
  );

  let art: ReactNode = null;
  let caption = '';
  switch (lessonId) {
    case 'rosetta-stone': {
      caption = 'One decree, three scripts. The Greek band was the key.';
      const glyphs = (y: number, kind: 'h' | 'd' | 'g') =>
        Array.from({ length: 7 }, (_, i) => {
          const x = 46 + i * 21;
          if (kind === 'h') return <G key={i}>{i % 3 === 0 ? <Circle cx={x} cy={y} r={4} stroke={ink} fill="none" strokeWidth={1.5} /> : i % 3 === 1 ? <Path d={`M${x - 5} ${y + 4} L${x} ${y - 5} L${x + 5} ${y + 4}`} stroke={ink} fill="none" strokeWidth={1.5} /> : <Rect x={x - 4} y={y - 4} width={8} height={8} stroke={ink} fill="none" strokeWidth={1.5} />}</G>;
          if (kind === 'd') return <Path key={i} d={`M${x - 7} ${y} q4 -6 7 0 t7 0`} stroke={ink} fill="none" strokeWidth={1.5} />;
          return <SvgText key={i} x={x} y={y + 4} fill={ink} fontSize={12} fontFamily={Fonts.monoBold} textAnchor="middle">{'ΒΑΣΙΛΕΥΣ'[i]}</SvgText>;
        });
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 230">
          <Polygon points="22,14 196,8 214,40 210,214 16,220 10,52" fill={color} stroke={ink} strokeWidth={2.5} />
          {glyphs(52, 'h')}
          {glyphs(70, 'h')}
          <Line x1={16} y1={92} x2={210} y2={88} stroke={ink} strokeWidth={1.5} strokeDasharray="4 3" />
          {glyphs(112, 'd')}
          {glyphs(130, 'd')}
          <Line x1={14} y1={150} x2={211} y2={148} stroke={ink} strokeWidth={1.5} strokeDasharray="4 3" />
          {glyphs(172, 'g')}
          {glyphs(192, 'g')}
          {label(292, 64, 'HIEROGLYPHS', 'end', c.text)}
          <G>{label(292, 124, 'DEMOTIC', 'end', c.text)}</G>
          <G>{label(292, 184, 'GREEK', 'end', c.text)}</G>
        </Svg>
      );
      // Labels sit inside the stone on narrow screens; keep them readable.
      break;
    }
    case 'north-star': {
      caption = 'From Merak through Dubhe, about five times the gap, to Polaris.';
      const stars: [number, number, string?][] = [
        [40, 196, 'ALKAID'], [80, 178], [112, 176], [146, 188], [150, 220], [206, 226, 'MERAK'], [210, 190, 'DUBHE'],
      ];
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 250">
          <Path d="M40 196 L80 178 L112 176 L146 188 L150 220 L206 226 L210 190 L146 188" stroke={muted} strokeWidth={1.5} fill="none" />
          <Line x1={206} y1={226} x2={228} y2={40} stroke={color} strokeWidth={3} strokeDasharray="7 5" />
          {stars.map(([x, y, n], i) => (
            <G key={i}>
              <Circle cx={x} cy={y} r={5} fill={c.accent} stroke={ink} strokeWidth={1.5} />
              {n ? label(x + (n === 'ALKAID' ? 0 : 30), y + (n === 'ALKAID' ? 18 : 4), n) : null}
            </G>
          ))}
          <Circle cx={228} cy={34} r={9} fill={c.accent} stroke={ink} strokeWidth={2} />
          {label(228, 16, 'POLARIS · NORTH')}
          {label(20, 30, 'BIG DIPPER ↓', 'start', muted)}
        </Svg>
      );
      break;
    }
    case 'complementary-colors': {
      caption = 'The painter’s wheel. Opposites make each other look brighter.';
      const seg = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA'];
      const names = ['RED', 'ORANGE', 'YELLOW', 'GREEN', 'BLUE', 'PURPLE'];
      const cx = 150, cy = 118, r = 92;
      const pt = (a: number, rr = r) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 240">
          {seg.map((col, i) => {
            const a0 = -Math.PI / 2 + (i - 0.5) * (Math.PI / 3);
            const a1 = a0 + Math.PI / 3;
            const [x0, y0] = pt(a0);
            const [x1, y1] = pt(a1);
            return <Path key={col} d={`M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={col} stroke={ink} strokeWidth={2} />;
          })}
          {[0, 1, 2].map((i) => {
            const a = -Math.PI / 2 + i * (Math.PI / 3);
            const [x0, y0] = pt(a, r * 0.62);
            const [x1, y1] = pt(a + Math.PI, r * 0.62);
            return <Line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={ink} strokeWidth={3} />;
          })}
          <Circle cx={cx} cy={cy} r={14} fill={c.surface} stroke={ink} strokeWidth={2} />
          {names.map((n, i) => {
            const [x, y] = pt(-Math.PI / 2 + i * (Math.PI / 3), r * 0.8);
            return <G key={n}>{label(x, y + 3, n, 'middle', '#111110')}</G>;
          })}
        </Svg>
      );
      break;
    }
    case 'fibonacci-nature': {
      caption = 'Squares of 1, 1, 2, 3, 5, 8, and the spiral that threads them.';
      const u = 21;
      const sq: [number, number, number][] = [[0, 0, 8], [8, 0, 5], [10, 5, 3], [8, 6, 2], [8, 5, 1], [9, 5, 1]];
      const P = (x: number, y: number) => `${x * u + 13} ${y * u + 6}`;
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 186">
          {sq.map(([x, y, s], i) => (
            <G key={i}>
              <Rect x={x * u + 13} y={y * u + 6} width={s * u} height={s * u} fill={i % 2 ? c.surface : color} stroke={ink} strokeWidth={1.5} />
              {s > 1 ? label(x * u + 13 + (s * u) / 2, y * u + 6 + (s * u) / 2 + 3, String(s), 'middle', '#111110') : null}
            </G>
          ))}
          <Path
            d={`M${P(0, 8)} A${8 * u} ${8 * u} 0 0 1 ${P(8, 0)} A${5 * u} ${5 * u} 0 0 1 ${P(13, 5)} A${3 * u} ${3 * u} 0 0 1 ${P(10, 8)} A${2 * u} ${2 * u} 0 0 1 ${P(8, 6)} A${u} ${u} 0 0 1 ${P(9, 5)} A${u} ${u} 0 0 1 ${P(10, 6)}`}
            stroke={ink}
            strokeWidth={3}
            fill="none"
          />
        </Svg>
      );
      break;
    }
    case 'blue-sky': {
      caption = 'Air molecules scatter blue light in every direction; red mostly passes through.';
      const dots = Array.from({ length: 22 }, (_, i) => [120 + ((i * 37) % 110), 40 + ((i * 53) % 90)]);
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 220">
          <Circle cx={36} cy={80} r={22} fill={c.accent} stroke={ink} strokeWidth={2} />
          {label(36, 118, 'SUN')}
          <Line x1={60} y1={80} x2={280} y2={80} stroke="#E53935" strokeWidth={4} />
          {label(276, 70, 'RED → ON', 'end', c.text)}
          {dots.map(([x, y], i) => (
            <Circle key={i} cx={x} cy={y} r={2.5} fill={muted} />
          ))}
          {[[150, 80, 120, 30], [170, 80, 200, 28], [190, 80, 150, 160], [210, 80, 250, 150], [160, 80, 110, 140]].map(([x1, y1, x2, y2], i) => (
            <G key={i}>
              <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1E88E5" strokeWidth={3} />
              <Circle cx={x2} cy={y2} r={3.5} fill="#1E88E5" />
            </G>
          ))}
          <Rect x={0} y={190} width={300} height={2} fill={ink} />
          <Circle cx={150} cy={178} r={7} fill={c.surface} stroke={ink} strokeWidth={2} />
          {label(150, 210, 'YOU SEE BLUE FROM EVERY DIRECTION')}
        </Svg>
      );
      break;
    }
    default:
      return null;
  }
  return (
    <View style={[styles.frame, { borderColor: c.line, backgroundColor: c.surface }]}>
      <View style={{ width: '100%', maxWidth: 520, alignSelf: 'center', aspectRatio: 300 / H[lessonId] }}>{art}</View>
      <View style={[styles.cap, { borderTopColor: c.border }]}>
        <Text variant="overline" tone="textSecondary">
          Fig. 1
        </Text>
        <Text variant="caption" tone="textSecondary" style={{ flex: 1 }}>
          {caption}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: Stroke.line, borderRadius: Radius.md, overflow: 'hidden', paddingTop: Space.md },
  cap: { flexDirection: 'row', gap: Space.sm, borderTopWidth: 1, padding: Space.md, marginTop: Space.sm },
});
