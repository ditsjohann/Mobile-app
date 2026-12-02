import type { Lesson } from '../types';

export const MOVEMENT_2: Lesson[] = [
  {
    id: 'push-up',
    category: 'movement',
    title: 'A push-up you can build on',
    hook: 'Start at the wall if you need to. Form first, floor later.',
    minutes: 8,
    story: {
      title: 'The sagging push-up',
      body: 'Most people asked to do push-ups drop straight to the floor and bob their heads, hips sagging. They get tired, not strong. A clean push-up at an easier angle beats a bad one on the floor.',
    },
    lesson: [
      'A push-up is a moving plank. Your body stays in a straight line from head to heels while your arms lower and push you back up.',
      'Make it easier by raising your hands: against a wall, then a table, then a step. As you get stronger, lower the surface until you reach the floor.',
    ],
    steps: [
      'Hands slightly wider than shoulders, fingers forward.',
      'Brace like a plank: glutes squeezed, body in one line.',
      'Lower your chest toward the surface, elbows angled back at about 45°, not flared straight out.',
      'Pause just above the surface.',
      'Push away until your arms are straight, without letting your hips sag.',
    ],
    example: {
      title: 'A progression',
      body: 'Week 1: 3 × 10 wall push-ups. Week 2: kitchen counter. Week 3: a sturdy chair seat. When 3 × 10 feels easy at a level, move lower.',
    },
    fact: 'The lower your hands, the more of your body weight you push.',
    activity: {
      type: 'timer',
      prompt: 'Three sets at whatever height lets you keep perfect form.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Push-ups, slow and straight', seconds: 40 },
        { label: 'Rest', seconds: 40 },
      ],
    },
    quiz: [
      { q: 'A push-up is basically…', options: ['A moving plank', 'A squat', 'A stretch'], answer: 0, why: 'The body stays rigid like a plank.' },
      { q: 'To make it easier…', options: ['Raise your hands', 'Go faster', 'Spread your feet'], answer: 0, why: 'Less body weight to push.' },
      { q: 'Elbows should point…', options: ['Straight out to the sides', 'Back at about 45°', 'Forward'], answer: 1, why: 'Easier on the shoulders.' },
    ],
    challenge: 'Find the lowest height where you can do 10 perfect push-ups. Write it down.',
    deeper: {
      title: 'Why elbows at 45°',
      body: [
        'With elbows flared straight out, the shoulder is in a more vulnerable position under load. Tucking them back somewhat spreads the work between chest, shoulders and triceps.',
        'Strength grows through progressive overload: doing a bit more over time, by adding reps or using a harder angle. Small steps every week add up.',
      ],
    },
  },
  {
    id: 'glute-bridge',
    category: 'movement',
    title: 'The glute bridge',
    hook: 'Wake up the muscles that sitting puts to sleep.',
    minutes: 6,
    story: {
      title: 'Eight hours in a chair',
      body: 'A day of sitting leaves the hip flexors at the front short, and the glutes at the back hardly used. The glute bridge reverses both: it strengthens the back and opens the front.',
    },
    lesson: [
      'Lie on your back with knees bent and feet flat. Driving through your heels, lift your hips until your body forms a straight line from shoulders to knees.',
      'The squeeze should be in your bottom, not your lower back. If you feel it in your back, tuck your pelvis slightly and don’t lift as high.',
    ],
    steps: [
      'Lie on your back, knees bent, feet hip-width apart and close to your bottom.',
      'Press your lower back gently into the floor.',
      'Push through your heels and lift your hips.',
      'Squeeze your glutes at the top for two seconds.',
      'Lower slowly, one vertebra at a time.',
    ],
    example: {
      title: 'Harder version',
      body: 'Once 15 bridges are easy, try single-leg bridges: one foot on the floor, the other leg straight in the air.',
    },
    fact: 'The gluteus maximus is often described as the largest muscle in the human body.',
    activity: {
      type: 'timer',
      prompt: 'Follow along: 10 slow bridges.',
      shape: 'bar',
      rounds: 10,
      phases: [
        { label: 'Lift', seconds: 2 },
        { label: 'Squeeze', seconds: 2 },
        { label: 'Lower slowly', seconds: 3 },
      ],
    },
    quiz: [
      { q: 'Where should you feel the bridge?', options: ['Lower back', 'Glutes', 'Neck'], answer: 1, why: 'If it’s your back, adjust.' },
      { q: 'Push through your…', options: ['Toes', 'Heels', 'Hands'], answer: 1, why: 'Heels engage the glutes.' },
      { q: 'A harder version is…', options: ['Single-leg bridge', 'Faster bridges', 'Holding your breath'], answer: 0, why: 'One leg doubles the load.' },
    ],
    challenge: 'Do 15 bridges after your longest sitting session today.',
    deeper: {
      title: 'Hip extension',
      body: [
        'The bridge trains hip extension: pushing the hips forward. It’s the same action as standing up from a chair, climbing stairs and sprinting.',
        'Physiotherapists often include bridges in rehab for lower-back pain because they train the hips to do work the back might otherwise take on.',
      ],
    },
  },
  {
    id: 'reverse-lunge',
    category: 'movement',
    title: 'The reverse lunge',
    hook: 'Legs and balance in one move, gentle on the knees.',
    minutes: 7,
    story: {
      title: 'Why step backwards?',
      body: 'Forward lunges throw your weight onto the front knee as you land. Stepping back instead keeps your weight over the front foot. Many people find the reverse lunge easier to control.',
    },
    lesson: [
      'Step one foot back and lower until both knees are bent to about 90 degrees, back knee hovering above the floor. Push through the front heel to stand.',
      'Keep your torso upright and the front knee tracking over the middle of the foot.',
    ],
    steps: [
      'Stand tall, feet hip-width apart.',
      'Step your right foot back about a big stride.',
      'Lower until your back knee is just above the floor.',
      'Push through your left heel to return to standing.',
      'Repeat on the other side.',
    ],
    example: {
      title: 'Hold a wall',
      body: 'If balance is the hard part, rest one hand on a wall or chair. Strength comes first; balance follows.',
    },
    fact: 'Single-leg exercises like lunges train balance and expose differences between your left and right sides.',
    activity: {
      type: 'timer',
      prompt: 'Alternate legs. Three rounds.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Reverse lunges, alternating', seconds: 45 },
        { label: 'Rest', seconds: 30 },
      ],
    },
    quiz: [
      { q: 'Which foot moves?', options: ['The front foot steps forward', 'One foot steps back', 'Both jump'], answer: 1, why: 'That’s the “reverse”.' },
      { q: 'How low?', options: ['Back knee just above the floor', 'A tiny dip', 'Knee slams the floor'], answer: 0, why: 'About 90° at both knees.' },
      { q: 'Push up through the…', options: ['Front heel', 'Back toes', 'Hands'], answer: 0, why: 'The front leg does the work.' },
    ],
    challenge: 'Do 10 lunges per leg today. Notice if one side feels weaker.',
    deeper: {
      title: 'Left vs right',
      body: [
        'Most people have a stronger side. Two-leg exercises like squats let the strong side quietly take over; single-leg work makes each side carry its own load.',
        'If one side is clearly weaker, start each set with that side and match its reps on the stronger side.',
      ],
    },
  },
  {
    id: 'one-leg-balance',
    category: 'movement',
    title: 'Train your balance',
    hook: 'Thirty seconds on one leg, eyes open, then closed.',
    minutes: 5,
    story: {
      title: 'The sock test',
      body: 'Try putting on a sock while standing on one leg. If you wobble or grab the wall, you’re not alone. Balance is a skill, and like any skill it fades if you don’t use it and improves quickly when you do.',
    },
    lesson: [
      'Balance comes from three sources working together: your eyes, your inner ear, and sensors in your muscles and joints that feel where your body is.',
      'Closing your eyes removes one source, which makes the others work harder. That’s why it’s so much more difficult, and such good training.',
    ],
    steps: [
      'Stand near a wall or counter for safety.',
      'Lift one foot slightly off the floor.',
      'Hold for 30 seconds, eyes fixed on a point ahead.',
      'Switch legs.',
      'When that’s easy, try it with eyes closed.',
    ],
    example: {
      title: 'Toothbrush training',
      body: 'Stand on one leg while you brush your teeth, switching halfway. That’s four minutes of balance practice a day with no extra time.',
    },
    fact: 'Balance tends to decline with age, which is why falls prevention programmes often include balance exercises.',
    activity: {
      type: 'timer',
      prompt: 'Stay near a wall. Follow the phases.',
      shape: 'bar',
      rounds: 2,
      phases: [
        { label: 'Left leg, eyes open', seconds: 30 },
        { label: 'Right leg, eyes open', seconds: 30 },
        { label: 'Left leg, eyes closed', seconds: 15 },
        { label: 'Right leg, eyes closed', seconds: 15 },
      ],
    },
    quiz: [
      { q: 'Which is NOT a source of balance?', options: ['Eyes', 'Inner ear', 'Hair length'], answer: 2, why: 'Eyes, inner ear and body sensors.' },
      { q: 'Why is eyes-closed harder?', options: ['You lose one balance source', 'It isn’t harder', 'You get sleepy'], answer: 0, why: 'The other systems must work harder.' },
      { q: 'An easy daily habit is…', options: ['Balance while brushing teeth', 'Balance while driving', 'Balance on stairs'], answer: 0, why: 'Safe and free time.' },
    ],
    challenge: 'Brush your teeth on one leg tonight.',
    deeper: {
      title: 'Proprioception',
      body: [
        'Proprioception is your sense of where your body parts are without looking. Receptors in muscles, tendons and joints report position and tension to the brain constantly.',
        'Standing on softer or uneven surfaces, like a cushion, challenges proprioception further. Physiotherapists use this after ankle sprains to retrain it.',
      ],
    },
  },
  {
    id: 'hamstring-stretch',
    category: 'movement',
    title: 'Stretch your hamstrings properly',
    hook: 'Hinge, don’t hunch, and stay there a while.',
    minutes: 6,
    story: {
      title: 'Reaching for the toes',
      body: 'Ask someone to stretch their hamstrings and they’ll usually curl down to grab their toes, rounding the back. They feel the stretch mostly in the spine. A small change in posture moves it to the back of the thighs.',
    },
    lesson: [
      'Your hamstrings run down the back of the thigh, from the pelvis to below the knee. To stretch them, tilt the pelvis forward with a flat back, like the hip hinge.',
      'Hold a static stretch gently, without bouncing, for about 15 to 30 seconds. A mild pulling feeling is right; sharp pain is not.',
    ],
    steps: [
      'Put one heel on a low step, leg straight, toes up.',
      'Keep your back long and flat.',
      'Hinge forward from the hips until you feel a gentle pull behind the thigh.',
      'Hold and breathe for 20 to 30 seconds. Don’t bounce.',
      'Switch legs.',
    ],
    example: {
      title: 'The flat-back check',
      body: 'Imagine balancing a cup on your lower back. If you’d spill it, you’re rounding. Bend from the hips instead.',
    },
    fact: 'Many guidelines recommend holding static stretches for roughly 10 to 30 seconds.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Bouncing deepens a stretch safely.', answer: false, why: 'Hold steadily; bouncing can strain the muscle.' },
        { text: 'A flat back moves the stretch to the hamstrings.', answer: true, why: 'Hinging tilts the pelvis.' },
        { text: 'Sharp pain means it’s working.', answer: false, why: 'A gentle pull is right; pain means back off.' },
        { text: 'Hamstrings run down the back of the thigh.', answer: true, why: 'From the pelvis to below the knee.' },
      ],
    },
    quiz: [
      { q: 'How long should you hold?', options: ['2 seconds', 'About 15 to 30 seconds', '5 minutes'], answer: 1, why: 'A common recommendation.' },
      { q: 'What should you avoid?', options: ['Breathing', 'Bouncing', 'Switching legs'], answer: 1, why: 'Hold steady.' },
      { q: 'Hinge from the…', options: ['Neck', 'Hips', 'Knees'], answer: 1, why: 'Keep the back flat.' },
    ],
    challenge: 'Hold the step stretch for 30 seconds per leg after a walk today.',
    deeper: {
      title: 'Stretching and injury',
      body: [
        'Research on whether stretching before exercise prevents injury is mixed. A dynamic warm-up, moving through the range of motion, is generally preferred before activity.',
        'Long static holds fit better after exercise or as a separate flexibility session, when muscles are warm.',
      ],
    },
  },
  {
    id: 'thoracic-rotation',
    category: 'movement',
    title: 'The open-book stretch',
    hook: 'Unlock a stiff upper back in two minutes.',
    minutes: 5,
    story: {
      title: 'Turning to look behind',
      body: 'Reversing a car, many people turn their whole body because their upper back barely rotates. Hours hunched over desks stiffen the middle of the spine. The open-book stretch gives that movement back.',
    },
    lesson: [
      'The thoracic spine, your upper and middle back, is built to rotate. When it stiffens, the neck and lower back often compensate.',
      'The open-book stretch rotates the upper back while your knees and hips stay still, so the movement goes where it’s needed.',
    ],
    steps: [
      'Lie on your side, knees bent at 90° and stacked, arms straight out in front, palms together.',
      'Keep your knees together on the floor.',
      'Lift the top arm up and over like opening a book, following your hand with your eyes.',
      'Let it sink toward the floor behind you. Breathe out.',
      'Close the book slowly. Do 8 per side.',
    ],
    example: {
      title: 'Desk version',
      body: 'Sitting tall, cross your arms over your chest and rotate your upper body left and right, keeping your hips facing forward.',
    },
    fact: 'Your thoracic spine has 12 vertebrae, each connected to a pair of ribs.',
    activity: {
      type: 'timer',
      prompt: 'Follow along: 6 slow open-books per side.',
      shape: 'bar',
      rounds: 6,
      phases: [
        { label: 'Open, eyes follow your hand', seconds: 4 },
        { label: 'Breathe out, sink', seconds: 3 },
        { label: 'Close slowly', seconds: 3 },
      ],
    },
    quiz: [
      { q: 'What is the thoracic spine?', options: ['Neck', 'Upper and middle back', 'Lower back'], answer: 1, why: 'The 12 rib-bearing vertebrae.' },
      { q: 'What stays still in the open-book?', options: ['Knees and hips', 'Arms', 'Eyes'], answer: 0, why: 'So the rotation comes from the upper back.' },
      { q: 'How many thoracic vertebrae?', options: ['7', '12', '5'], answer: 1, why: 'Twelve, each with a pair of ribs.' },
    ],
    challenge: 'Do the desk version every time you stand up from your computer today.',
    deeper: {
      title: 'Why the neck pays the price',
      body: [
        'If the upper back can’t rotate, turning to look behind you relies more on the neck and lower back. The lumbar spine has limited rotation, so forcing it there isn’t ideal.',
        'Breathing out during the stretch helps the ribs drop and the muscles relax, which is why the cue “breathe out and sink” matters.',
      ],
    },
  },
  {
    id: 'wall-angels',
    category: 'movement',
    title: 'Wall angels',
    hook: 'A snow angel standing up, and harder than it looks.',
    minutes: 5,
    story: {
      title: 'The phone shoulders',
      body: 'Hours of looking at phones roll the shoulders forward. Wall angels pull them back and show you, honestly, how stiff your shoulders have become.',
    },
    lesson: [
      'Stand with your back against a wall and slide your arms up and down like a snow angel, keeping your arms in contact with the wall.',
      'It trains the muscles that pull the shoulder blades back and down, and stretches the chest. If your arms can’t touch the wall, that’s fine: work within the range you have.',
    ],
    steps: [
      'Stand with your heels a few centimetres from a wall; bottom, upper back and head touching it.',
      'Raise your arms into a goalpost shape, backs of the hands toward the wall.',
      'Slowly slide your arms up, keeping contact as much as you can.',
      'Slide back down to the goalpost.',
      'Do 10 slow reps without arching your lower back.',
    ],
    example: {
      title: 'The honest test',
      body: 'Many people can’t keep their wrists on the wall in the goalpost position at first. That’s exactly the stiffness this exercise targets.',
    },
    fact: 'The shoulder is the most mobile joint in the human body, which also makes it easy to lose range when it isn’t used fully.',
    activity: {
      type: 'timer',
      prompt: 'Follow along: 10 slow wall angels.',
      shape: 'bar',
      rounds: 10,
      phases: [
        { label: 'Slide up', seconds: 3 },
        { label: 'Slide down', seconds: 3 },
      ],
    },
    quiz: [
      { q: 'What should stay against the wall?', options: ['Bottom, upper back, head', 'Only hands', 'Nothing'], answer: 0, why: 'That keeps posture honest.' },
      { q: 'What does it train?', options: ['Pulling the shoulder blades back and down', 'Grip', 'Calves'], answer: 0, why: 'It counters rounded shoulders.' },
      { q: 'If your arms can’t touch the wall…', options: ['Force them', 'Work in your range', 'Give up'], answer: 1, why: 'Range improves with practice.' },
    ],
    challenge: 'Do 10 wall angels before lunch.',
    deeper: {
      title: 'Scapular rhythm',
      body: [
        'Raising your arm overhead isn’t only the shoulder joint moving: the shoulder blade rotates upward too. Coaches call this scapulohumeral rhythm.',
        'When the shoulder blades are stuck in a forward-tipped position, that rhythm suffers. Wall angels and rows help restore it.',
      ],
    },
  },
  {
    id: 'brisk-walking',
    category: 'movement',
    title: 'Walk briskly',
    hook: 'The most underrated exercise is the one you already do.',
    minutes: 5,
    story: {
      title: 'The 10-minute bonus',
      body: 'Turning part of your daily walk from a stroll into a brisk pace costs no money, no gym and almost no time. Health guidelines count it as moderate exercise.',
    },
    lesson: [
      'Brisk walking means a pace where your breathing is faster but you can still talk, though not sing. That’s moderate-intensity activity.',
      'The World Health Organization recommends adults get at least 150 to 300 minutes of moderate activity a week. That’s about 22 to 43 minutes a day, and it can be split into shorter walks.',
    ],
    steps: [
      'Stand tall, eyes ahead, not at your phone.',
      'Let your arms swing naturally, elbows bent.',
      'Take quicker steps rather than longer ones.',
      'Find the “talk but not sing” pace.',
      'Hold it for 10 minutes.',
    ],
    example: {
      title: 'The talk test',
      body: 'If you can sing a song comfortably, you’re strolling. If you can only gasp a few words, it’s vigorous. In between is brisk.',
    },
    fact: 'WHO guidelines say any amount of physical activity is better than none.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Brisk walking counts as moderate exercise.', answer: true, why: 'It’s a classic moderate activity.' },
        { text: 'At a brisk pace you can still talk but not sing.', answer: true, why: 'That’s the talk test.' },
        { text: 'Activity only counts in sessions of an hour or more.', answer: false, why: 'Shorter bouts add up too.' },
        { text: 'The WHO suggests at least 150 minutes of moderate activity a week.', answer: true, why: '150 to 300 minutes for adults.' },
      ],
    },
    quiz: [
      { q: 'Brisk pace means you can…', options: ['Sing', 'Talk but not sing', 'Only gasp'], answer: 1, why: 'Moderate intensity.' },
      { q: 'WHO weekly target for moderate activity?', options: ['30 minutes', '150 to 300 minutes', '1,000 minutes'], answer: 1, why: 'For adults.' },
      { q: 'To walk faster, take…', options: ['Quicker steps', 'Huge strides', 'Fewer steps'], answer: 0, why: 'Over-striding is less efficient.' },
    ],
    challenge: 'Make 10 minutes of today’s walking brisk.',
    deeper: {
      title: 'Why moderate activity matters',
      body: [
        'Regular moderate activity is linked with lower risk of heart disease, type 2 diabetes and depression, according to WHO and many large studies.',
        'The biggest benefits come from going from doing nothing to doing something. Adding a little activity matters more than reaching an exact number.',
      ],
    },
  },
];
