import Svg, { Circle, G, Line, Path } from 'react-native-svg';

/**
 * A pose for the stick figure. Angles are in degrees.
 * - `torso`: 0 = upright, 90 = leaning fully to the right (forward in side view)
 * - limb angles are absolute: 0 = pointing straight down, 90 = pointing right, -90 = left
 * Limbs are [upper, lower]: [shoulder→elbow, elbow→hand] or [hip→knee, knee→foot].
 */
export interface Pose {
  torso: number;
  armL: [number, number];
  armR: [number, number];
  legL: [number, number];
  legR: [number, number];
  /** horizontal shift of the hips, for stepping side to side */
  dx?: number;
  /** lift the figure off the floor (jumps, kicks) */
  lift?: number;
}

const LEN = { torso: 40, upper: 22, fore: 20, thigh: 27, shin: 27, head: 9 };
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
  const pair = (x: [number, number], y: [number, number]): [number, number] => [lerp(x[0], y[0], t), lerp(x[1], y[1], t)];
  return {
    torso: lerp(a.torso, b.torso, t),
    armL: pair(a.armL, b.armL),
    armR: pair(a.armR, b.armR),
    legL: pair(a.legL, b.legL),
    legR: pair(a.legR, b.legR),
    dx: lerp(a.dx ?? 0, b.dx ?? 0, t),
    lift: lerp(a.lift ?? 0, b.lift ?? 0, t),
  };
}

type P = [number, number];
const limb = (from: P, [a1, a2]: [number, number], l1: number, l2: number): [P, P] => {
  const mid: P = [from[0] + l1 * Math.sin(rad(a1)), from[1] + l1 * Math.cos(rad(a1))];
  const end: P = [mid[0] + l2 * Math.sin(rad(a2)), mid[1] + l2 * Math.cos(rad(a2))];
  return [mid, end];
};

/** Works out joint positions, then stands the figure on the floor. */
function joints(p: Pose, floor: number, cx: number) {
  const hip: P = [0, 0];
  const shoulder: P = [LEN.torso * Math.sin(rad(p.torso)), -LEN.torso * Math.cos(rad(p.torso))];
  const head: P = [shoulder[0] + 13 * Math.sin(rad(p.torso)), shoulder[1] - 13 * Math.cos(rad(p.torso))];
  const [elL, haL] = limb(shoulder, p.armL, LEN.upper, LEN.fore);
  const [elR, haR] = limb(shoulder, p.armR, LEN.upper, LEN.fore);
  const [knL, ftL] = limb(hip, p.legL, LEN.thigh, LEN.shin);
  const [knR, ftR] = limb(hip, p.legR, LEN.thigh, LEN.shin);
  // Lowest point touches the floor; centre the hips horizontally.
  const lowest = Math.max(ftL[1], ftR[1], haL[1], haR[1], knL[1], knR[1], head[1] + LEN.head);
  const oy = floor - lowest - (p.lift ?? 0);
  const ox = cx + (p.dx ?? 0);
  const m = ([x, y]: P): P => [x + ox, y + oy];
  return { hip: m(hip), shoulder: m(shoulder), head: m(head), elL: m(elL), haL: m(haL), elR: m(elR), haR: m(haR), knL: m(knL), ftL: m(ftL), knR: m(knR), ftR: m(ftR) };
}

/** Flat ink stick figure on a floor line. The near-side limbs are drawn in the accent colour. */
export function StickFigure({ pose, color, ink, width = 200, height = 172 }: { pose: Pose; color: string; ink: string; width?: number; height?: number }) {
  const floor = height - 14;
  const j = joints(pose, floor, width / 2);
  const seg = (a: P, b: P, c: string, w = 6) => <Line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
      <Line x1={10} y1={floor + 1} x2={width - 10} y2={floor + 1} stroke={ink} strokeWidth={2} opacity={0.5} />
      <Path d={`M${j.hip[0] - 16} ${floor + 2} h32`} stroke={ink} strokeWidth={4} opacity={0.15} strokeLinecap="round" />
      {/* far side */}
      <G opacity={0.55}>
        {seg(j.shoulder, j.elL, ink)}
        {seg(j.elL, j.haL, ink)}
        {seg(j.hip, j.knL, ink)}
        {seg(j.knL, j.ftL, ink)}
      </G>
      {seg(j.hip, j.shoulder, ink, 8)}
      <Circle cx={j.head[0]} cy={j.head[1]} r={LEN.head} fill={ink} />
      {/* near side */}
      {seg(j.hip, j.knR, color)}
      {seg(j.knR, j.ftR, color)}
      {seg(j.shoulder, j.elR, color)}
      {seg(j.elR, j.haR, color)}
      <Circle cx={j.hip[0]} cy={j.hip[1]} r={4} fill={ink} />
    </Svg>
  );
}
