import type { Lesson } from '../types';

export const DANCE_2: Lesson[] = [
  {
    id: 'waltz-box',
    category: 'dance',
    title: 'The waltz box step',
    hook: 'ONE-two-three, ONE-two-three: draw a square with your feet.',
    minutes: 8,
    story: {
      title: 'The scandalous dance',
      body: 'When the waltz spread through Europe around 1800, critics called it shocking: couples held each other closely and spun around the room. Today it’s the first dance many people learn for weddings.',
    },
    lesson: [
      'Waltz music is in 3/4 time: three beats per bar, with the strongest on beat one. The box step uses six steps, two bars, to trace a square on the floor.',
      'Each half has the same shape: step, step to the side, close your feet together. Keep the first step of each bar a little stronger.',
    ],
    steps: [
      'Count 1: step forward with your left foot.',
      'Count 2: step diagonally forward-right with your right foot, so it’s to the side.',
      'Count 3: bring your left foot beside your right.',
      'Count 4: step back with your right foot.',
      'Counts 5 and 6: left foot to the side and back, then bring the right foot to close.',
    ],
    example: {
      title: 'Find the 1',
      body: 'Put on any waltz, like “The Blue Danube”. Clap only on the strong beat: ONE-two-three. Once you can clap it, step it.',
    },
    fact: 'Johann Strauss II, “the Waltz King”, wrote “The Blue Danube” in 1866.',
    activity: {
      type: 'beats',
      prompt: 'Step the box with the counter.',
      bpm: 84,
      counts: ['L fwd', 'R side', 'L tog', 'R back', 'L side', 'R tog'],
    },
    quiz: [
      { q: 'Waltz is in which time?', options: ['4/4', '3/4', '2/4'], answer: 1, why: 'Three beats per bar.' },
      { q: 'How many steps in a full box?', options: ['4', '6', '8'], answer: 1, why: 'Two bars of three.' },
      { q: 'Which beat is strongest?', options: ['1', '2', '3'], answer: 0, why: 'ONE-two-three.' },
    ],
    challenge: 'Dance four boxes in a row to a waltz without looking at your feet.',
    deeper: {
      title: 'Rise and fall',
      body: [
        'Ballroom waltz adds “rise and fall”: you lower into a slight knee bend on beat one, rise onto the balls of your feet through two and three, and lower again at the end of three. It gives the dance its swaying look.',
        'Viennese waltz is the fast original, with continuous turning. The slower “English” waltz developed in the early 20th century.',
      ],
    },
  },
  {
    id: 'cha-cha',
    category: 'dance',
    title: 'The cha-cha basic',
    hook: 'Two, three, cha-cha-cha.',
    minutes: 10,
    story: {
      title: 'A name from the shuffle',
      body: 'Cha-cha-chá came from Cuba in the early 1950s, associated with the violinist and bandleader Enrique Jorrín. The name is often said to imitate the sound of dancers’ feet shuffling on the quick “cha-cha-cha” steps.',
    },
    lesson: [
      'In ballroom cha-cha, you start the basic on count 2. Counts 2 and 3 are a rock step (step and replace weight); counts 4-and-1 are a quick triple step called a chassé: “cha-cha-cha”.',
      'The front half rocks forward, the back half rocks back. Keep the triple steps small and quick.',
    ],
    steps: [
      '2: rock forward onto your left foot.',
      '3: shift your weight back onto your right foot.',
      '4 & 1: chassé to the left: left side, right together, left side.',
      '2, 3: rock back onto your right foot, then shift weight forward to the left.',
      '4 & 1: chassé to the right: right side, left together, right side.',
    ],
    example: {
      title: 'Say it, then step it',
      body: 'Say “rock, step, cha-cha-cha” out loud with a song. The words carry the rhythm before your feet do.',
    },
    fact: 'Ballroom cha-cha is danced to music around 120 beats per minute.',
    activity: {
      type: 'beats',
      prompt: 'Each cell is one step. The “cha-cha-cha” cells come quicker in real music.',
      bpm: 80,
      counts: ['L rock fwd', 'R', 'L side', 'R tog', 'L side', 'R rock back', 'L', 'R side', 'L tog', 'R side'],
    },
    quiz: [
      { q: 'On which count does the basic start?', options: ['1', '2', '4'], answer: 1, why: 'Ballroom cha-cha starts on 2.' },
      { q: 'What is a chassé?', options: ['A spin', 'A quick side-together-side triple step', 'A jump'], answer: 1, why: 'The “cha-cha-cha”.' },
      { q: 'Where does cha-cha come from?', options: ['Cuba', 'Brazil', 'Spain'], answer: 0, why: 'Early 1950s Cuba.' },
    ],
    challenge: 'Dance the basic through one whole cha-cha song.',
    deeper: {
      title: 'Cuban motion',
      body: [
        'The characteristic hip movement comes from the knees, not the hips: bending one knee while straightening the other lets the hips settle naturally. Coaches call it Cuban motion.',
        'Social (club) cha-cha and ballroom cha-cha differ in style and sometimes in which beat the basic starts on. Both share the rock step and triple step.',
      ],
    },
  },
  {
    id: 'country-two-step',
    category: 'dance',
    title: 'The country two-step',
    hook: 'Quick, quick, slow, slow, around the floor.',
    minutes: 7,
    story: {
      title: 'Around the dance hall',
      body: 'In a Texas dance hall, couples don’t stay in one spot. They travel counter-clockwise around the floor in a big circle, everyone moving in the same direction like traffic. The step that carries them is the two-step.',
    },
    lesson: [
      'The two-step rhythm is quick-quick-slow-slow, six beats in total: two quick steps of one beat each, and two slow steps of two beats each.',
      'You travel forward the whole time. The quicks are smaller, the slows are longer, gliding steps.',
    ],
    steps: [
      'Quick (1): left foot forward.',
      'Quick (2): right foot forward.',
      'Slow (3-4): left foot forward, hold the extra beat.',
      'Slow (5-6): right foot forward, hold the extra beat.',
      'Repeat, travelling counter-clockwise around the room.',
    ],
    example: {
      title: 'Line of dance',
      body: 'The counter-clockwise flow is called the line of dance. Faster couples pass on the outside; slower ones stay toward the centre.',
    },
    fact: 'Many dance halls follow the same counter-clockwise line of dance used in ballroom dancing.',
    activity: {
      type: 'beats',
      prompt: 'Quick, quick, slow, slow. “Hold” keeps the slow step going.',
      bpm: 100,
      counts: ['L fwd', 'R fwd', 'L fwd', 'pause', 'R fwd', 'pause'],
    },
    quiz: [
      { q: 'The two-step rhythm is…', options: ['Slow-slow-quick', 'Quick-quick-slow-slow', 'All quick'], answer: 1, why: 'Six beats in total.' },
      { q: 'Couples travel…', options: ['Clockwise', 'Counter-clockwise', 'In place'], answer: 1, why: 'The line of dance.' },
      { q: 'How many beats is a slow step?', options: ['1', '2', '4'], answer: 1, why: 'Slow = two beats.' },
    ],
    challenge: 'Walk the two-step pattern down your hallway to a country song.',
    deeper: {
      title: 'Lead and follow',
      body: [
        'In partner two-step, the leader usually walks forward and the follower backward. The leader signals turns through the frame of the arms rather than by pulling.',
        'Because the basic is so simple, two-step is a common first partner dance for practising leading and following.',
      ],
    },
  },
  {
    id: 'merengue',
    category: 'dance',
    title: 'The merengue march',
    hook: 'If you can walk on the spot, you can dance merengue.',
    minutes: 6,
    story: {
      title: 'The national dance',
      body: 'Merengue is the national dance of the Dominican Republic. At parties there, grandparents and toddlers dance it side by side, because the basic is just a march.',
    },
    lesson: [
      'Merengue has a steady, even beat, and you take a step on every one: left, right, left, right. There are no pauses and no quick-quicks.',
      'The style comes from the hips. As you step onto each foot, bend that knee slightly and let the opposite hip settle out. Keep your upper body calm.',
    ],
    steps: [
      'March on the spot: left, right, left, right, one step per beat.',
      'Keep your steps small and your feet close to the floor.',
      'Bend the knee as you put weight on each foot.',
      'Let the hips sway naturally from the knee action.',
      'Try marching side to side, then in a slow circle.',
    ],
    example: {
      title: 'Turning together',
      body: 'Partners keep marching while turning in a circle, holding both hands. Because the footwork never changes, couples can focus on turns and arm patterns.',
    },
    fact: 'UNESCO added merengue music and dance to its list of Intangible Cultural Heritage in 2016.',
    activity: {
      type: 'beats',
      prompt: 'One step per beat. Hips follow the knees.',
      bpm: 110,
      counts: ['L', 'R', 'L', 'R', 'L', 'R', 'L', 'R'],
    },
    quiz: [
      { q: 'How often do you step in merengue?', options: ['Every beat', 'Every other beat', 'Only on 1'], answer: 0, why: 'A steady march.' },
      { q: 'Where does the hip motion come from?', options: ['Pushing the hips', 'Bending the knees', 'The shoulders'], answer: 1, why: 'Knee action moves the hips.' },
      { q: 'Merengue is the national dance of…', options: ['Cuba', 'The Dominican Republic', 'Mexico'], answer: 1, why: 'And UNESCO-listed since 2016.' },
    ],
    challenge: 'Merengue-march through one whole song, adding a slow turn.',
    deeper: {
      title: 'Why it’s so social',
      body: [
        'Because the basic never changes, merengue is often the first dance taught at Latin socials. It lets beginners join immediately.',
        'Dancers build variety with arm patterns: turns under the arm, pretzels and hammerlocks, all while the feet keep marching.',
      ],
    },
  },
  {
    id: 'step-touch',
    category: 'dance',
    title: 'Step-touch with style',
    hook: 'The simplest step in dance, made to look good.',
    minutes: 5,
    story: {
      title: 'Back row of the stage',
      body: 'Watch backup singers behind a lead vocalist: many of them are doing one move all song, a step-touch, but with rhythm and arms it looks like choreography. Simple done well beats complex done badly.',
    },
    lesson: [
      'Step to the side with one foot, then bring the other foot to touch beside it, without putting weight on it. Repeat to the other side.',
      'Style comes from three extras: bend your knees on the step, let your shoulders follow the direction, and add arms such as a clap or a snap on the touch.',
    ],
    example: {
      title: 'Party version',
      body: 'Step right, touch, step left, touch. Then double it: two steps right, two left. Add a clap on each touch, and you’re dancing.',
    },
    fact: 'Step-touch is a basic move in many line dances, aerobics classes and stage choreography.',
    activity: {
      type: 'beats',
      prompt: 'Step-touch side to side.',
      bpm: 100,
      counts: ['R side', 'L tap', 'L side', 'R tap', 'R side', 'L tap', 'L side', 'R tap'],
    },
    quiz: [
      { q: 'On the touch, the foot…', options: ['Takes weight', 'Doesn’t take weight', 'Kicks'], answer: 1, why: 'It just touches.' },
      { q: 'What adds style?', options: ['Bent knees and arms', 'Locked knees', 'Looking at your feet'], answer: 0, why: 'Bounce, shoulders and arms.' },
      { q: 'Which way do you step first here?', options: ['Right', 'Forward', 'Back'], answer: 0, why: 'Right side, then left.' },
    ],
    challenge: 'Add a clap on every touch for one full song.',
    deeper: {
      title: 'Groove',
      body: [
        'Dancers talk about “the groove”: a constant bounce in the knees on every beat. Even a step-touch looks alive when the body bounces with the music.',
        'Try bouncing down on the beat (a “down” groove) and then up on the beat (an “up” groove). Different styles favour one or the other.',
      ],
    },
  },
  {
    id: 'spotting-turns',
    category: 'dance',
    title: 'Spotting: turn without dizziness',
    hook: 'The trick dancers use to spin without falling over.',
    minutes: 7,
    story: {
      title: 'The ballerina’s head',
      body: 'Watch a ballet dancer doing many turns in a row and you’ll notice the head seems to stay still, then whip around. That’s spotting, and it’s why they can stop and walk straight afterwards.',
    },
    lesson: [
      'To spot, fix your eyes on a point in front of you. As your body turns, keep your head facing that spot as long as you can, then whip your head around faster than your body to find the spot again.',
      'This gives your eyes a stable reference on every turn, which reduces dizziness and helps you keep your direction.',
    ],
    steps: [
      'Pick a spot at eye level straight ahead.',
      'Without turning your body, practise turning just your head away and quickly back.',
      'Now turn slowly on the spot in small steps, holding your gaze as long as possible.',
      'Snap your head around to find the spot again before your body arrives.',
      'Speed up gradually.',
    ],
    example: {
      title: 'Start with walking turns',
      body: 'Do four slow walking turns, spotting each time, before attempting a turn on one foot. Speed comes last.',
    },
    fact: 'Spotting is taught in ballet, jazz, figure skating and many other forms that involve turns.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Spotting keeps your eyes on one point as long as possible.', answer: true, why: 'Then the head whips around.' },
        { text: 'Your head turns slower than your body.', answer: false, why: 'The head whips around faster to find the spot.' },
        { text: 'Spotting helps reduce dizziness.', answer: true, why: 'The eyes get a stable reference.' },
        { text: 'You should start practising at full speed.', answer: false, why: 'Slow walking turns first.' },
      ],
    },
    quiz: [
      { q: 'Where do you look?', options: ['At the floor', 'At a fixed spot ahead', 'Up'], answer: 1, why: 'A stable reference point.' },
      { q: 'When does the head turn?', options: ['First, quickly', 'Last, quickly', 'With the body evenly'], answer: 1, why: 'It stays, then snaps around.' },
      { q: 'Why does it help?', options: ['Gives the eyes a stable reference', 'Makes you taller', 'Looks cooler'], answer: 0, why: 'Less disorientation.' },
    ],
    challenge: 'Do 4 spotted walking turns in each direction.',
    deeper: {
      title: 'Inside the inner ear',
      body: [
        'Turning sets fluid in the inner ear’s semicircular canals moving. When you stop, the fluid keeps moving briefly, which your brain reads as still spinning: dizziness.',
        'Spotting doesn’t stop the inner ear signal, but it gives the eyes clear, stable information, which helps the brain stay oriented.',
      ],
    },
  },
  {
    id: 'east-coast-swing',
    category: 'dance',
    title: 'East Coast Swing',
    hook: 'Triple step, triple step, rock step.',
    minutes: 8,
    story: {
      title: 'Swing era ballrooms',
      body: 'During the swing era of the 1930s and 40s, big bands filled ballrooms across America. East Coast Swing grew out of the Lindy Hop as a simpler dance for crowded floors and beginners.',
    },
    lesson: [
      'The triple-step basic takes six counts: a triple step (1-and-2), another triple step (3-and-4), and a rock step (5, 6).',
      'A triple step is three small steps in two beats: side, together, side. The rock step is a step back and a replace forward.',
    ],
    steps: [
      '1 & 2: triple step to the left: left, right, left.',
      '3 & 4: triple step to the right: right, left, right.',
      '5: rock back on the left foot.',
      '6: replace weight forward onto the right foot.',
      'Repeat with a bounce on every beat.',
    ],
    example: {
      title: 'Single-step version',
      body: 'If the triples feel fast, replace each with one step: side, side, rock step. That’s the six-count single-step basic, often taught first.',
    },
    fact: 'The Lindy Hop developed in Harlem’s ballrooms such as the Savoy in the late 1920s and 1930s.',
    activity: {
      type: 'beats',
      prompt: 'Two triple steps, then a rock step.',
      bpm: 96,
      counts: ['L side', 'R tog', 'L side', 'R side', 'L tog', 'R side', 'L back', 'R'],
    },
    quiz: [
      { q: 'How many counts is the basic?', options: ['4', '6', '8'], answer: 1, why: 'Two triples and a rock step.' },
      { q: 'A triple step is…', options: ['Three steps in two beats', 'Three jumps', 'One big step'], answer: 0, why: 'Side, together, side.' },
      { q: 'East Coast Swing grew out of…', options: ['The Lindy Hop', 'Tango', 'Waltz'], answer: 0, why: 'A simplified swing dance.' },
    ],
    challenge: 'Dance the single-step basic, then the triple-step basic, to one swing song.',
    deeper: {
      title: 'Six-count vs eight-count',
      body: [
        'East Coast Swing uses six-count patterns, while Lindy Hop’s signature moves, like the swing out, use eight counts. Many dancers learn ECS first and add Lindy later.',
        'Swing music emphasises beats 2 and 4. Clapping on 2 and 4 while you dance helps you feel the swing.',
      ],
    },
  },
  {
    id: 'bachata',
    category: 'dance',
    title: 'The bachata basic',
    hook: 'Three steps and a tap, side to side.',
    minutes: 7,
    story: {
      title: 'From the barrio to the world',
      body: 'Bachata music began in the Dominican Republic and was long dismissed as music of the poor. From the 1990s on it reached the world’s dance floors. UNESCO listed it as Intangible Cultural Heritage in 2019.',
    },
    lesson: [
      'The basic travels side to side over eight counts: step, together, step, and a tap with a little hip on 4; then the same to the other side, tapping on 8.',
      'Keep your steps small and your knees soft. The tap on 4 and 8 is where the character shows: a small hip lift or pop.',
    ],
    steps: [
      '1: step left with your left foot.',
      '2: bring your right foot to your left.',
      '3: step left again.',
      '4: tap your right foot beside your left, lifting the hip.',
      '5 to 8: mirror it to the right, tapping with the left foot on 8.',
    ],
    example: {
      title: 'In a box',
      body: 'Once the side basic feels easy, try it forward and back: the same step-together-step-tap, but travelling forward for four counts and back for four.',
    },
    fact: 'UNESCO added bachata music and dance to its Intangible Cultural Heritage list in 2019.',
    activity: {
      type: 'beats',
      prompt: 'Side, together, side, tap. Then the other way.',
      bpm: 120,
      counts: ['L side', 'R tog', 'L side', 'R tap', 'R side', 'L tog', 'R side', 'L tap'],
    },
    quiz: [
      { q: 'On which counts is the tap?', options: ['1 and 5', '4 and 8', '2 and 6'], answer: 1, why: 'The accent with a little hip.' },
      { q: 'Bachata comes from…', options: ['The Dominican Republic', 'Argentina', 'Portugal'], answer: 0, why: 'Like merengue.' },
      { q: 'The basic moves…', options: ['Side to side', 'In a big circle', 'Only forward'], answer: 0, why: 'Then forward and back.' },
    ],
    challenge: 'Dance the side basic through one bachata song.',
    deeper: {
      title: 'Styles',
      body: [
        'Dominican bachata keeps lots of quick footwork and syncopation. “Sensual” bachata, developed in Spain, adds body waves and close partner work. Many socials play both.',
        'Bachata music features a distinctive requinto, a lead guitar with bright, picked melodies, plus bongos and güira.',
      ],
    },
  },
];
