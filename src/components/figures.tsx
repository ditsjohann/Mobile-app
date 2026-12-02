import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Text } from './text';

const H: Record<string, number> = { 'rosetta-stone': 230, 'north-star': 250, 'complementary-colors': 240, 'fibonacci-nature': 186, 'blue-sky': 220,
  'ice-floats': 200, 'first-flight': 190, pomodoro: 120, vinaigrette: 220, maillard: 210, 'why-seasons': 200,
  'moon-phases': 120, 'rule-of-thirds': 200, 'one-point-perspective': 200, 'breathing-478': 100,
};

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
    case 'ice-floats': {
      caption = 'In liquid water, molecules tumble close together. Ice locks them into open hexagons, so it takes more room.';
      const jumble = Array.from({ length: 26 }, (_, i) => [24 + ((i * 41) % 104), 46 + ((i * 29) % 112)]);
      const hex = (cx: number, cy: number) => Array.from({ length: 6 }, (_, k) => [cx + 22 * Math.cos((Math.PI / 3) * k + Math.PI / 6), cy + 22 * Math.sin((Math.PI / 3) * k + Math.PI / 6)]);
      const centers = [[196, 74], [234, 74], [215, 107], [253, 107], [196, 140], [234, 140]];
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 200">
          <Rect x={14} y={34} width={124} height={136} fill={color} stroke={ink} strokeWidth={2} />
          {jumble.map(([x, y], i) => (
            <Circle key={i} cx={x} cy={y} r={5} fill={c.surface} stroke={ink} strokeWidth={1.5} />
          ))}
          {label(76, 190, 'WATER · DENSE')}
          <Rect x={162} y={34} width={124} height={136} fill={c.surfaceAlt} stroke={ink} strokeWidth={2} />
          {centers.map(([x, y], i) => (
            <G key={i}>
              <Polygon points={hex(x, y).map((p) => p.join(',')).join(' ')} fill="none" stroke={muted} strokeWidth={1.5} />
              {hex(x, y).map(([px, py], k) => (
                <Circle key={k} cx={px} cy={py} r={4} fill={c.surface} stroke={ink} strokeWidth={1.5} />
              ))}
            </G>
          ))}
          {label(224, 190, 'ICE · OPEN LATTICE')}
          {label(150, 18, 'ICE IS ABOUT 9% LESS DENSE')}
        </Svg>
      );
      break;
    }
    case 'first-flight': {
      caption = 'The four flights of 17 December 1903, in feet. The last one went seven times farther than the first.';
      const flights: [string, number][] = [['1 · ORVILLE', 120], ['2 · WILBUR', 175], ['3 · ORVILLE', 200], ['4 · WILBUR', 852]];
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 190">
          {flights.map(([n, ft], i) => {
            const y = 24 + i * 40;
            const w = (ft / 852) * 270;
            return (
              <G key={n}>
                {label(14, y - 4, n, 'start', muted)}
                <Rect x={14} y={y} width={w} height={18} fill={i === 3 ? color : c.surfaceAlt} stroke={ink} strokeWidth={1.5} />
                {label(w + 18 > 250 ? w + 8 : w + 20, y + 13, `${ft} FT`, w + 18 > 250 ? 'end' : 'start', i === 3 ? '#111110' : c.text)}
              </G>
            );
          })}
          <Line x1={14} y1={180} x2={284} y2={180} stroke={ink} strokeWidth={1.5} />
        </Svg>
      );
      break;
    }
    case 'pomodoro': {
      caption = 'Four 25-minute blocks, short breaks between, then a longer rest.';
      const blocks: [number, boolean][] = [[25, true], [5, false], [25, true], [5, false], [25, true], [5, false], [25, true], [20, false]];
      let x = 12;
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 120">
          {blocks.map(([m, focus], i) => {
            const w = m * 1.94;
            const el = (
              <G key={i}>
                <Rect x={x} y={focus ? 36 : 50} width={w} height={focus ? 40 : 26} fill={focus ? color : c.surfaceAlt} stroke={ink} strokeWidth={1.5} />
                {focus ? label(x + w / 2, 60, '25') : null}
              </G>
            );
            x += w;
            return el;
          })}
          {label(12, 24, 'FOCUS', 'start')}
          {label(288, 24, 'LONG BREAK', 'end', muted)}
          <Line x1={12} y1={92} x2={288} y2={92} stroke={ink} strokeWidth={1.5} />
          {label(12, 108, '0 MIN', 'start', muted)}
          {label(288, 108, '≈ 2¼ HOURS', 'end', muted)}
        </Svg>
      );
      break;
    }
    case 'vinaigrette': {
      caption = 'Start at 3 parts oil to 1 part acid. Mustard helps the two stay mixed.';
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 220">
          <Rect x={96} y={14} width={84} height={18} fill={c.surfaceAlt} stroke={ink} strokeWidth={2} />
          <Path d="M88 40 L188 40 L188 206 L88 206 Z" fill={c.surface} stroke={ink} strokeWidth={2.5} />
          <Rect x={90} y={64} width={96} height={105} fill="#F2D25C" />
          <Rect x={90} y={169} width={96} height={35} fill="#E8A87C" />
          {[64, 99, 134, 169].map((y) => (
            <Line key={y} x1={88} y1={y} x2={196} y2={y} stroke={ink} strokeWidth={1.5} strokeDasharray={y === 169 ? undefined : '3 3'} />
          ))}
          <Path d="M88 40 L188 40 L188 206 L88 206 Z" fill="none" stroke={ink} strokeWidth={2.5} />
          {label(202, 120, '3 PARTS OIL', 'start')}
          {label(202, 190, '1 PART ACID', 'start')}
          {label(80, 120, 'OLIVE OIL', 'end', muted)}
          {label(80, 190, 'VINEGAR', 'end', muted)}
        </Svg>
      );
      break;
    }
    case 'maillard': {
      caption = 'Water holds a wet surface near 100 °C. Browning needs it dry and hotter, roughly 140 °C and up.';
      const y = (t: number) => 190 - ((t - 20) / 200) * 170;
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 210">
          <Rect x={60} y={y(220)} width={22} height={y(20) - y(220)} fill={c.surfaceAlt} stroke={ink} strokeWidth={2} />
          <Rect x={60} y={y(220)} width={22} height={y(140) - y(220)} fill={color} stroke={ink} strokeWidth={2} />
          {[20, 60, 100, 140, 180, 220].map((t) => (
            <G key={t}>
              <Line x1={82} y1={y(t)} x2={90} y2={y(t)} stroke={ink} strokeWidth={1.5} />
              {label(54, y(t) + 3, `${t}°`, 'end', muted)}
            </G>
          ))}
          <Line x1={90} y1={y(100)} x2={288} y2={y(100)} stroke="#1E88E5" strokeWidth={2} strokeDasharray="5 4" />
          {label(100, y(100) - 6, '100° · A WET SURFACE STALLS', 'start')}
          <Line x1={90} y1={y(140)} x2={288} y2={y(140)} stroke={ink} strokeWidth={2} />
          {label(100, y(140) - 6, 'MAILLARD BROWNING BEGINS', 'start')}
          {label(100, y(200), 'CRUST · FLAVOUR · AROMA', 'start', muted)}
          {label(100, y(60), 'PALE · STEAMED', 'start', muted)}
        </Svg>
      );
      break;
    }
    case 'why-seasons': {
      caption = 'The axis stays tilted the same way all year. In June the north leans sunward; in December the south does.';
      const earth = (cx: number, lean: number, nm: string, sub: string) => (
        <G>
          <Circle cx={cx} cy={110} r={28} fill={color} stroke={ink} strokeWidth={2} />
          <Line x1={cx - 30 * Math.sin(lean)} y1={110 + 40 * Math.cos(lean)} x2={cx + 30 * Math.sin(lean)} y2={110 - 40 * Math.cos(lean)} stroke={ink} strokeWidth={2} />
          <Line x1={cx - 28} y1={110} x2={cx + 28} y2={110} stroke={ink} strokeWidth={1} strokeDasharray="3 3" />
          {label(cx, 172, nm)}
          {label(cx, 186, sub, 'middle', muted)}
        </G>
      );
      const tilt = (23.4 * Math.PI) / 180;
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 200">
          <Path d="M50 110 A100 46 0 0 1 250 110 A100 46 0 0 1 50 110" fill="none" stroke={muted} strokeWidth={1.5} strokeDasharray="4 4" />
          <Circle cx={150} cy={110} r={20} fill={c.accent} stroke={ink} strokeWidth={2} />
          {label(150, 82, 'SUN')}
          {earth(50, tilt, 'JUNE', 'NORTH SUMMER')}
          {earth(250, tilt, 'DECEMBER', 'SOUTH SUMMER')}
          {label(150, 22, 'AXIS TILT ≈ 23.4°')}
        </Svg>
      );
      break;
    }
    case 'moon-phases': {
      caption = 'Half the Moon is always lit. The phase is how much of that half faces us.';
      const names = ['NEW', 'WAX CRES', '1ST QTR', 'WAX GIB', 'FULL', 'WAN GIB', '3RD QTR', 'WAN CRES'];
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 120">
          {names.map((n, i) => {
            const cx = 20 + i * 37, cy = 52, r = 14;
            const f = i / 8;
            const k = Math.cos(2 * Math.PI * f) * r;
            const right = f <= 0.5;
            const d = `M${cx} ${cy - r} A${r} ${r} 0 0 ${right ? 1 : 0} ${cx} ${cy + r} A${Math.abs(k)} ${r} 0 0 ${(k > 0) === right ? 0 : 1} ${cx} ${cy - r}`;
            return (
              <G key={n}>
                <Circle cx={cx} cy={cy} r={r} fill={c.surfaceAlt} stroke={ink} strokeWidth={1.5} />
                {i !== 0 ? <Path d={d} fill={c.accent} stroke="none" /> : null}
                <Circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth={1.5} />
                <SvgText x={cx} y={i % 2 ? 98 : 86} fill={c.text} fontSize={7.5} fontFamily={Fonts.monoBold} textAnchor="middle">
                  {n}
                </SvgText>
              </G>
            );
          })}
          {label(150, 18, 'ABOUT 29.5 DAYS, LEFT TO RIGHT')}
        </Svg>
      );
      break;
    }
    case 'rule-of-thirds': {
      caption = 'Two lines each way. Put the subject where they cross, and the horizon on a line.';
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 200">
          <Rect x={30} y={16} width={240} height={168} fill={c.surfaceAlt} stroke={ink} strokeWidth={2} />
          <Rect x={31} y={128} width={238} height={55} fill={color} />
          {[110, 190].map((x) => (
            <Line key={x} x1={x} y1={16} x2={x} y2={184} stroke={ink} strokeWidth={1.5} strokeDasharray="5 4" />
          ))}
          {[72, 128].map((y) => (
            <Line key={y} x1={30} y1={y} x2={270} y2={y} stroke={ink} strokeWidth={1.5} strokeDasharray="5 4" />
          ))}
          <Path d="M190 128 L190 92 M178 98 L190 74 L202 98 Z" stroke={ink} strokeWidth={2} fill={c.accent} />
          {[[110, 72], [190, 72], [110, 128], [190, 128]].map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={c.accent} stroke={ink} strokeWidth={1.5} />
          ))}
          {label(262, 122, 'HORIZON', 'end')}
        </Svg>
      );
      break;
    }
    case 'one-point-perspective': {
      caption = 'Every edge that runs away from you meets at one vanishing point on the horizon.';
      const vp = [150, 70];
      const box = [[60, 120], [130, 120], [130, 180], [60, 180]];
      const back = box.map(([x, y]) => [x + (vp[0] - x) * 0.45, y + (vp[1] - y) * 0.45]);
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 200">
          <Line x1={10} y1={70} x2={290} y2={70} stroke={ink} strokeWidth={1.5} />
          {label(286, 62, 'HORIZON', 'end', muted)}
          {box.map(([x, y], i) => (
            <Line key={i} x1={x} y1={y} x2={vp[0]} y2={vp[1]} stroke={muted} strokeWidth={1} strokeDasharray="3 3" />
          ))}
          <Polygon points={back.map((p) => p.join(',')).join(' ')} fill={c.surfaceAlt} stroke={ink} strokeWidth={1.5} />
          {box.map(([x, y], i) => (
            <Line key={i} x1={x} y1={y} x2={back[i][0]} y2={back[i][1]} stroke={ink} strokeWidth={1.5} />
          ))}
          <Polygon points={box.map((p) => p.join(',')).join(' ')} fill={color} stroke={ink} strokeWidth={2} />
          <Circle cx={vp[0]} cy={vp[1]} r={5} fill={c.accent} stroke={ink} strokeWidth={2} />
          {label(150, 54, 'VANISHING POINT')}
        </Svg>
      );
      break;
    }
    case 'breathing-478': {
      caption = 'In for 4, hold for 7, out slowly for 8. The long exhale is the point.';
      const parts: [string, number, string][] = [['IN', 4, color], ['HOLD', 7, c.surfaceAlt], ['OUT', 8, c.accent]];
      let x = 12;
      art = (
        <Svg width="100%" height="100%" viewBox="0 0 300 100">
          {parts.map(([n, s, fill]) => {
            const w = (s / 19) * 276;
            const el = (
              <G key={n}>
                <Rect x={x} y={26} width={w} height={36} fill={fill} stroke={ink} strokeWidth={1.5} />
                {label(x + w / 2, 48, `${n} ${s}`, 'middle', '#111110')}
              </G>
            );
            x += w;
            return el;
          })}
          {label(12, 84, '0 S', 'start', muted)}
          {label(288, 84, '19 S · REPEAT 4×', 'end', muted)}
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
