import type { CategoryId } from '@/constants/theme';

/** A block in a Journal article. `img` shows example picture `index` from a lesson's gallery. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'img'; lessonId: string; index: number }
  | { type: 'quote'; text: string }
  | { type: 'tip'; text: string };

export interface Article {
  id: string;
  category: CategoryId;
  title: string;
  dek: string;
  minutes: number;
  /** Lessons this article goes deeper on. */
  lessonIds: string[];
  /** Cover picture: a lesson's example picture. */
  cover: { lessonId: string; index: number };
  blocks: Block[];
}

export const ARTICLES: Article[] = [
  {
    id: 'eyes-in-the-middle',
    category: 'creativity',
    title: 'Your eyes are lower than you think',
    dek: 'Why almost every beginner draws faces wrong, and the three lines that fix it.',
    minutes: 5,
    lessonIds: ['face-proportions', 'blind-contour'],
    cover: { lessonId: 'face-proportions', index: 2 },
    blocks: [
      { type: 'p', text: 'Ask a room full of people to draw a face from memory and you’ll see the same thing again and again: big eyes, perched near the top of the head, with a thin strip of forehead above them. It looks like a face. It just doesn’t look like anyone.' },
      { type: 'p', text: 'The problem isn’t skill. It’s that we draw what we know instead of what we see. We know eyes are important, so we make them big. We barely think about foreheads, so we squash them. Our brain’s map of a face is not the face.' },
      { type: 'h', text: 'Three lines that fix it' },
      { type: 'p', text: 'Artists get around this with a few guidelines. Draw an egg, slightly wider at the top. Halfway down, draw a line across: that’s where the eyes sit. Halfway between that line and the chin is the bottom of the nose. About a third of the way from the nose to the chin is the mouth.' },
      { type: 'img', lessonId: 'face-proportions', index: 0 },
      { type: 'p', text: 'Now place the features. The eyes are about one eye-width apart. The ears fill the space between the eye line and the bottom of the nose, which is why glasses rest where they do.' },
      { type: 'img', lessonId: 'face-proportions', index: 1 },
      { type: 'tip', text: 'Try it on a selfie: draw lines across the photo at the top of the head, the eyes and the chin. Most people are surprised how close to halfway their eyes are.' },
      { type: 'h', text: 'See the mistake side by side' },
      { type: 'p', text: 'Put the two versions next to each other and the difference is instant. Nothing changed except the height of the eye line, and one face suddenly looks like a real person.' },
      { type: 'img', lessonId: 'face-proportions', index: 2 },
      { type: 'h', text: 'Rules are a starting point' },
      { type: 'p', text: 'Real faces vary enormously, and that variety is what makes a portrait look like someone. Use the lines to get close, then look hard at your subject and adjust. Children are a good example: their eyes sit below the halfway line, under a large forehead.' },
      { type: 'img', lessonId: 'face-proportions', index: 3 },
      { type: 'quote', text: 'Guidelines get you to “a face”. Looking gets you to “this face”.' },
      { type: 'h', text: 'Train your eyes, not just your hand' },
      { type: 'p', text: 'If you want to get better at the looking part, try a blind contour drawing: draw a face, or your own hand, without looking at the paper at all. It will look strange. It will also force you to study shapes you normally skip over, and that habit carries into every drawing afterwards.' },
      { type: 'img', lessonId: 'blind-contour', index: 0 },
    ],
  },
  {
    id: 'flat-paper-deep-space',
    category: 'creativity',
    title: 'Make flat paper feel deep',
    dek: 'Vanishing points and the rule of thirds: two old tricks that still run every good picture.',
    minutes: 5,
    lessonIds: ['one-point-perspective', 'rule-of-thirds'],
    cover: { lessonId: 'one-point-perspective', index: 1 },
    blocks: [
      { type: 'p', text: 'Before the 1400s, many European paintings looked oddly flat: buildings tilted at strange angles and people floated at different sizes. Then Florentine artists, starting with Filippo Brunelleschi, worked out a simple geometric rule that changed art for good.' },
      { type: 'h', text: 'One point to rule them all' },
      { type: 'p', text: 'The rule: lines that run straight away from you, like the edges of a road or the sides of a corridor, appear to meet at a single point on the horizon. Artists call it the vanishing point. Get that right and a flat page suddenly has depth.' },
      { type: 'img', lessonId: 'one-point-perspective', index: 0 },
      { type: 'p', text: 'Notice the details: the dashes on the road get shorter and closer together as they recede, and the fence posts shrink. Everything gets smaller towards the vanishing point at the same rate.' },
      { type: 'h', text: 'Draw a room in two minutes' },
      { type: 'p', text: 'Draw a small rectangle in the middle of the page: the back wall. Join each of its corners to the corners of the page. You’ve just drawn a floor, a ceiling and two side walls. Add a door on the back wall and you’re standing in a room.' },
      { type: 'img', lessonId: 'one-point-perspective', index: 1 },
      { type: 'tip', text: 'Put the vanishing point at the height of your own eyes. That’s where the horizon always is, which is why a low vanishing point makes buildings tower over the viewer.' },
      { type: 'h', text: 'Where to put the subject' },
      { type: 'p', text: 'Depth is half the story. The other half is placement. Divide your frame into thirds, both ways, and put the important thing on one of the lines or where two cross. Put the horizon on a third, too, not across the middle.' },
      { type: 'img', lessonId: 'rule-of-thirds', index: 0 },
      { type: 'p', text: 'A centred subject isn’t wrong. It feels calm, formal and still, which can be exactly what you want. But a subject on a third leaves space for the eye to move through the picture, and it usually feels more alive.' },
      { type: 'quote', text: 'Perspective tells the eye how deep. Composition tells it where to look.' },
      { type: 'p', text: 'Most phone cameras can show a thirds grid in their settings. Turn it on for a week and you’ll start seeing the grid everywhere, in films, posters and paintings.' },
    ],
  },
  {
    id: 'colour-that-sings',
    category: 'creativity',
    title: 'Colour that sings',
    dek: 'What painters know about opposites, mixing and why a grey square can look green.',
    minutes: 4,
    lessonIds: ['complementary-colors', 'color-mixing'],
    cover: { lessonId: 'complementary-colors', index: 1 },
    blocks: [
      { type: 'p', text: 'Look at a movie poster and there’s a good chance you’ll find orange and blue. Skin tones and fire on one side, sky and shadow on the other. It isn’t a coincidence: they sit opposite each other on the colour wheel, and opposites make each other glow.' },
      { type: 'h', text: 'Opposites attract the eye' },
      { type: 'p', text: 'On the traditional painter’s wheel there are three classic pairs: red and green, blue and orange, yellow and purple. Put a pair side by side and both colours look more intense than they do alone.' },
      { type: 'img', lessonId: 'complementary-colors', index: 0 },
      { type: 'p', text: 'Use the effect to point. A small patch of orange in a blue picture pulls the eye straight to it, the same way a single red umbrella stands out in a green park.' },
      { type: 'img', lessonId: 'complementary-colors', index: 1 },
      { type: 'h', text: 'Three tubes, a whole box' },
      { type: 'p', text: 'You don’t need dozens of paints. With red, yellow and blue you can mix the secondaries: orange, green and purple. Mix a colour with a little of its opposite and it becomes a softer, more natural shade, which is how painters avoid colours that look too loud.' },
      { type: 'img', lessonId: 'color-mixing', index: 0 },
      { type: 'tip', text: 'Add colour to white, not white to colour. A drop of blue into white makes a pale blue; a drop of white into blue barely changes it, and you waste paint.' },
      { type: 'p', text: 'Then there’s value: how light or dark a colour is. Adding white gives tints; adding black gives shades. Many artists say value matters more than hue: if the lights and darks are right, almost any colours will work.' },
      { type: 'img', lessonId: 'color-mixing', index: 1 },
      { type: 'h', text: 'Your eyes are part of the painting' },
      { type: 'p', text: 'In the 1800s the chemist Michel Eugène Chevreul noticed that colours change depending on their neighbours: a grey square looks slightly greenish on a red background. Painters took the idea and ran with it. Colour isn’t just on the canvas. It happens in the eye.' },
      { type: 'quote', text: 'No colour is alone. Every colour is changed by the one beside it.' },
    ],
  },
  {
    id: 'small-stories',
    category: 'creativity',
    title: 'Big stories in small spaces',
    dek: 'Six words, seven prompts and two magic words from improv theatre.',
    minutes: 5,
    lessonIds: ['six-word-story', 'story-spine', 'yes-and'],
    cover: { lessonId: 'six-word-story', index: 0 },
    blocks: [
      { type: 'p', text: 'Most people think a story needs to be long to be good. Some of the most memorable ones fit on a sticky note. The secret is the same at every length: a character, a change, and something left for the reader to feel.' },
      { type: 'h', text: 'Six words' },
      { type: 'p', text: 'A six-word story works by implication. “Packed the boxes. Left the key.” We don’t know who, or why, but we can feel an ending, maybe a breakup, maybe a new start. The reader fills the gap, and that act of filling makes the story theirs.' },
      { type: 'img', lessonId: 'six-word-story', index: 0 },
      { type: 'tip', text: 'Write ten versions, not one. The first idea is usually the obvious one; the seventh is often the surprising one.' },
      { type: 'img', lessonId: 'six-word-story', index: 1 },
      { type: 'h', text: 'Seven prompts' },
      { type: 'p', text: 'For something longer, playwright Kenn Adams’s story spine is a gift. Seven prompts, from “Once upon a time” to “Ever since then”, walk you from a normal world, through a disruption and its consequences, to a new normal. Story artists have used it to rough out plots in minutes.' },
      { type: 'img', lessonId: 'story-spine', index: 0 },
      { type: 'p', text: 'Notice the two highlighted turns: “Until one day” breaks the routine, and “Until finally” resolves it. Get those two right and the middle almost writes itself.' },
      { type: 'h', text: 'Two magic words' },
      { type: 'p', text: 'Stories made with other people need one more tool, borrowed from improv theatre: “yes, and”. Accept what your partner just offered, then add to it. Saying “no” or “yes, but” stops the scene dead. Saying “yes, and” keeps it growing in directions neither of you planned.' },
      { type: 'img', lessonId: 'yes-and', index: 0 },
      { type: 'quote', text: 'Accept the offer. Add something. Repeat.' },
      { type: 'p', text: 'Try it at dinner: one person says the first line of a story, and everyone adds one sentence starting with “yes, and”. You’ll get somewhere silly fast, and that’s the point. Creative confidence grows from playing, not from waiting to be good.' },
    ],
  },
  {
    id: 'tiny-poems',
    category: 'creativity',
    title: 'Tiny poems, beautiful letters',
    dek: 'Haiku, limericks and a lettering trick to write them out by hand.',
    minutes: 4,
    lessonIds: ['haiku', 'limerick', 'faux-calligraphy'],
    cover: { lessonId: 'haiku', index: 0 },
    blocks: [
      { type: 'p', text: 'Short poems have rules, and that’s exactly why they’re a great place to start. A blank page is scary; three lines and a syllable count are a puzzle.' },
      { type: 'h', text: 'The haiku: a moment, held still' },
      { type: 'p', text: 'In English a haiku is usually written as three lines of five, seven and five syllables. More important than the count are two ingredients from the Japanese tradition: a season word that places the moment in time, and a “cut” that sets two images side by side.' },
      { type: 'img', lessonId: 'haiku', index: 0 },
      { type: 'p', text: 'A haiku doesn’t explain feelings. It shows something small and precise, frost on a bench, a folded scarf, and trusts the reader to feel the rest.' },
      { type: 'h', text: 'The limerick: a joke with a beat' },
      { type: 'p', text: 'At the other end of the mood scale is the limerick: five lines, a bouncing rhythm and an AABBA rhyme scheme. The long lines set up the joke, the two short lines speed things up, and the last line lands the punchline.' },
      { type: 'img', lessonId: 'limerick', index: 0 },
      { type: 'tip', text: 'Write the last line first. Once you know the punchline and its rhyme, the first two lines are much easier to find.' },
      { type: 'h', text: 'Write it out beautifully' },
      { type: 'p', text: 'A poem you’ve made deserves better than a phone note. Faux calligraphy makes ordinary handwriting look like brush lettering with any pen: write the word, then thicken every downstroke by drawing a second line beside it and filling the gap.' },
      { type: 'img', lessonId: 'faux-calligraphy', index: 0 },
      { type: 'quote', text: 'Down is thick, up is thin. That’s the whole secret.' },
      { type: 'p', text: 'Write your haiku on a card, letter it slowly, and give it to someone. It takes ten minutes and they’ll probably keep it for years.' },
    ],
  },
];

export const ARTICLE_BY_ID: Record<string, Article> = Object.fromEntries(ARTICLES.map((a) => [a.id, a]));
/** The article (if any) that goes deeper on a lesson. */
export const articleForLesson = (lessonId: string) => ARTICLES.find((a) => a.lessonIds.includes(lessonId));
