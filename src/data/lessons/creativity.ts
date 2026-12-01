import type { Lesson } from '../types';

export const CREATIVITY: Lesson[] = [
  {
    id: 'blind-contour',
    category: 'creativity',
    title: 'Blind contour drawing',
    hook: 'Draw without looking at the paper, and finally learn to see.',
    minutes: 10,
    story: {
      title: 'The weird drawing that works',
      body: 'Art students meeting blind contour for the first time usually laugh at their results: wobbly hands with seven fingers, faces that drift off the page. Then the teacher asks them to draw normally again, and something has changed. They’re looking harder.',
    },
    lesson: [
      'In blind contour drawing you keep your eyes on the subject and never glance at the page. Your hand follows your eye along every edge, slowly and continuously.',
      'Most of us draw what we think things look like, a symbol of a hand rather than this hand. Taking away the page breaks that habit and forces real observation.',
      'The goal isn’t a good-looking drawing. It’s training hand-eye coordination and attention. Accuracy improves later, in your normal drawings.',
    ],
    steps: [
      'Pick a subject with interesting edges: your hand, a plant, a shoe.',
      'Put your pen on the paper and fix your eyes on one point of the subject’s outline.',
      'Move your eyes slowly along the edge, and let the pen follow at the same speed.',
      'Don’t lift the pen and don’t peek. Go slower than feels natural.',
      'After a few minutes, look. Celebrate the weirdness.',
    ],
    example: {
      title: 'Your own hand',
      body: 'Curl your non-drawing hand loosely on the table. Start at the tip of the thumb and travel along every crease and knuckle. A two-minute drawing might cover only half the hand, and that’s fine.',
    },
    fact: 'The exercise was popularized by art teacher Kimon Nicolaïdes in his 1941 book “The Natural Way to Draw”.',
    activity: {
      type: 'timer',
      prompt: 'Grab paper and a pen. Three rounds, eyes on the subject only.',
      shape: 'bar',
      rounds: 3,
      phases: [
        { label: 'Draw. Don’t look!', seconds: 120 },
        { label: 'Look and switch subject', seconds: 20 },
      ],
    },
    quiz: [
      { q: 'Where do your eyes stay?', options: ['On the paper', 'On the subject', 'Closed'], answer: 1, why: 'You look only at the subject, never the page.' },
      { q: 'What is the exercise really training?', options: ['Speed', 'Observation and hand-eye coordination', 'Shading'], answer: 1, why: 'It replaces drawing from memory with drawing from seeing.' },
      { q: 'How fast should you move?', options: ['Slower than feels natural', 'As fast as possible', 'In quick sketchy strokes'], answer: 0, why: 'Slow, continuous lines match the speed of careful looking.' },
    ],
    challenge: 'Do three blind contours of the same object, each slower than the last.',
  },
  {
    id: 'six-word-story',
    category: 'creativity',
    title: 'Write a six-word story',
    hook: 'A whole story. Six words. Go.',
    minutes: 6,
    story: {
      title: 'The legend of the baby shoes',
      body: 'A famous tale says Ernest Hemingway once won a bet by writing a story in six words: “For sale: baby shoes, never worn.” Researchers have found no evidence he wrote it, and similar lines appeared in newspapers before he was famous. But the legend stuck because the story works.',
    },
    lesson: [
      'A six-word story needs what every story needs: a situation, a change, and something left unsaid for the reader to feel.',
      'The trick is implication. You can’t explain, so you choose details that point to a bigger story. “Never worn” does all the heavy lifting in the baby-shoes line.',
      'Strong verbs and specific nouns beat adjectives. Punctuation is your friend: a colon or full stop can create a turn.',
    ],
    example: {
      title: 'Before and after editing',
      body: 'Draft: “I finally called my dad after many years and he answered.” Cut to six: “Dialed the old number. He answered.” The gap between the two sentences carries the emotion.',
    },
    fact: 'There’s no evidence Hemingway wrote “For sale: baby shoes, never worn”. Versions of it appeared in newspaper classifieds as early as 1906.',
    activity: {
      type: 'reflect',
      prompt: 'Write your six-word story. The counter turns green at exactly six.',
      placeholder: 'Six words…',
      exactWords: 6,
    },
    quiz: [
      { q: 'What does a six-word story rely on most?', options: ['Explaining everything', 'Implication', 'Long adjectives'], answer: 1, why: 'Details that suggest a bigger story do the work.' },
      { q: 'Did Hemingway definitely write the baby shoes story?', options: ['Yes', 'No, there’s no evidence', 'He wrote it in 1906'], answer: 1, why: 'The attribution is a legend; similar lines predate it.' },
      { q: 'Which usually makes tiny stories stronger?', options: ['More adjectives', 'Strong verbs and specific nouns', 'Rhymes'], answer: 1, why: 'Concrete words carry more meaning per word.' },
    ],
    challenge: 'Write three six-word stories and share your favorite in today’s discussion.',
  },
  {
    id: 'complementary-colors',
    category: 'creativity',
    title: 'Complementary colors',
    hook: 'Why orange makes blue look bluer.',
    minutes: 6,
    story: {
      title: 'Van Gogh’s night café',
      body: 'Vincent van Gogh wrote to his brother that in “The Night Café” he tried to express “the terrible passions of humanity” using red and green, colors that clash at full strength. Painters have long used opposite colors to make a picture feel tense, vivid or alive.',
    },
    lesson: [
      'Complementary colors sit opposite each other on the color wheel. On the painter’s traditional wheel the main pairs are red and green, blue and orange, and yellow and purple.',
      'Side by side, complements create maximum contrast and make each other look more intense. Mixed together, they cancel into browns and grays, which painters use to tone down a color.',
      'A common design rule: use one color as the main field and its complement as a small accent. The accent pops without overwhelming.',
    ],
    example: {
      title: 'Movie posters',
      body: 'Look at action movie posters: warm orange skin tones against teal shadows. Teal and orange sit roughly opposite each other, so faces pop off the background.',
    },
    fact: 'Stare at a red square for 30 seconds, then look at a white wall: you’ll see a greenish afterimage.',
    activity: {
      type: 'match',
      prompt: 'Match each color to its complement on the painter’s wheel.',
      pairs: [
        ['Red', 'Green'],
        ['Blue', 'Orange'],
        ['Yellow', 'Purple'],
        ['Yellow-orange', 'Blue-purple'],
      ],
    },
    quiz: [
      { q: 'Where are complementary colors on the wheel?', options: ['Next to each other', 'Opposite each other', 'In a triangle'], answer: 1, why: 'Complements sit directly across the wheel.' },
      { q: 'What happens when you mix complements?', options: ['You get a brighter color', 'They neutralize toward brown or gray', 'Nothing'], answer: 1, why: 'Complements cancel each other’s saturation.' },
      { q: 'Best way to use a complement in design?', options: ['50/50 split', 'As a small accent', 'Never together'], answer: 1, why: 'A small accent of the complement pops without clashing.' },
    ],
    challenge: 'Photograph three complementary pairs you find in the wild today.',
  },
  {
    id: 'haiku',
    category: 'creativity',
    title: 'Write a haiku',
    hook: 'Three lines. Seventeen syllables. One moment.',
    minutes: 8,
    story: {
      title: 'A frog and an old pond',
      body: 'In 1686 the Japanese poet Matsuo Bashō wrote about an old pond, a frog jumping in, and the sound of the water. That’s the whole poem. Over three centuries later it’s still one of the most famous poems in Japanese, because it captures a single, ordinary moment perfectly.',
    },
    lesson: [
      'In English, haiku are usually written as three lines of 5, 7 and 5 syllables. (Japanese haiku count sound units called on, which aren’t quite the same as syllables.)',
      'Traditional haiku focus on a moment in nature and often include a seasonal word, the kigo: cherry blossoms for spring, cicadas for summer.',
      'Many haiku have a “cut”, a turn between two images that makes the reader connect them. Show the image; don’t explain the feeling.',
    ],
    example: {
      title: 'Counting it out',
      body: '“Cold rain on the glass (5) / the kettle starts its whistle (7) / nobody moves yet (5).” Two images, rain and kettle, and a quiet human moment between them.',
    },
    fact: 'Bashō’s frog poem has been translated into English in hundreds of different ways.',
    activity: {
      type: 'reflect',
      prompt: 'Write a haiku about right now. Each line shows its syllable count.',
      placeholder: 'Line one (5)\nLine two (7)\nLine three (5)',
      syllables: [5, 7, 5],
    },
    quiz: [
      { q: 'What’s the syllable pattern in English haiku?', options: ['5-7-5', '7-5-7', '3-5-3'], answer: 0, why: 'Three lines of 5, 7 and 5 syllables.' },
      { q: 'What is a kigo?', options: ['A rhyme', 'A seasonal word', 'The title'], answer: 1, why: 'A kigo signals the season of the poem.' },
      { q: 'Haiku usually…', options: ['Explain feelings directly', 'Show a concrete image', 'Tell a long story'], answer: 1, why: 'They show a moment and let the reader feel it.' },
    ],
    challenge: 'Post your haiku in today’s discussion and read three others.',
  },
];
