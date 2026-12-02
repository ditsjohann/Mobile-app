import type { Lesson } from '../types';

export const CREATIVITY_2: Lesson[] = [
  {
    id: 'rule-of-thirds',
    category: 'creativity',
    title: 'The rule of thirds',
    hook: 'Move your subject off-centre and your photos come alive.',
    minutes: 6,
    story: {
      title: 'The horizon in the middle',
      body: 'Look through most beginners’ holiday photos and the horizon cuts every picture exactly in half, with the person standing dead centre. Nothing is wrong, exactly, but nothing pulls you in either.',
    },
    lesson: [
      'Imagine two horizontal and two vertical lines dividing the frame into nine equal parts. The rule of thirds suggests placing important elements along those lines or where they cross.',
      'An off-centre subject leaves space for the eye to move through the picture. Put the horizon on the top third to emphasise the land, or the bottom third to emphasise the sky.',
    ],
    example: {
      title: 'A portrait',
      body: 'Place the person’s eyes on the top third line, and their body on one of the vertical lines, with space in front of them in the direction they’re looking.',
    },
    fact: 'Most phone cameras can show a rule-of-thirds grid; look for “grid” in the camera settings.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The grid divides the frame into nine parts.', answer: true, why: 'Two lines each way.' },
        { text: 'The rule says to always centre your subject.', answer: false, why: 'It suggests placing it off-centre.' },
        { text: 'A low horizon emphasises the sky.', answer: true, why: 'Two thirds of the frame becomes sky.' },
        { text: 'It’s a strict rule you must never break.', answer: false, why: 'It’s a guideline; symmetry breaks it on purpose.' },
      ],
    },
    quiz: [
      { q: 'Where do you place key elements?', options: ['Exact centre', 'On the third lines or their crossings', 'In a corner'], answer: 1, why: 'On the lines or intersections.' },
      { q: 'Put the horizon on the top third to emphasise…', options: ['The sky', 'The land', 'Nothing'], answer: 1, why: 'Two thirds of the frame is land.' },
      { q: 'In a portrait, leave space…', options: ['Behind the person', 'In the direction they look', 'Nowhere'], answer: 1, why: 'Space to look into feels natural.' },
    ],
    challenge: 'Turn on the camera grid and take five photos today with the subject on a third line.',
    deeper: {
      title: 'When to break it',
      body: [
        'Symmetry is the classic exception: reflections, doorways and centred faces can be powerful exactly because they’re balanced.',
        'Painters and photographers also use related ideas such as leading lines, which guide the eye toward the subject, and the golden ratio, which some prefer to thirds.',
      ],
    },
  },
  {
    id: 'one-point-perspective',
    category: 'creativity',
    title: 'Draw in one-point perspective',
    hook: 'One dot on the horizon turns flat lines into deep space.',
    minutes: 10,
    story: {
      title: 'Florence, early 1400s',
      body: 'Around 1415, the architect Filippo Brunelleschi is said to have painted the Florence Baptistery so accurately that viewers checked it with a mirror against the real building. His demonstration helped launch linear perspective in Renaissance art.',
    },
    lesson: [
      'In one-point perspective, lines that go straight away from you all meet at a single vanishing point on the horizon line, which sits at your eye level.',
      'Lines across your view stay horizontal, and vertical lines stay vertical. Only the receding lines bend toward the vanishing point.',
    ],
    steps: [
      'Draw a horizontal line across the page: the horizon, at eye level.',
      'Put a dot on it: the vanishing point.',
      'Draw a rectangle anywhere: the front of a box.',
      'From each corner, draw light lines to the vanishing point.',
      'Draw a smaller rectangle between those lines for the back, then erase the extra lines.',
    ],
    example: {
      title: 'A road',
      body: 'Two lines starting wide at the bottom of the page and meeting at the vanishing point make a road. Add telephone poles that get shorter as they approach the point.',
    },
    fact: 'Leonardo da Vinci’s “Last Supper” uses one-point perspective, with the vanishing point near Christ’s head.',
    activity: {
      type: 'order',
      prompt: 'Draw a box: put the steps in order.',
      items: ['Draw the horizon line', 'Mark the vanishing point', 'Draw the front rectangle', 'Connect the corners to the point', 'Draw the back edges and erase guides'],
    },
    quiz: [
      { q: 'The horizon line is at…', options: ['The top of the page', 'Eye level', 'The bottom'], answer: 1, why: 'It’s always your eye level.' },
      { q: 'Lines going straight away from you…', options: ['Stay parallel', 'Meet at the vanishing point', 'Curve'], answer: 1, why: 'They converge at one point.' },
      { q: 'Vertical lines in one-point perspective…', options: ['Stay vertical', 'Tilt toward the point', 'Disappear'], answer: 0, why: 'Only receding lines converge.' },
    ],
    challenge: 'Draw a hallway or street in one-point perspective in 10 minutes.',
    deeper: {
      title: 'Two and three points',
      body: [
        'In two-point perspective you see an object from its corner: there are two vanishing points on the horizon, one for each set of receding edges. Most street-corner drawings use it.',
        'Three-point perspective adds a vanishing point above or below for vertical lines, which gives the dizzying look of looking up at a skyscraper.',
      ],
    },
  },
  {
    id: 'face-proportions',
    category: 'creativity',
    title: 'Draw a face in proportion',
    hook: 'The eyes are halfway down the head. Really.',
    minutes: 10,
    story: {
      title: 'The forehead mistake',
      body: 'When beginners draw faces, they often put the eyes near the top of the head, because we think of foreheads as small. Measure a real face and the eyes sit roughly in the middle, with lots of room above for the forehead and hair.',
    },
    lesson: [
      'Artists use simple guidelines as a starting point. The eyes sit about halfway between the top of the head and the chin. The bottom of the nose is about halfway between the eyes and the chin, and the mouth is about a third of the way from nose to chin.',
      'The space between the eyes is about one eye-width. Faces vary a lot, so these are starting points to adjust, not laws.',
    ],
    steps: [
      'Draw an egg shape, wider at the top.',
      'Draw a horizontal line halfway down: the eye line.',
      'Halfway between that line and the chin, mark the bottom of the nose.',
      'A third of the way from nose to chin, mark the mouth.',
      'Place the ears between the eye line and the bottom of the nose.',
    ],
    example: {
      title: 'Measure a selfie',
      body: 'Take a straight-on photo of your face and draw lines across it. You’ll likely find your eyes surprisingly close to the halfway mark.',
    },
    fact: 'Children’s heads are proportioned differently: their eyes sit lower than halfway, which is part of why they look young.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The eyes are roughly halfway down the head.', answer: true, why: 'Lower than most beginners draw them.' },
        { text: 'The gap between the eyes is about one eye-width.', answer: true, why: 'A useful starting guide.' },
        { text: 'The ears usually sit above the eyebrows.', answer: false, why: 'Between the eye line and the bottom of the nose.' },
        { text: 'These guides are exact for every face.', answer: false, why: 'They’re starting points to adjust.' },
      ],
    },
    quiz: [
      { q: 'Where do the eyes sit?', options: ['Top quarter', 'About halfway', 'Bottom third'], answer: 1, why: 'Around the middle of the head.' },
      { q: 'The ears line up between…', options: ['Eyes and nose bottom', 'Mouth and chin', 'Forehead and eyes'], answer: 0, why: 'Roughly from eye line to nose bottom.' },
      { q: 'In children, the eyes sit…', options: ['Higher than halfway', 'Lower than halfway', 'Exactly halfway'], answer: 1, why: 'Larger forehead, lower eyes.' },
    ],
    challenge: 'Draw three faces using the guidelines, then one from a real photo.',
    deeper: {
      title: 'Planes of the head',
      body: [
        'Once the proportions feel natural, artists learn the head as simple planes: a box-like forehead, angled cheek planes, and a wedge for the nose. Light falling on those planes creates convincing shading.',
        'The Loomis method, from illustrator Andrew Loomis, starts the head as a ball with the sides sliced off, then adds the jaw. It’s a popular next step.',
      ],
    },
  },
  {
    id: 'limerick',
    category: 'creativity',
    title: 'Write a limerick',
    hook: 'Five lines, a bouncy rhythm and a punchline.',
    minutes: 7,
    story: {
      title: 'Edward Lear’s nonsense',
      body: 'In 1846, the English artist Edward Lear published “A Book of Nonsense”, full of limericks about odd people: an old man with a beard full of birds’ nests, a young lady whose nose reached her toes. The form has been a favourite for silly poems ever since.',
    },
    lesson: [
      'A limerick has five lines with the rhyme scheme AABBA. Lines 1, 2 and 5 are longer and rhyme with each other; lines 3 and 4 are short and rhyme with each other.',
      'The rhythm bounces: da-da-DUM, da-da-DUM. The last line usually delivers a twist or a pun.',
    ],
    example: {
      title: 'A short one',
      body: 'A learner who studied each day (A) / found nothing would get in her way (A) / she read about knots (B) / and tied them in lots (B) / now nobody knows where she lay (A).',
    },
    fact: 'Nobody is quite sure why the form is named after Limerick, the Irish city and county.',
    activity: {
      type: 'reflect',
      prompt: 'Write a five-line limerick about something you learned this week (AABBA).',
      placeholder: 'There once was a…\n…\n…\n…\n…',
      minWords: 20,
    },
    quiz: [
      { q: 'A limerick’s rhyme scheme is…', options: ['ABAB', 'AABBA', 'AAAAA'], answer: 1, why: 'Lines 1, 2, 5 and lines 3, 4 rhyme.' },
      { q: 'Which lines are short?', options: ['1 and 2', '3 and 4', '4 and 5'], answer: 1, why: 'The middle pair.' },
      { q: 'Who popularised limericks in 1846?', options: ['Edward Lear', 'Shakespeare', 'Lewis Carroll'], answer: 0, why: 'In “A Book of Nonsense”.' },
    ],
    challenge: 'Post your best limerick in today’s room.',
    deeper: {
      title: 'Anapests',
      body: [
        'The bouncy rhythm is mostly anapestic: two light syllables then a stressed one. Long lines have three of these beats; short lines have two.',
        'Lear often repeated the first line’s ending in the last line. Later writers made the twist ending the rule, which is why most modern limericks end on a joke.',
      ],
    },
  },
  {
    id: 'yes-and',
    category: 'creativity',
    title: '“Yes, and…”',
    hook: 'The improv rule that makes ideas grow instead of die.',
    minutes: 6,
    story: {
      title: 'The scene that went nowhere',
      body: 'Two improvisers start a scene. “Captain, the ship is sinking!” “No it isn’t.” And the scene is dead. Improv teachers call that blocking. The fix is two words: “Yes, and…”',
    },
    lesson: [
      '“Yes, and” means you accept what your partner offers (yes) and add something to it (and). “Captain, the ship is sinking!” “Yes, and I’ve just found the lifeboats are full of penguins.”',
      'Outside the theatre it’s a brainstorming tool. Building on ideas before judging them leads to more and stranger options, and you can always pick the best one later.',
    ],
    example: {
      title: 'Planning a party',
      body: '“Let’s have it outdoors.” “Yes, and let’s make it a picnic.” “Yes, and everyone brings a dish from a different country.” Three people, one idea that none of them had alone.',
    },
    fact: '“Yes, and” is one of the most widely taught principles in improvisational theatre.',
    activity: {
      type: 'reflect',
      prompt: 'Take the idea “a café for cats” and write four “Yes, and…” additions.',
      placeholder: 'Yes, and…\nYes, and…\nYes, and…\nYes, and…',
      minWords: 20,
    },
    quiz: [
      { q: 'What is “blocking” in improv?', options: ['Rejecting an offer', 'Standing still', 'Forgetting lines'], answer: 0, why: 'It stops the scene.' },
      { q: '“Yes, and” means…', options: ['Agree only', 'Accept and add', 'Argue politely'], answer: 1, why: 'Accept the offer, then build.' },
      { q: 'In brainstorming it helps by…', options: ['Choosing early', 'Building before judging', 'Keeping quiet'], answer: 1, why: 'More options first, judge later.' },
    ],
    challenge: 'In your next conversation, answer one idea with “yes, and” instead of “but”.',
    deeper: {
      title: 'Offers are everywhere',
      body: [
        'Improvisers treat everything as an offer: a line, a gesture, even a mistake. Treating a mistake as an offer turns it into part of the story instead of a failure.',
        'Teams use a version called “plussing”: you may only criticise an idea if you add a way to improve it in the same breath.',
      ],
    },
  },
  {
    id: 'color-mixing',
    category: 'creativity',
    title: 'Mix colours with paint',
    hook: 'Three primaries, a lot of possibilities.',
    minutes: 8,
    story: {
      title: 'The muddy palette',
      body: 'Most first-time painters end up with brown sludge on their palette. Not because they lack talent, but because they mixed too many colours at once. Mixing two at a time keeps colours clean.',
    },
    lesson: [
      'On the traditional painter’s wheel, the primaries are red, yellow and blue. Mixing two primaries gives a secondary: red and yellow make orange, yellow and blue make green, blue and red make purple.',
      'Adding white makes a tint (lighter); adding black makes a shade (darker). Adding a colour’s complement greys it down without making it muddy.',
    ],
    example: {
      title: 'A natural green',
      body: 'Green straight from the tube can look artificial for leaves. Add a touch of red, its complement, and it becomes a more natural olive green.',
    },
    fact: 'Screens mix light, not paint: their primaries are red, green and blue, and mixing them makes lighter colours, ending in white.',
    activity: {
      type: 'match',
      prompt: 'Match each pair of paints to the colour they make.',
      pairs: [
        ['Red + Yellow', 'Orange'],
        ['Yellow + Blue', 'Green'],
        ['Blue + Red', 'Purple'],
        ['Any colour + White', 'A lighter tint'],
      ],
    },
    quiz: [
      { q: 'Yellow and blue make…', options: ['Orange', 'Green', 'Purple'], answer: 1, why: 'A secondary colour.' },
      { q: 'Adding black creates a…', options: ['Tint', 'Shade', 'Primary'], answer: 1, why: 'Shade = darker.' },
      { q: 'Screens use which primaries?', options: ['Red, yellow, blue', 'Red, green, blue', 'Cyan, magenta, yellow'], answer: 1, why: 'Light mixes RGB.' },
    ],
    challenge: 'With any paints or markers, mix the three secondaries and one tint.',
    deeper: {
      title: 'Why printers use CMY',
      body: [
        'Printers use cyan, magenta and yellow (plus black, the K in CMYK). These subtractive primaries mix a wider range of clean colours than red, yellow and blue.',
        'Paint mixing is subtractive: each pigment absorbs some light, so mixing removes more and more, which is why many mixed paints end up dark and muddy.',
      ],
    },
  },
  {
    id: 'story-spine',
    category: 'creativity',
    title: 'The story spine',
    hook: 'Eight sentence starters that build any story.',
    minutes: 8,
    story: {
      title: 'A tool from improv',
      body: 'Playwright and improviser Kenn Adams created the “story spine” as a way to build stories on stage. It became popular with writers and animators, because it forces every story to change something.',
    },
    lesson: [
      'The spine is a sequence of prompts: Once upon a time… Every day… But one day… Because of that… Because of that… Until finally… And ever since then…',
      'The power is in “But one day”, the break in routine, and the “Because of that” chain, where each event causes the next instead of just following it.',
    ],
    example: {
      title: 'Tiny example',
      body: 'Once upon a time there was a lighthouse keeper. Every day she lit the lamp. But one day the bulb broke. Because of that she lit a bonfire. Because of that a lost ship found the shore. Until finally the town built her a new lighthouse. And ever since then, she keeps a spare bulb.',
    },
    fact: 'The story spine has been widely shared in writing and animation circles as a quick way to test whether a plot hangs together.',
    activity: {
      type: 'order',
      prompt: 'Put the spine in order.',
      items: ['Once upon a time…', 'Every day…', 'But one day…', 'Because of that…', 'Until finally…', 'And ever since then…'],
    },
    quiz: [
      { q: 'Which prompt breaks the routine?', options: ['Every day…', 'But one day…', 'Until finally…'], answer: 1, why: 'It starts the story.' },
      { q: 'Why “Because of that” instead of “and then”?', options: ['It sounds nicer', 'Events cause each other', 'It’s shorter'], answer: 1, why: 'Cause and effect drives a plot.' },
      { q: 'Who created the story spine?', options: ['Kenn Adams', 'J.R.R. Tolkien', 'Aristotle'], answer: 0, why: 'An improv tool by Kenn Adams.' },
    ],
    challenge: 'Write an 8-line story spine about your morning.',
    deeper: {
      title: 'Spines and three acts',
      body: [
        'The spine maps onto the classic three-act structure: the routine is act one, the “because of that” chain is act two, and “until finally” is the climax of act three.',
        'If a story feels flat, check the chain. Events joined by “and then” usually mean the plot has no engine.',
      ],
    },
  },
  {
    id: 'faux-calligraphy',
    category: 'creativity',
    title: 'Faux calligraphy',
    hook: 'Beautiful lettering with an ordinary pen.',
    minutes: 10,
    story: {
      title: 'Thick down, thin up',
      body: 'Watch a calligrapher with a flexible pen: the strokes swell as the pen moves down and thin out as it moves up. You can fake the same effect with any pen and a second pass.',
    },
    lesson: [
      'In brush and pointed-pen calligraphy, downstrokes are thick (more pressure) and upstrokes are thin (light pressure). That contrast is what makes lettering look elegant.',
      'Faux calligraphy imitates it: write a word in joined-up cursive, then add a second line beside every downstroke and fill the gap in.',
    ],
    steps: [
      'Write a word slowly in cursive.',
      'Find every downstroke: places where your pen moved down.',
      'Draw a second line next to each downstroke, on the same side every time.',
      'Fill in the gaps.',
      'Leave every upstroke as a single thin line.',
    ],
    example: {
      title: 'The letter “a”',
      body: 'In a cursive “a”, the left side of the oval and the stem are downstrokes, so they get thickened. The connecting stroke out to the next letter goes up, so it stays thin.',
    },
    fact: 'Brush pens give this effect directly: press harder on the way down, lighter on the way up.',
    activity: {
      type: 'timer',
      prompt: 'Grab paper and a pen. Three rounds of practice.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Write your name in cursive', seconds: 60 },
        { label: 'Thicken every downstroke', seconds: 90 },
      ],
    },
    quiz: [
      { q: 'Which strokes are thick?', options: ['Upstrokes', 'Downstrokes', 'All of them'], answer: 1, why: 'More pressure on the way down.' },
      { q: 'How do you fake thickness?', options: ['Add a second line and fill it', 'Press harder on upstrokes', 'Use a ruler'], answer: 0, why: 'Double the line, then fill in.' },
      { q: 'Upstrokes should be…', options: ['Thick', 'Thin', 'Skipped'], answer: 1, why: 'Thin contrast makes it elegant.' },
    ],
    challenge: 'Letter a short quote and stick it somewhere you’ll see it.',
    deeper: {
      title: 'Consistency is everything',
      body: [
        'Good lettering is less about fancy shapes than consistency: the same slant, the same height for small letters, and the same thickness for every downstroke.',
        'Calligraphers practise “drills”, rows of the same basic strokes, before letters. Ovals, underturns and overturns make up most of the lowercase alphabet.',
      ],
    },
  },
];
