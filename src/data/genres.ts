/** Genre (sub-topic) for lessons that don't set one themselves. */
const BY_GENRE: Record<string, string[]> = {
  // Skill
  Knots: ['bowline-knot', 'clove-hitch'],
  Tricks: ['juggling', 'card-riffle', 'multiply-by-11', 'memory-palace'],
  'Fix it': ['sharpen-knife', 'bike-puncture', 'sew-button'],
  'Life skills': ['touch-typing', 'contour-lines', 'recovery-position'],
  // History
  Ancient: ['rosetta-stone', 'great-pyramid', 'ancient-olympics', 'history-of-zero', 'silk-road'],
  Medieval: ['magna-carta', 'black-death', 'printing-press'],
  Modern: ['first-flight', 'moon-landing', 'berlin-wall', 'penicillin'],
  // Creativity
  Drawing: ['blind-contour', 'rule-of-thirds', 'one-point-perspective', 'face-proportions', 'faux-calligraphy'],
  Writing: ['six-word-story', 'haiku', 'limerick', 'story-spine'],
  Color: ['complementary-colors', 'color-mixing'],
  Improv: ['yes-and'],
  // Movement
  Strength: ['bodyweight-squat', 'plank', 'hip-hinge', 'push-up', 'glute-bridge', 'reverse-lunge'],
  Mobility: ['hamstring-stretch', 'thoracic-rotation', 'one-leg-balance'],
  Posture: ['chin-tucks', 'wall-angels'],
  Cardio: ['brisk-walking'],
  // Dance
  Latin: ['salsa-basic', 'cha-cha', 'merengue', 'bachata'],
  Swing: ['charleston', 'east-coast-swing'],
  Ballroom: ['waltz-box', 'country-two-step', 'spotting-turns'],
  Street: ['moonwalk', 'grapevine', 'step-touch'],
  // Science
  Space: ['north-star', 'why-seasons', 'moon-phases'],
  Physics: ['blue-sky', 'ice-floats', 'lightning-distance', 'archimedes', 'rainbows'],
  Life: ['fibonacci-nature', 'photosynthesis', 'dna-basics', 'how-vaccines-work'],
  // Mind
  Calm: ['box-breathing', 'grounding-54321', 'body-scan', 'breathing-478', 'name-it-to-tame-it'],
  Focus: ['pomodoro', 'two-minute-rule', 'eisenhower-matrix', 'phone-out-of-sight'],
  Wellbeing: ['three-good-things', 'sleep-hygiene', 'reframing'],
  // Language
  Phrases: ['thank-you-five', 'hello-five', 'spanish-numbers', 'count-japanese'],
  Codes: ['nato-alphabet', 'morse-code', 'braille-basics', 'asl-basics'],
  'Word play': ['word-roots', 'schwa', 'anagrams', 'hangul'],
  // Food
  Techniques: ['claw-grip', 'boiled-eggs', 'french-omelette', 'pan-sauce', 'perfect-rice'],
  'Food science': ['maillard', 'vinaigrette', 'salt-timing', 'pasta-water', 'bread-basics'],
  'Kitchen basics': ['herbs', 'food-safety'],
};

export const GENRE_OF: Record<string, string> = Object.fromEntries(
  Object.entries(BY_GENRE).flatMap(([genre, ids]) => ids.map((id) => [id, genre])),
);
