import type { Lesson } from '../types';

export const HISTORY: Lesson[] = [
  {
    id: 'rosetta-stone',
    category: 'history',
    title: 'The Rosetta Stone',
    hook: 'One slab of rock unlocked 3,000 years of Egyptian writing.',
    minutes: 8,
    story: {
      title: 'A race to read the past',
      body: 'In 1799, French soldiers rebuilding a fort near Rashid in the Nile Delta pulled a dark, inscribed stone out of an old wall. Scholars saw at once that it carried one message in three scripts. Over the next two decades it set off a race between Thomas Young in England and Jean-François Champollion in France to read hieroglyphs again.',
    },
    lesson: [
      'The stone carries a decree issued in 196 BC for King Ptolemy V. It is written three times: in hieroglyphs (for temples), in Demotic (everyday Egyptian script) and in ancient Greek (the language of the ruling administration).',
      'Because scholars could read the Greek, the stone worked like an answer key. Young showed that the ovals called cartouches held royal names, and matched sounds to some signs.',
      'Champollion’s breakthrough in 1822 was realizing that hieroglyphs are not just pictures of ideas: many signs stand for sounds, mixed with signs that give meaning. That unlocked the whole system.',
    ],
    example: {
      title: 'Reading a name',
      body: 'In the cartouche of “Ptolemy”, the square stands for P, the half-circle for T, and the lion for L. Matching those sound-signs against the Greek “Ptolemaios” was one of the first steps to cracking the code.',
    },
    fact: 'The stone has been on display in the British Museum since 1802 and is one of its most visited objects.',
    activity: {
      type: 'order',
      prompt: 'Put the events in order.',
      items: ['A decree for Ptolemy V is carved (196 BC)', 'French soldiers find the stone at Rashid (1799)', 'The stone goes on display in London (1802)', 'Champollion announces his breakthrough (1822)'],
    },
    quiz: [
      { q: 'Why could scholars use the stone as a key?', options: ['It had pictures of every word', 'The same text appeared in Greek, which they could read', 'Champollion carved it'], answer: 1, why: 'The Greek version acted as a translation of the hieroglyphs.' },
      { q: 'What did Champollion realize?', options: ['Hieroglyphs only show ideas', 'Many hieroglyphs stand for sounds', 'Demotic is a kind of Greek'], answer: 1, why: 'Hieroglyphs mix sound signs with meaning signs.' },
      { q: 'What do cartouches contain?', options: ['Numbers', 'Royal names', 'Prayers to the Nile'], answer: 1, why: 'Young identified the ovals as royal names.' },
    ],
    challenge: 'Look up how your initials might be written in hieroglyphs and sketch them in a cartouche.',
  },
  {
    id: 'first-flight',
    category: 'history',
    title: 'The first powered flight',
    hook: '12 seconds over a beach that changed the world.',
    minutes: 7,
    story: {
      title: 'A coin toss on a cold beach',
      body: 'On December 14, 1903, Wilbur Wright won a coin toss for the first attempt, but the Flyer stalled and dug into the sand. Three days later, in a freezing wind at Kill Devil Hills near Kitty Hawk, North Carolina, it was Orville’s turn. A local man they had asked to help snapped a photo as the machine lifted off.',
    },
    lesson: [
      'On December 17, 1903, Orville and Wilbur Wright made the first sustained, controlled, powered airplane flights. The first lasted 12 seconds and covered 120 feet.',
      'Others had built engines and gliders. The Wrights’ real breakthrough was control. They studied how birds twist their wingtips and invented “wing warping” so a pilot could roll and balance the aircraft.',
      'They tested hundreds of wing shapes in a homemade wind tunnel and built their own lightweight engine, paid for by their bicycle business in Dayton, Ohio.',
    ],
    example: {
      title: 'Why control mattered',
      body: 'A plane with power but no roll control is like a bicycle with a motor but a locked handlebar: it moves, but the first gust tips it over. Wing warping let the pilot lean into a turn.',
    },
    fact: 'A piece of the 1903 Wright Flyer’s fabric traveled to the Moon with Apollo 11 and later to Mars aboard the Ingenuity helicopter.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The first powered flight lasted about 12 seconds.', answer: true, why: 'Orville’s first flight lasted 12 seconds and covered 120 feet.' },
        { text: 'The Wrights’ key idea was a more powerful engine.', answer: false, why: 'Their key idea was control: wing warping to roll and balance.' },
        { text: 'They paid for their experiments with a bicycle business.', answer: true, why: 'Their Dayton bicycle shop funded the work.' },
        { text: 'Wilbur made the longest flight that day.', answer: true, why: 'Wilbur’s fourth flight covered 852 feet in 59 seconds.' },
      ],
    },
    quiz: [
      { q: 'What year was the first powered flight?', options: ['1893', '1903', '1913'], answer: 1, why: 'December 17, 1903.' },
      { q: 'What was “wing warping” for?', options: ['Going faster', 'Rolling and balancing the plane', 'Landing on water'], answer: 1, why: 'It twisted the wings so the pilot could control roll.' },
      { q: 'How did they test wing shapes?', options: ['In a homemade wind tunnel', 'By copying other planes', 'With computer models'], answer: 0, why: 'They built a wind tunnel and tested hundreds of designs.' },
    ],
    challenge: 'Fold a paper plane and bend the back edges up, then down. How does the flight change?',
  },
  {
    id: 'printing-press',
    category: 'history',
    title: 'Gutenberg’s printing press',
    hook: 'The machine that turned ideas into an avalanche.',
    minutes: 7,
    story: {
      title: 'A goldsmith with a secret project',
      body: 'In the 1440s in Mainz, a goldsmith named Johannes Gutenberg borrowed large sums of money for a project he kept quiet. He was learning to cast tiny metal letters, thousands of them, all exactly the same height. By the mid-1450s his workshop produced a Bible so crisp that buyers thought it had been written by hand.',
    },
    lesson: [
      'Gutenberg combined three things: movable metal type that could be cast quickly and reused, an oil-based ink that stuck to metal, and a screw press adapted from presses used for wine and paper.',
      'Before this, most books in Europe were copied by hand, which took months each. Within a few decades, presses were running in hundreds of European towns and millions of books had been printed.',
      'Cheap books spread new ideas fast. Historians link the press to the Reformation, the Scientific Revolution and rising literacy.',
    ],
    example: {
      title: 'Movable type in practice',
      body: 'To print a page, a typesetter picked letters from a case, lined them up in a frame, inked them and pressed paper on top. After the run, the same letters were taken apart and reused for the next page.',
    },
    fact: 'Fewer than 50 copies of the Gutenberg Bible are known to survive today.',
    activity: {
      type: 'order',
      prompt: 'Print a page: put the steps in order.',
      items: ['Pick metal letters from the type case', 'Line them up in a frame', 'Ink the type', 'Press the paper onto the type', 'Take the letters apart to reuse'],
    },
    quiz: [
      { q: 'What was Gutenberg’s type made of?', options: ['Wood', 'Metal', 'Clay'], answer: 1, why: 'He cast movable type in metal, so letters were uniform and durable.' },
      { q: 'Why did he need a new ink?', options: ['Water-based ink didn’t stick to metal', 'He wanted colored books', 'Old ink was too expensive'], answer: 0, why: 'An oil-based ink adhered to metal type.' },
      { q: 'Around when was his Bible printed?', options: ['c. 1255', 'c. 1455', 'c. 1655'], answer: 1, why: 'The Gutenberg Bible was printed around 1455.' },
    ],
    challenge: 'Find the oldest printed thing you own and look up where and how it was made.',
  },
  {
    id: 'silk-road',
    category: 'history',
    title: 'The Silk Road',
    hook: 'Not one road, but a web that connected continents.',
    minutes: 7,
    story: {
      title: 'A caravan stop in Samarkand',
      body: 'Imagine a caravanserai, a walled inn for traders, at the edge of Samarkand. Camels kneel in the courtyard. One merchant unloads silk from the east, another glassware from the west. Neither will travel the full route; they’ll trade here and turn back. The goods keep moving, hand to hand.',
    },
    lesson: [
      'The Silk Road was a network of land and sea routes linking China, Central Asia, the Middle East, Africa and Europe, active from around the 2nd century BC, when China’s Han dynasty opened routes to the west.',
      'Few people traveled the whole way. Goods passed from trader to trader, and cities at the crossroads grew rich.',
      'Ideas traveled too. Buddhism spread from India into China along these routes, and paper-making moved west from China.',
    ],
    example: {
      title: 'How paper went west',
      body: 'Paper was invented in China. Paper-making later spread through Central Asia to the Islamic world, where cities like Baghdad built paper mills, and from there it reached Europe.',
    },
    fact: 'The name “Silk Road” was only coined in 1877, by German geographer Ferdinand von Richthofen.',
    activity: {
      type: 'match',
      prompt: 'Match each thing to where it came from.',
      pairs: [
        ['Silk', 'China'],
        ['Buddhism', 'India'],
        ['Glassware', 'Roman Mediterranean'],
        ['Paper-making', 'China, then west'],
      ],
    },
    quiz: [
      { q: 'Who coined the name “Silk Road”?', options: ['Marco Polo', 'Ferdinand von Richthofen', 'Genghis Khan'], answer: 1, why: 'Von Richthofen coined “Seidenstraße” in 1877.' },
      { q: 'Did most merchants travel the whole route?', options: ['Yes, end to end', 'No, goods passed from trader to trader', 'Only by sea'], answer: 1, why: 'Goods moved in relays between local traders.' },
      { q: 'Which idea spread along the routes into China?', options: ['Buddhism', 'The printing press', 'The steam engine'], answer: 0, why: 'Buddhism traveled from India into China via these routes.' },
    ],
    challenge: 'Pick one item in your kitchen and trace where it originally came from.',
  },
];
