import type { Lesson } from '../types';

export const SKILL: Lesson[] = [
  {
    id: 'bowline-knot',
    category: 'skill',
    title: 'Tie a bowline knot',
    hook: 'The “king of knots” makes a loop that won’t slip, and still unties easily.',
    minutes: 8,
    story: {
      title: 'The knot that saves lives',
      body: 'Picture a sailor in a storm who has to throw a line to someone in the water. A loop that tightens could crush them, and a loop that slips is useless. For centuries the answer on deck has been the bowline: tie it in seconds, trust it with a person’s weight, and untie it afterwards even if it’s soaking wet.',
    },
    lesson: [
      'A bowline makes a fixed loop at the end of a rope. “Fixed” is the key word: unlike a noose, the loop keeps its size however hard you pull on the standing part.',
      'It works because the working end is trapped by a small loop that tightens around it under load. Take the load off and that little loop relaxes, which is why the knot is easy to undo.',
      'Its one weakness: a bowline can shake loose when it isn’t loaded, for example on a flapping sail. Climbers often back it up with a stopper knot.',
    ],
    steps: [
      'Make a small overhand loop in the standing part of the rope. This is the “rabbit hole”.',
      'Pass the working end up through the loop from underneath: the rabbit comes out of the hole.',
      'Take the end around behind the standing part: the rabbit runs around the tree.',
      'Bring the end back down through the small loop: the rabbit goes back into the hole.',
      'Hold the end and the loop side together and pull the standing part to tighten.',
    ],
    example: {
      title: 'At the campsite',
      body: 'Hanging a food bag from a branch: tie a bowline around the bag’s handle, throw the other end over the branch, and pull. The loop holds the handle without squeezing it, and in the morning it unties in one push.',
    },
    fact: 'The bowline has been used at sea for centuries to tie a line to a ring or post. The loop size stays fixed no matter how hard it is pulled.',
    activity: {
      type: 'order',
      prompt: 'Put the rabbit’s journey in the right order.',
      items: ['Make the rabbit hole (small loop)', 'Rabbit comes up out of the hole', 'Rabbit runs around the tree', 'Rabbit goes back down the hole', 'Pull the standing part to tighten'],
    },
    quiz: [
      { q: 'What makes a bowline special?', options: ['Its loop tightens as you pull', 'Its loop stays the same size under load', 'It can only be tied with wet rope'], answer: 1, why: 'A bowline is a fixed loop: pulling the standing part doesn’t shrink it.' },
      { q: 'In the rhyme, what is the “tree”?', options: ['The working end', 'The small loop', 'The standing part'], answer: 2, why: 'The rabbit (working end) runs around the tree (standing part).' },
      { q: 'When can a bowline come undone by itself?', options: ['When it carries a heavy load', 'When it isn’t loaded and keeps getting shaken', 'Never'], answer: 1, why: 'Without load the small loop relaxes, so repeated shaking can loosen it.' },
    ],
    challenge: 'Tie it five times without looking, then tie one around your own waist.',
  },
  {
    id: 'memory-palace',
    category: 'skill',
    title: 'Build a memory palace',
    hook: 'The 2,500-year-old trick memory champions still use.',
    minutes: 10,
    story: {
      title: 'A banquet hall collapses',
      body: 'Ancient writers tell of the Greek poet Simonides of Ceos, who stepped outside a banquet moments before the roof fell in. The victims couldn’t be recognized, but Simonides could name every one of them: he remembered where each guest had been sitting. Whether or not it happened that way, the method it describes still works.',
    },
    lesson: [
      'Your brain is far better at remembering places and vivid images than lists of words. The method of loci (Latin for “places”) uses that strength.',
      'You link each item you want to remember to a striking image, and leave each image at a spot along a route you know well, like your home. To recall the list, you walk the route in your mind and look at what you left there.',
      'The stranger and more sensory the image, the better it sticks. A loaf of bread is forgettable; a loaf of bread snoring on your doormat is not.',
    ],
    steps: [
      'Choose a familiar place and a fixed route: front door, hallway, kitchen, couch, window.',
      'Turn the first item into an absurd, vivid image.',
      'Place it at the first spot on the route. Make it loud, funny or gross.',
      'Continue with one image per location.',
      'Walk the route in your mind to recall the list in order.',
    ],
    example: {
      title: 'A shopping list',
      body: 'Eggs, milk, batteries. Door: an egg cracks itself open on the handle. Hallway: a river of milk you have to wade through. Kitchen: the fridge hums and sparks because it’s made of batteries.',
    },
    fact: 'Competitive memorizers commonly use memory palaces to remember the order of a shuffled deck of cards in under a minute.',
    activity: {
      type: 'recall',
      prompt: 'You have 20 seconds. Place each word somewhere in your palace, then pick them out from the list.',
      items: ['Anchor', 'Banana', 'Violin', 'Candle', 'Tiger', 'Umbrella'],
      decoys: ['Ladder', 'Pillow', 'Rocket', 'Cactus', 'Bicycle', 'Spoon'],
      seconds: 20,
    },
    quiz: [
      { q: 'What does “loci” mean?', options: ['Places', 'Memories', 'Pictures'], answer: 0, why: 'Method of loci = method of places.' },
      { q: 'Which image will you remember best?', options: ['A loaf of bread', 'A loaf of bread snoring on your doormat', 'The word BREAD'], answer: 1, why: 'Strange, sensory, emotional images stick far better.' },
      { q: 'How do you recall the items?', options: ['Repeat the list aloud', 'Walk the route in your mind', 'Write them down first'], answer: 1, why: 'You retrieve each image by revisiting its location in order.' },
    ],
    challenge: 'Memorize a 10-item list with your palace this morning and recall it tonight.',
  },
  {
    id: 'juggling',
    category: 'skill',
    title: 'Juggle three balls',
    hook: 'It’s just one throw, repeated.',
    minutes: 15,
    story: {
      title: 'The drop is the lesson',
      body: 'Every juggler you’ve ever watched has dropped thousands of balls. Most beginners quit in the first ten minutes because they think drops mean failure. Jugglers think the opposite: each drop tells you which throw went wrong.',
    },
    lesson: [
      'The three-ball cascade is built from a single throw: an arc from one hand to the other that peaks just above eye level. Each hand throws on the inside and catches on the outside.',
      'The rhythm is the secret. You never throw a ball until the one in the air reaches its peak. That gap is when your hand is free to throw.',
      'Learn it in layers: one ball until the arc is boring, then two balls, then three. Rushing to three balls is the most common reason people give up.',
    ],
    steps: [
      'One ball: toss it from hand to hand in an arc peaking just above eye level.',
      'Two balls: throw ball 1; when it peaks, throw ball 2 underneath. Catch both.',
      'Practice two balls starting with each hand until it feels automatic.',
      'Three balls: hold two in your dominant hand. Throw; whenever a ball peaks, throw the next.',
      'Stand facing a bed or sofa so drops don’t roll away.',
    ],
    example: {
      title: 'The two-ball “exchange”',
      body: 'Right throws, ball peaks, left throws underneath, right catches, left catches. Say “throw… throw… catch, catch” out loud. When that sounds steady, add the third ball.',
    },
    fact: 'Researchers have found that learning to juggle is linked to measurable changes in brain areas that process visual motion.',
    activity: {
      type: 'timer',
      prompt: 'A short practice ladder. Grab three rolled-up socks.',
      shape: 'bar',
      rounds: 1,
      phases: [
        { label: 'One ball, hand to hand', seconds: 60 },
        { label: 'Two-ball exchange', seconds: 90 },
        { label: 'Try three balls', seconds: 90 },
      ],
    },
    quiz: [
      { q: 'When do you throw the next ball?', options: ['Right after catching one', 'When the ball in the air peaks', 'Whenever both hands are full'], answer: 1, why: 'Throwing at the peak gives the rhythm and frees your hand in time.' },
      { q: 'How high should each throw peak?', options: ['Just above eye level', 'At chest height', 'As high as possible'], answer: 0, why: 'Consistent, eye-level arcs make the pattern predictable.' },
      { q: 'What’s the most common beginner mistake?', options: ['Using soft balls', 'Rushing to three balls', 'Practicing near a bed'], answer: 1, why: 'Skipping the one- and two-ball stages makes three balls chaotic.' },
    ],
    challenge: 'Get 10 clean catches in a row with three balls.',
  },
  {
    id: 'card-riffle',
    category: 'skill',
    title: 'Riffle shuffle and bridge',
    hook: 'Shuffle cards like a dealer.',
    minutes: 10,
    story: {
      title: 'Seven is the magic number',
      body: 'In 1992 mathematicians Dave Bayer and Persi Diaconis published a famous result about card shuffling. Their answer to “how many riffle shuffles make a deck truly random?” was surprisingly specific: about seven. Fewer, and patterns from the old order survive.',
    },
    lesson: [
      'The riffle interleaves two halves of a deck by releasing cards from your thumbs. The bridge finish arches the cards so they cascade back together with that satisfying ripple.',
      'Control comes from your thumbs, not your fingers. Your fingers just hold the far sides steady while your thumbs let cards fall a few at a time.',
      'Start with the table riffle, which is easier on the cards, before trying the riffle in the air.',
    ],
    steps: [
      'Split the deck into two equal halves on the table, short ends facing each other.',
      'Lift the inner corners with your thumbs, fingers holding the far sides.',
      'Release the cards slowly from your thumbs so they interleave.',
      'Push the halves partly together, then bend them upward into an arch with your thumbs.',
      'Relax your thumbs so the cards cascade down into one deck.',
    ],
    example: {
      title: 'Game night',
      body: 'Between rounds: riffle, riffle, bridge, cut. Do seven riffles before a serious game and nobody can complain the deck wasn’t mixed.',
    },
    fact: 'Mathematicians have shown that about seven riffle shuffles are needed to thoroughly mix a 52-card deck.',
    activity: {
      type: 'order',
      prompt: 'Put the shuffle in order.',
      items: ['Split the deck in two', 'Lift the inner corners with your thumbs', 'Release cards so they interleave', 'Arch the cards into a bridge', 'Let them cascade together'],
    },
    quiz: [
      { q: 'About how many riffles thoroughly mix a deck?', options: ['3', '7', '20'], answer: 1, why: 'Bayer and Diaconis showed about seven riffles randomize a 52-card deck.' },
      { q: 'What controls the release of the cards?', options: ['Your thumbs', 'Your little fingers', 'The table'], answer: 0, why: 'Thumbs let cards fall a few at a time; fingers just steady the deck.' },
      { q: 'What is the “bridge”?', options: ['Cutting the deck', 'Arching the cards so they cascade together', 'Dealing in a line'], answer: 1, why: 'The bridge finishes the riffle by arching and releasing the cards.' },
    ],
    challenge: 'Do seven riffle shuffles with a bridge finish without dropping a card.',
  },
];
