import type { Lesson } from '../types';

export const MOVEMENT: Lesson[] = [
  {
    id: 'bodyweight-squat',
    category: 'movement',
    title: 'The perfect bodyweight squat',
    hook: 'The movement you use every time you sit down, done right.',
    minutes: 8,
    story: {
      title: 'The world’s oldest chair',
      body: 'Walk through a market in many parts of Asia or Africa and you’ll see people resting in a deep squat, heels flat, chatting comfortably for long stretches. Toddlers everywhere do the same. Most adults who live in chairs lose that ability, and the hip and ankle mobility that comes with it.',
    },
    lesson: [
      'A good squat keeps your weight over your mid-foot, your chest proud and your knees tracking in the same direction as your toes.',
      'Think of it as sitting back and down at the same time. Your hips move back while your knees bend; your heels stay on the floor.',
      'Depth depends on your mobility. Go as low as you can while keeping your heels down and your back neutral. That range will grow with practice.',
    ],
    steps: [
      'Stand with feet about shoulder-width apart, toes turned out slightly.',
      'Brace your core and push your hips back as if reaching for a chair.',
      'Bend your knees, letting them travel in line with your toes.',
      'Lower until your thighs are about parallel to the floor, heels down.',
      'Drive through your whole foot to stand, squeezing your glutes at the top.',
    ],
    example: {
      title: 'The chair test',
      body: 'Put a chair behind you. Squat until you just touch the seat, then stand up without bouncing. If your heels lift, try turning your toes out a little more or widening your stance.',
    },
    fact: 'Many people around the world rest in a deep squat instead of sitting on chairs, which helps maintain hip and ankle mobility.',
    activity: {
      type: 'timer',
      prompt: 'Three slow sets: 3 seconds down, 1 second up.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Squat, slow and controlled', seconds: 40 },
        { label: 'Rest', seconds: 20 },
      ],
    },
    quiz: [
      { q: 'Where should your weight be?', options: ['On your toes', 'Over your mid-foot', 'On your heels only'], answer: 1, why: 'Mid-foot keeps you balanced and stable.' },
      { q: 'Which way should your knees point?', options: ['Inward', 'In line with your toes', 'Straight forward regardless of toes'], answer: 1, why: 'Knees tracking over toes protects the joint.' },
      { q: 'How deep should you go?', options: ['Always as deep as possible', 'As low as you can with heels down and back neutral', 'Only a quarter of the way'], answer: 1, why: 'Good form sets your depth, and it improves with practice.' },
    ],
    challenge: 'Do 3 sets of 10 slow squats today.',
  },
  {
    id: 'plank',
    category: 'movement',
    title: 'A plank that actually works',
    hook: 'Stop sagging. Start bracing.',
    minutes: 6,
    story: {
      title: 'Two minutes of nothing',
      body: 'A coach once asked a class to hold a plank for two minutes. Most made it, hips drooping, phones in view. Then she said: twenty seconds, squeeze everything as hard as you can. Nobody made it to twenty. Same exercise, completely different effort.',
    },
    lesson: [
      'The plank trains your core to do its main job: resisting movement, keeping your spine stable while your limbs do the work.',
      'Quality beats time. Squeezing your glutes, tucking your pelvis slightly and pulling your elbows toward your toes switches on far more muscle than just hanging out in position.',
      'Stop the set when your form breaks, usually when your hips start to sag. Holding a sagging plank trains the wrong pattern.',
    ],
    steps: [
      'Set your forearms under your shoulders, hands relaxed.',
      'Step your feet back so your body forms a straight line from head to heels.',
      'Tuck your pelvis slightly and squeeze your glutes.',
      'Pull your elbows toward your toes (they won’t move) to fire your abs.',
      'Breathe steadily. Stop when your hips begin to sag.',
    ],
    example: {
      title: 'The phone check',
      body: 'Prop your phone up and film yourself from the side. Lay a broomstick along your back: it should touch your head, upper back and hips at the same time.',
    },
    fact: 'Your core muscles’ main job is often to resist movement, keeping your spine stable while your arms and legs work.',
    activity: {
      type: 'timer',
      prompt: 'Three rounds of 20-second maximum-tension planks.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Plank. Squeeze everything!', seconds: 20 },
        { label: 'Rest', seconds: 40 },
      ],
    },
    quiz: [
      { q: 'What’s the core’s main job in a plank?', options: ['Creating movement', 'Resisting movement', 'Stretching'], answer: 1, why: 'It keeps the spine stable against gravity.' },
      { q: 'When should you stop a set?', options: ['After exactly 2 minutes', 'When your hips start to sag', 'Never'], answer: 1, why: 'Sagging means the form has broken.' },
      { q: 'Which cue adds tension?', options: ['Relax your glutes', 'Pull your elbows toward your toes', 'Look up at the ceiling'], answer: 1, why: 'It switches on the abs without moving.' },
    ],
    challenge: 'Do 3 rounds of the 20-second max-tension plank.',
  },
  {
    id: 'chin-tucks',
    category: 'movement',
    title: 'Chin tucks for tech neck',
    hook: 'Undo hours of screen posture in about a minute.',
    minutes: 5,
    story: {
      title: 'The heaviest thing you carry',
      body: 'You carry a weight of roughly 5 kg all day without thinking about it: your head. Balanced over your spine, it’s easy. Lean it forward to look at a phone, and the muscles at the back of your neck have to work much harder to hold it up.',
    },
    lesson: [
      'Looking down at screens pushes the head forward. Over time the deep muscles at the front of the neck get weak and the ones at the back get tight.',
      'A chin tuck glides your head straight back over your shoulders. It strengthens the deep neck flexors and gently stretches the base of the skull.',
      'It’s a glide, not a nod: your eyes stay level the whole time.',
    ],
    steps: [
      'Sit or stand tall, looking straight ahead.',
      'Gently glide your head straight back, as if making a double chin.',
      'Keep your eyes level. Don’t nod up or down.',
      'Hold for about 5 seconds.',
      'Relax and repeat.',
    ],
    example: {
      title: 'At your desk',
      body: 'Every time you send an email, do one chin tuck. You’ll hit 20 before lunch without setting aside any extra time.',
    },
    fact: 'An average adult head weighs roughly 5 kg (about 11 lb).',
    activity: {
      type: 'timer',
      prompt: 'Follow along: 8 slow chin tucks.',
      shape: 'bar',
      rounds: 8,
      phases: [
        { label: 'Glide back', seconds: 2 },
        { label: 'Hold', seconds: 5 },
        { label: 'Relax', seconds: 3 },
      ],
    },
    quiz: [
      { q: 'A chin tuck is a…', options: ['Nod down', 'Straight-back glide', 'Head tilt to the side'], answer: 1, why: 'The head glides back with the eyes level.' },
      { q: 'What does it strengthen?', options: ['Deep neck flexors', 'Biceps', 'Calves'], answer: 0, why: 'The deep muscles at the front of the neck.' },
      { q: 'Roughly how heavy is an adult head?', options: ['1 kg', '5 kg', '15 kg'], answer: 1, why: 'Around 5 kg, about 11 lb.' },
    ],
    challenge: 'Do 10 chin tucks every two hours today.',
  },
  {
    id: 'hip-hinge',
    category: 'movement',
    title: 'The hip hinge',
    hook: 'The safest way to pick anything up.',
    minutes: 7,
    story: {
      title: 'The dropped pen',
      body: 'A pen rolls under your desk. Most people curl forward, rounding their spine like a question mark. Do it once, no problem. Do it with a heavy box, or a hundred times a day, and your lower back starts to complain. The hinge is the fix.',
    },
    lesson: [
      'A hip hinge bends you forward by folding at the hips, not by rounding your back. Your spine stays long and neutral while your hips travel backward.',
      'It’s the base of deadlifts, kettlebell swings and every safe lift from the floor. Your powerful glutes and hamstrings do the work instead of your lower back.',
      'Your knees bend a little, but much less than in a squat. Think “hips back”, not “sit down”.',
    ],
    steps: [
      'Stand with feet hip-width apart, knees softly bent.',
      'Place your hands on your hip creases.',
      'Push your hips back as if closing a car door with your bottom.',
      'Let your chest tip forward while your back stays straight.',
      'Stop when you feel a stretch in your hamstrings, then drive your hips forward to stand.',
    ],
    example: {
      title: 'The wall drill',
      body: 'Stand a foot in front of a wall, facing away. Hinge until your bottom taps the wall, then stand. Step a little further away each time.',
    },
    fact: 'The same hinge pattern powers jumping, sprinting and lifting, because the glutes are among the largest muscles in the body.',
    activity: {
      type: 'truefalse',
      prompt: 'Hinge or not?',
      statements: [
        { text: 'In a hinge, your back rounds forward.', answer: false, why: 'Your back stays straight; the movement comes from the hips.' },
        { text: 'Your knees bend much less than in a squat.', answer: true, why: 'Soft knees, but the hips do the travelling.' },
        { text: 'A kettlebell swing is a hinge movement.', answer: true, why: 'Swings are explosive hip hinges.' },
        { text: 'You should feel it mainly in your lower back.', answer: false, why: 'You should feel your hamstrings and glutes.' },
      ],
    },
    quiz: [
      { q: 'Where does a hinge bend you?', options: ['At the hips', 'At the lower back', 'At the knees'], answer: 0, why: 'Folding at the hips keeps the spine neutral.' },
      { q: 'Which muscles do most of the work?', options: ['Lower back', 'Glutes and hamstrings', 'Shoulders'], answer: 1, why: 'The big muscles of the back of the legs.' },
      { q: 'Best cue for a hinge?', options: ['Sit straight down', 'Hips back', 'Chin to chest'], answer: 1, why: 'Hips travel backwards while the chest tips forward.' },
    ],
    challenge: 'Pick up everything from the floor today with a hinge.',
  },
];
