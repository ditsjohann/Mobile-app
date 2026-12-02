import type { Pose } from '@/components/video/stick-figure';

/** Animated demos for the tutorial video: keyframe poses with a spoken caption each. */
export interface Clip {
  view: 'side' | 'front';
  frames: { pose: Pose; say: string }[];
}

// ---- Side view (facing right) ----
const STAND: Pose = { torso: 0, armL: [4, 4], armR: [-4, -4], legL: [0, 0], legR: [0, 0] };
const SQUAT: Pose = { torso: 35, armL: [80, 85], armR: [78, 84], legL: [80, -20], legR: [78, -18] };
const HINGE: Pose = { torso: 70, armL: [2, 0], armR: [-2, 0], legL: [10, -2], legR: [8, -2] };
const PUSH_TOP: Pose = { torso: 63, armL: [0, 0], armR: [0, 0], legL: [-63, -63], legR: [-63, -63] };
const PUSH_LOW: Pose = { torso: 80, armL: [-80, 50], armR: [-80, 50], legL: [-80, -80], legR: [-80, -80] };
const PLANK: Pose = { torso: 76, armL: [0, 90], armR: [0, 90], legL: [-76, -76], legR: [-76, -76] };
const LUNGE: Pose = { torso: 0, armL: [6, 6], armR: [-6, -6], legL: [-15, -85], legR: [80, 0] };
const BRIDGE_DOWN: Pose = { torso: -90, armL: [80, 90], armR: [80, 90], legL: [140, 25], legR: [138, 24] };
const BRIDGE_UP: Pose = { torso: -100, armL: [60, 90], armR: [60, 90], legL: [105, 15], legR: [104, 14] };
const BALANCE: Pose = { torso: 0, armL: [60, 70], armR: [-60, -70], legL: [80, 0], legR: [0, 0] };
const FWD: Pose = { torso: 4, armL: [-15, -10], armR: [15, 10], legL: [22, 22], legR: [-4, -4] };
const BACK: Pose = { torso: -3, armL: [15, 10], armR: [-15, -10], legL: [3, 3], legR: [-22, -22] };
const KICK_FWD: Pose = { torso: -6, armL: [-30, -20], armR: [30, 20], legL: [0, 0], legR: [55, 50], lift: 2 };
const KICK_BACK: Pose = { torso: 12, armL: [30, 20], armR: [-30, -20], legL: [0, 0], legR: [-40, -60] };

// ---- Front view ----
const F_STAND: Pose = { torso: 0, armL: [-10, -6], armR: [10, 6], legL: [-6, -6], legR: [6, 6] };
const F_OPEN_R: Pose = { torso: 0, armL: [-25, -15], armR: [25, 15], legL: [-14, -14], legR: [14, 14], dx: 18 };
const F_TOUCH_R: Pose = { torso: 0, armL: [-40, -80], armR: [40, 80], legL: [2, 2], legR: [8, 8], dx: 28 };
const F_OPEN_L: Pose = { torso: 0, armL: [-25, -15], armR: [25, 15], legL: [-14, -14], legR: [14, 14], dx: -18 };
const F_TOUCH_L: Pose = { torso: 0, armL: [-40, -80], armR: [40, 80], legL: [-8, -8], legR: [-2, -2], dx: -28 };
const F_CROSS: Pose = { torso: 0, armL: [-20, -10], armR: [20, 10], legL: [14, 12], legR: [-4, -4], dx: 30 };
const F_FAR: Pose = { torso: 0, armL: [-25, -15], armR: [25, 15], legL: [-14, -14], legR: [14, 14], dx: 46 };
const F_GOAL: Pose = { torso: 0, armL: [-90, 180], armR: [90, 180], legL: [-6, -6], legR: [6, 6] };
const F_UP: Pose = { torso: 0, armL: [-145, -160], armR: [145, 160], legL: [-6, -6], legR: [6, 6] };
const F_MARCH_L: Pose = { torso: -3, armL: [-30, -100], armR: [30, 100], legL: [-35, 20], legR: [6, 6], dx: -3 };
const F_MARCH_R: Pose = { torso: 3, armL: [-30, -100], armR: [30, 100], legL: [-6, -6], legR: [35, -20], dx: 3 };

