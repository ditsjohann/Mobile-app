import type { Lesson } from '../types';

export const SKILL_2: Lesson[] = [
  {
    id: 'sharpen-knife',
    category: 'skill',
    title: 'Sharpen a knife on a whetstone',
    hook: 'A sharp knife is a safe knife. Here’s how to get one.',
    minutes: 12,
    story: {
      title: 'The tomato test',
      body: 'Cooks often test a blade on a ripe tomato. A dull knife squashes it before the skin gives way. A sharp one slides through under its own weight. The difference is a few minutes on a stone.',
    },
    lesson: [
      'Sharpening grinds away a little steel so that the two sides of the blade meet at a fine edge again. A whetstone does this with abrasive grit: coarse grit reshapes, fine grit polishes.',
      'The most important thing is a steady angle. Many kitchen knives are sharpened at roughly 15 to 20 degrees per side. Consistency matters more than the exact number.',
    ],
    steps: [
      'Soak or wet the stone as its maker recommends, and set it on a damp towel so it can’t slide.',
      'Hold the blade at about 15 to 20 degrees to the stone. Two stacked coins under the spine is a rough guide.',
      'Push the edge across the stone, heel to tip, with light, even pressure. Do 10 strokes.',
      'Feel for a tiny ridge of metal (a burr) along the opposite side. That means you’ve reached the edge.',
      'Switch sides, repeat, then finish with lighter strokes on the finer side of the stone.',
    ],
    example: {
      title: 'Honing is not sharpening',
      body: 'The steel rod that comes with knife sets mostly realigns a rolled edge rather than removing metal. Hone often; sharpen on a stone every few months.',
    },
    fact: 'Most whetstones are graded by grit number: lower numbers like 400 are coarse, higher numbers like 6000 are fine.',
    activity: {
      type: 'order',
      prompt: 'Put the sharpening steps in order.',
      items: ['Wet the stone and set it on a towel', 'Find a steady angle', 'Stroke heel to tip on the coarse side', 'Check for a burr', 'Repeat on the other side, finish on the fine side'],
    },
    quiz: [
      { q: 'What matters most when sharpening?', options: ['Pressing very hard', 'A steady angle', 'Going as fast as possible'], answer: 1, why: 'A consistent angle forms a clean edge.' },
      { q: 'What does the burr tell you?', options: ['The stone is worn out', 'You’ve ground all the way to the edge', 'The knife is ruined'], answer: 1, why: 'A burr forms when the bevel reaches the edge.' },
      { q: 'A honing rod mainly…', options: ['Removes lots of metal', 'Realigns the edge', 'Polishes the handle'], answer: 1, why: 'Honing straightens a rolled edge between sharpenings.' },
    ],
    challenge: 'Sharpen your dullest knife, then try the tomato test.',
    deeper: {
      title: 'Why a sharp knife is safer',
      body: [
        'A dull edge needs more force, and force is what makes a knife skid off an onion skin into a finger. A sharp edge bites immediately, so your hands stay in control.',
        'Edge angle is a trade-off. A lower angle (around 15°) cuts more easily but wears faster; a higher angle (20° or more) is tougher and suits heavier knives used on bones or squash.',
      ],
    },
  },
  {
    id: 'clove-hitch',
    category: 'skill',
    title: 'Tie a clove hitch',
    hook: 'Two loops, ten seconds, a line tied to any post.',
    minutes: 6,
    story: {
      title: 'At the dock',
      body: 'A boat glides in, someone throws a line, and a deckhand drops two quick loops over a post. The boat is tied before anyone has stepped ashore. That knot is the clove hitch.',
    },
    lesson: [
      'A clove hitch fastens a rope to a post, rail or ring with two turns that cross over each other. It’s fast to tie and easy to adjust.',
      'It can slip if the load keeps changing direction, or if the post rotates. For anything important, finish it with a couple of half hitches around the standing part.',
    ],
    steps: [
      'Wrap the rope once around the post.',
      'Cross the working end over the first turn, making an X.',
      'Wrap around the post a second time.',
      'Tuck the end under that second turn, so it comes out beside the standing part, between the two wraps.',
      'Pull both ends tight. The X sits on the front of the post.',
    ],
    example: {
      title: 'Hanging a tarp',
      body: 'Tie a clove hitch around a tree for one corner of a tarp. Because it’s adjustable, you can slide it up the trunk to change the height before tightening.',
    },
    fact: 'Climbers often use a clove hitch to attach themselves to an anchor because the length can be adjusted without untying.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'A clove hitch is made of two turns around the post.', answer: true, why: 'Two turns that cross over each other.' },
        { text: 'It can never slip.', answer: false, why: 'It can slip under changing loads; back it up with half hitches.' },
        { text: 'It ties a rope to a post or rail.', answer: true, why: 'That’s exactly what a hitch is for.' },
      ],
    },
    quiz: [
      { q: 'A clove hitch is best for…', options: ['Joining two ropes', 'Tying a rope to a post', 'Making a fixed loop'], answer: 1, why: 'Hitches attach rope to objects.' },
      { q: 'How do you make it more secure?', options: ['Add half hitches', 'Wet the rope', 'Tie it looser'], answer: 0, why: 'A couple of half hitches stops it slipping.' },
      { q: 'What shape sits on the front of the post?', options: ['A circle', 'An X', 'A square'], answer: 1, why: 'The two crossing turns form an X.' },
    ],
    challenge: 'Tie a clove hitch around a chair leg five times, then do it with your eyes closed.',
    deeper: {
      title: 'Hitches vs bends vs loops',
      body: [
        'Knot names follow their job: a hitch ties rope to an object, a bend joins two ropes, and a loop (like the bowline) makes a fixed eye. Choosing the right family matters more than any single knot.',
        'You can also tie a clove hitch “in the bight”, without using the end: make two loops, put the second behind the first, and drop them over a post. That’s the dockside trick.',
      ],
    },
  },
  {
    id: 'touch-typing',
    category: 'skill',
    title: 'Start touch typing',
    hook: 'Stop looking at the keys. Your fingers already know more than you think.',
    minutes: 10,
    story: {
      title: 'The little bumps',
      body: 'Run your fingers over a keyboard and you’ll find two tiny ridges, on the F and the J. They’re there so your index fingers can find home without looking. Most people never notice them.',
    },
    lesson: [
      'Touch typing means typing without looking, with each finger responsible for its own column of keys. It starts from the home row: left fingers on A S D F, right fingers on J K L and the semicolon.',
      'Accuracy first, speed later. Typing slowly and correctly builds the muscle memory; rushing builds mistakes that are hard to unlearn.',
    ],
    steps: [
      'Rest your fingers on A S D F and J K L ; with thumbs on the space bar.',
      'Feel the bumps on F and J to check your position.',
      'Each finger reaches up and down only for the keys in its column, then returns home.',
      'Keep your eyes on the screen, not the keys.',
      'Practise 10 minutes a day on a typing tutor.',
    ],
    example: {
      title: 'Who presses E?',
      body: 'E sits above D, so it belongs to the left middle finger. I sits above K, so the right middle finger. Once each finger owns a column, every key has exactly one home.',
    },
    fact: 'The QWERTY layout dates from the 1870s typewriters of Christopher Latham Sholes.',
    activity: {
      type: 'input',
      prompt: 'Which home-row key does each finger rest on? Type the letter.',
      questions: [
        { q: 'Left index finger', answers: ['f'] },
        { q: 'Right index finger', answers: ['j'] },
        { q: 'Left little finger', answers: ['a'] },
        { q: 'Right middle finger', answers: ['k'] },
      ],
    },
    quiz: [
      { q: 'Which keys have the little bumps?', options: ['A and ;', 'F and J', 'G and H'], answer: 1, why: 'They mark home for your index fingers.' },
      { q: 'What should you focus on first?', options: ['Speed', 'Accuracy', 'Using one finger'], answer: 1, why: 'Accurate habits become fast habits.' },
      { q: 'Which finger types E?', options: ['Left middle', 'Left index', 'Right middle'], answer: 0, why: 'E is above D, the left middle finger’s home.' },
    ],
    challenge: 'Type one paragraph today without looking down once, however slow it is.',
    deeper: {
      title: 'Why it gets faster',
      body: [
        'At first every keystroke is a conscious decision. With repetition, common letter pairs and whole words become single motor “chunks”, which is why experienced typists slow down on unfamiliar words.',
        'Looking at the keys breaks that loop: your eyes take over a job your fingers should be learning. Covering your hands with a cloth is an old typing-class trick.',
      ],
    },
  },
  {
    id: 'bike-puncture',
    category: 'skill',
    title: 'Fix a bike puncture',
    hook: 'Twenty minutes, a patch kit, and you’re rolling again.',
    minutes: 20,
    story: {
      title: 'Halfway home',
      body: 'A soft thump, a wobble, and the back wheel goes flat ten kilometres from home. Riders who carry a patch kit and two tyre levers shrug and get to work. Everyone else starts walking.',
    },
    lesson: [
      'Most punctures are a small hole in the inner tube. You find the hole, roughen the rubber around it, apply glue, let it go tacky, and press on a patch.',
      'The most important step is finding what caused it. If a thorn or glass shard is still stuck in the tyre, your new patch will be punctured straight away.',
    ],
    steps: [
      'Take the wheel off and let out any remaining air.',
      'Use tyre levers to lift one side of the tyre off the rim, and pull out the tube.',
      'Pump a little air in and listen or feel for the leak; in water, look for bubbles.',
      'Roughen the area, spread glue, wait until it’s tacky, then press the patch on firmly.',
      'Run your fingers inside the tyre to find and remove the cause, then refit and inflate.',
    ],
    example: {
      title: 'Two holes side by side',
      body: 'A “snakebite” is two small slits next to each other. It comes from hitting a kerb with the tyre too soft, which pinches the tube against the rim. The cure is more air pressure.',
    },
    fact: 'Glue for patch kits is usually a vulcanising solution that bonds the patch chemically to the tube.',
    activity: {
      type: 'order',
      prompt: 'Put the repair in order.',
      items: ['Remove the wheel and deflate', 'Lever the tyre off and pull out the tube', 'Find the hole', 'Glue and patch', 'Remove the cause and refit'],
    },
    quiz: [
      { q: 'Why wait for the glue to go tacky?', options: ['It bonds better', 'It smells less', 'It changes colour'], answer: 0, why: 'Tacky glue gives a strong bond.' },
      { q: 'What causes a “snakebite” puncture?', options: ['A thorn', 'Tyre pressure too low', 'Old glue'], answer: 1, why: 'The tube gets pinched against the rim.' },
      { q: 'What must you do before refitting?', options: ['Remove whatever caused the hole', 'Wash the bike', 'Replace the chain'], answer: 0, why: 'Otherwise it punctures again.' },
    ],
    challenge: 'Find your bike’s recommended tyre pressure (printed on the tyre wall) and check it today.',
    deeper: {
      title: 'Tubeless tyres',
      body: [
        'Many newer bikes use tubeless tyres: there’s no inner tube, and a liquid sealant inside the tyre plugs small holes on its own while you ride.',
        'Larger cuts still need a “plug”, a sticky strip pushed into the hole with a small tool. Carrying a spare tube is still a good idea for tubeless riders.',
      ],
    },
  },
  {
    id: 'contour-lines',
    category: 'skill',
    title: 'Read contour lines on a map',
    hook: 'Flat paper, but you can see the hills if you know how.',
    minutes: 8,
    story: {
      title: 'The short cut',
      body: 'On a map, the path over the ridge looks half as long as the valley route. Hikers who can read contour lines see that the ridge path crosses twenty lines in a kilometre, and they take the valley.',
    },
    lesson: [
      'A contour line joins points at the same height. Each line on the map is a fixed step higher or lower than the next, the contour interval, often 10 or 20 metres.',
      'Lines close together mean steep ground; lines far apart mean gentle ground. Closed rings are hilltops (or hollows), and V shapes that point uphill show valleys and streams.',
    ],
    example: {
      title: 'Counting the climb',
      body: 'A path crosses 8 contour lines on a map with a 10 m interval. That’s about 80 m of climbing, whatever the distance looks like.',
    },
    fact: 'Contour lines can never cross, because a single point can’t have two heights (except at an overhanging cliff).',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Contour lines close together mean steep ground.', answer: true, why: 'Lots of height change in a short distance.' },
        { text: 'A small closed ring usually marks a hilltop or a hollow.', answer: true, why: 'Check the numbers to tell which.' },
        { text: 'Two contour lines can cross on a normal slope.', answer: false, why: 'A point can only have one height.' },
        { text: 'V shapes pointing uphill show valleys.', answer: true, why: 'Streams cut V shapes that point upstream.' },
      ],
    },
    quiz: [
      { q: 'A contour line joins points with the same…', options: ['Temperature', 'Height', 'Distance from the sea'], answer: 1, why: 'Equal elevation.' },
      { q: 'Lines far apart mean…', options: ['Gentle slope', 'Cliff', 'Water'], answer: 0, why: 'Little height change over distance.' },
      { q: '6 lines crossed at a 20 m interval is a climb of…', options: ['60 m', '120 m', '26 m'], answer: 1, why: '6 × 20 = 120 m.' },
    ],
    challenge: 'Open a map app with a terrain layer and find the steepest slope near you.',
    deeper: {
      title: 'Index contours',
      body: [
        'Every fifth line is usually drawn thicker and labelled with its height. These index contours make counting faster: count thick lines first, then the thin ones in between.',
        'Spurs and valleys look alike at a glance. The rule of the V helps: in a valley the V points uphill, toward higher numbers; on a spur it points downhill.',
      ],
    },
  },
  {
    id: 'recovery-position',
    category: 'skill',
    title: 'The recovery position',
    hook: 'A first-aid move that keeps someone’s airway clear.',
    minutes: 8,
    story: {
      title: 'At the bus stop',
      body: 'Someone collapses, is breathing, but won’t wake up. Lying on their back, their tongue or vomit could block their airway. Rolling them onto their side, the right way, protects it until help arrives.',
    },
    lesson: [
      'The recovery position is for someone who is unresponsive but breathing normally. It keeps the airway open and lets fluids drain from the mouth.',
      'If they aren’t breathing normally, the recovery position is not enough: call emergency services and start CPR. This lesson is an overview, not a replacement for a first-aid course.',
    ],
    steps: [
      'Check for danger, then check if they respond and are breathing normally. Call emergency services.',
      'Kneel beside them. Place the arm nearest you at a right angle to their body.',
      'Bring their far arm across their chest and hold the back of that hand against their near cheek.',
      'Bend their far knee up, then pull on that knee to roll them toward you onto their side.',
      'Tilt the head back gently to keep the airway open, and keep checking their breathing until help arrives.',
    ],
    example: {
      title: 'Why the bent knee',
      body: 'The bent top leg acts like a kickstand. It stops the person rolling onto their front or back once they’re on their side.',
    },
    fact: 'First-aid organisations such as the Red Cross teach the recovery position in their basic courses.',
    activity: {
      type: 'order',
      prompt: 'Put the steps in order.',
      items: ['Check danger, response and breathing; call for help', 'Near arm at a right angle', 'Far hand against their cheek', 'Bend the far knee and roll them toward you', 'Tilt the head back and keep checking breathing'],
    },
    quiz: [
      { q: 'The recovery position is for someone who is…', options: ['Unresponsive but breathing normally', 'Not breathing', 'Awake and talking'], answer: 0, why: 'If they’re not breathing normally, start CPR.' },
      { q: 'Why bend the top knee?', options: ['Comfort', 'It stops them rolling over', 'To check reflexes'], answer: 1, why: 'It stabilises them on their side.' },
      { q: 'What do you keep doing until help arrives?', options: ['Give them water', 'Check their breathing', 'Sit them up'], answer: 1, why: 'Their condition can change.' },
    ],
    challenge: 'Practise the roll on a willing friend, then look up a first-aid course near you.',
    deeper: {
      title: 'Why the airway is at risk',
      body: [
        'In an unconscious person lying on their back, muscle tone relaxes and the tongue can fall back against the throat. Lying on the side lets gravity keep it forward.',
        'The side position also lets vomit or blood drain out of the mouth instead of being inhaled. That’s why first-aiders are taught to roll, not just to wait.',
      ],
    },
  },
  {
    id: 'multiply-by-11',
    category: 'skill',
    title: 'Multiply by 11 in your head',
    hook: 'Split the digits, add the middle. Done.',
    minutes: 6,
    story: {
      title: 'The party trick',
      body: 'Ask someone to multiply 53 by 11. While they reach for a phone, you say “583”. It looks like genius. It’s a pattern a child can learn in five minutes.',
    },
    lesson: [
      'For a two-digit number, write its two digits with a gap between them, then put their sum in the gap. 53 × 11: 5 _ 3, and 5 + 3 = 8, so 583.',
      'If the sum is 10 or more, carry the 1 into the first digit. 78 × 11: 7 + 8 = 15, so 7 _ 8 becomes 8 5 8: 858.',
    ],
    example: {
      title: 'Why it works',
      body: '11 is 10 + 1. So 53 × 11 is 530 + 53. Adding them lines the two digits up so the middle column is the digits’ sum.',
    },
    fact: 'The same idea extends to longer numbers: each middle digit is the sum of a neighbouring pair of digits.',
    activity: {
      type: 'input',
      prompt: 'Work these out in your head.',
      questions: [
        { q: '23 × 11', answers: ['253'], hint: '2 _ 3, middle 5' },
        { q: '62 × 11', answers: ['682'] },
        { q: '47 × 11', answers: ['517'], hint: '4 + 7 = 11: carry the 1' },
        { q: '99 × 11', answers: ['1089'], hint: '9 + 9 = 18' },
      ],
    },
    quiz: [
      { q: '34 × 11 = ?', options: ['374', '344', '347'], answer: 0, why: '3 _ 4 with 7 in the middle.' },
      { q: '58 × 11 = ?', options: ['5138', '638', '558'], answer: 1, why: '5 + 8 = 13: carry → 638.' },
      { q: 'Why does it work?', options: ['11 = 10 + 1', '11 is prime', 'Luck'], answer: 0, why: 'n × 11 = 10n + n.' },
    ],
    challenge: 'Do 5 two-digit numbers × 11 in your head today, checking each on a calculator.',
    deeper: {
      title: 'Three digits and beyond',
      body: [
        'For 123 × 11: keep the outer digits (1 … 3) and fill the inside with sums of neighbours: 1+2 = 3 and 2+3 = 5, giving 1353.',
        'Mental-math tricks like this all exploit the same idea: rewrite an awkward number as an easy one plus or minus something small, then combine.',
      ],
    },
  },
  {
    id: 'sew-button',
    category: 'skill',
    title: 'Sew on a button',
    hook: 'Ten minutes, and that shirt is back in rotation.',
    minutes: 10,
    story: {
      title: 'The drawer of almost-clothes',
      body: 'Many people have a shirt in a drawer that is perfect except for one missing button. Most garments even come with a spare sewn inside. The fix takes less time than shopping for a replacement.',
    },
    lesson: [
      'A button needs to be secure but not tight. Leaving a little slack under it creates a “shank”, a short neck of thread that lets the buttonhole sit around it.',
      'Double the thread and knot the ends, so each pass puts two strands through the fabric. Four to six passes per pair of holes is plenty.',
    ],
    steps: [
      'Thread the needle, double the thread and knot the end.',
      'Push up from the back of the fabric where the button belongs.',
      'Lay a toothpick or pin across the button and sew over it, through opposite holes, 4 to 6 times.',
      'Remove the toothpick, wrap the thread a few times around the threads under the button to make a shank.',
      'Push the needle to the back, make a few small stitches, and knot.',
    ],
    example: {
      title: 'Four-hole buttons',
      body: 'You can sew a four-hole button in two parallel lines (=) or as a cross (X). Parallel lines are typical on shirts; a cross is very secure on coats.',
    },
    fact: 'Many shirts and coats come with spare buttons sewn on an inside seam or attached to the label.',
    activity: {
      type: 'order',
      prompt: 'Put the steps in order.',
      items: ['Double the thread and knot it', 'Come up from the back of the fabric', 'Sew over a toothpick through the holes', 'Wrap the thread to make a shank', 'Finish at the back and knot'],
    },
    quiz: [
      { q: 'Why the toothpick?', options: ['Decoration', 'It leaves slack for a shank', 'It holds the needle'], answer: 1, why: 'The slack becomes the shank.' },
      { q: 'Why double the thread?', options: ['Two strands per pass, stronger', 'It’s easier to see', 'It’s required by law'], answer: 0, why: 'Each pass counts twice.' },
      { q: 'Where are spare buttons often found?', options: ['In the pocket', 'Sewn on an inside seam or the label', 'They never come with spares'], answer: 1, why: 'Check before buying new ones.' },
    ],
    challenge: 'Find one item with a loose or missing button and fix it today.',
    deeper: {
      title: 'Shank buttons and coats',
      body: [
        'Some buttons have a built-in loop on the back instead of holes. These already have a shank, so you sew through the loop without any toothpick.',
        'On thick coats, a second tiny button on the inside (a backing button) spreads the stress so the fabric doesn’t tear around the stitches.',
      ],
    },
  },
];