export const CLIPS: Record<string, Clip> = {
  'bodyweight-squat': {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Feet about shoulder-width apart, toes turned slightly out.' },
      { pose: SQUAT, say: 'Push your hips back and down, chest up, arms forward.' },
      { pose: STAND, say: 'Drive through your whole foot to stand tall.' },
      { pose: SQUAT, say: 'Again. Slow on the way down, knees following your toes.' },
      { pose: STAND, say: 'And up. Breathe out as you stand.' },
    ],
  },
  'hip-hinge': {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Stand tall with soft knees.' },
      { pose: HINGE, say: 'Push your hips back like closing a car door with your bum. Back stays flat.' },
      { pose: STAND, say: 'Squeeze your glutes to come back up.' },
      { pose: HINGE, say: 'Hinge again. Feel the stretch in the back of your legs.' },
      { pose: STAND, say: 'Stand. That is the pattern behind every safe lift.' },
    ],
  },
  'push-up': {
    view: 'side',
    frames: [
      { pose: PUSH_TOP, say: 'Hands under your shoulders, body in one straight line.' },
      { pose: PUSH_LOW, say: 'Lower your chest towards the floor, elbows angled back.' },
      { pose: PUSH_TOP, say: 'Press the floor away.' },
      { pose: PUSH_LOW, say: 'Down again, slow and controlled.' },
      { pose: PUSH_TOP, say: 'And up. Keep your hips in line the whole time.' },
    ],
  },
  plank: {
    view: 'side',
    frames: [
      { pose: PLANK, say: 'Elbows right under your shoulders, forearms on the floor.' },
      { pose: { ...PLANK, torso: 74, legL: [-74, -74], legR: [-74, -74] }, say: 'Make one straight line from head to heels.' },
      { pose: PLANK, say: 'Squeeze your glutes and brace your belly. Keep breathing.' },
    ],
  },
  'reverse-lunge': {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Stand tall, feet hip-width.' },
      { pose: LUNGE, say: 'Step one foot back and lower the back knee towards the floor.' },
      { pose: STAND, say: 'Push through the front foot to return.' },
      { pose: LUNGE, say: 'Again. Front knee stays over the ankle.' },
      { pose: STAND, say: 'Return and switch legs next set.' },
    ],
  },
  'glute-bridge': {
    view: 'side',
    frames: [
      { pose: BRIDGE_DOWN, say: 'Lie on your back, knees bent, feet flat.' },
      { pose: BRIDGE_UP, say: 'Squeeze your glutes and lift your hips.' },
      { pose: BRIDGE_DOWN, say: 'Lower slowly.' },
      { pose: BRIDGE_UP, say: 'Lift again. Pause at the top for a second.' },
      { pose: BRIDGE_DOWN, say: 'And down.' },
    ],
  },
  'one-leg-balance': {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Stand tall near a wall or chair.' },
      { pose: BALANCE, say: 'Lift one knee to hip height. Fix your eyes on one spot.' },
      { pose: { ...BALANCE, armL: [80, 85], armR: [-80, -85] }, say: 'Use your arms to steady yourself. Hold for thirty seconds.' },
      { pose: STAND, say: 'Lower gently and switch sides.' },
    ],
  },
  'wall-angels': {
    view: 'front',
    frames: [
      { pose: F_GOAL, say: 'Back against a wall, arms in a goalpost shape.' },
      { pose: F_UP, say: 'Slide your arms up, keeping them touching the wall.' },
      { pose: F_GOAL, say: 'Slide back down to the goalpost.' },
      { pose: F_UP, say: 'Up again, slow and smooth.' },
      { pose: F_GOAL, say: 'And down. Ribs stay tucked in.' },
    ],
  },
  'step-touch': {
    view: 'front',
    frames: [
      { pose: F_STAND, say: 'Stand with soft knees. Feel the beat.' },
      { pose: F_OPEN_R, say: 'Step to the right.' },
      { pose: F_TOUCH_R, say: 'Touch your left foot beside it, and clap.' },
      { pose: F_OPEN_L, say: 'Step to the left.' },
      { pose: F_TOUCH_L, say: 'Touch, and clap. Keep it bouncy.' },
    ],
  },
  grapevine: {
    view: 'front',
    frames: [
      { pose: F_STAND, say: 'Start with feet together.' },
      { pose: F_OPEN_R, say: 'One: step right.' },
      { pose: F_CROSS, say: 'Two: cross your left foot behind.' },
      { pose: F_FAR, say: 'Three: step right again.' },
      { pose: { ...F_TOUCH_R, dx: 52 }, say: 'Four: touch the left foot in, and clap.' },
    ],
  },
  'salsa-basic': {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Feet together. Count with me: one, two, three, five, six, seven.' },
      { pose: FWD, say: 'One: left foot steps forward.' },
      { pose: STAND, say: 'Two, three: rock back, and bring the left foot home.' },
      { pose: BACK, say: 'Five: right foot steps back.' },
      { pose: STAND, say: 'Six, seven: rock forward, and bring it home.' },
    ],
  },
  merengue: {
    view: 'front',
    frames: [
      { pose: F_STAND, say: 'Merengue is a march. Arms up in a frame.' },
      { pose: F_MARCH_L, say: 'Step left, hip sways right.' },
      { pose: F_MARCH_R, say: 'Step right, hip sways left.' },
      { pose: F_MARCH_L, say: 'Keep it on every beat.' },
      { pose: F_MARCH_R, say: 'Small steps, relaxed knees.' },
    ],
  },
  charleston: {
    view: 'side',
    frames: [
      { pose: STAND, say: 'Weight on your right foot. Arms loose.' },
      { pose: FWD, say: 'One: step forward with your left foot.' },
      { pose: { ...KICK_FWD, legL: [8, 8] }, say: 'Two: kick your right foot forward, leaning back.' },
      { pose: BACK, say: 'Three: step back with your right foot.' },
      { pose: { ...KICK_BACK, legL: [-40, -60], legR: [0, 0] }, say: 'Four: touch your left foot back, leaning forward. Repeat!' },
    ],
  },
};
