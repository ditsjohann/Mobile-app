import type { Lesson } from '../types';

export const FOOD_2: Lesson[] = [
  {
    id: 'boiled-eggs',
    category: 'food',
    title: 'Boil an egg exactly how you like it',
    hook: 'Runny, jammy or firm, it’s all about minutes.',
    minutes: 6,
    story: {
      title: 'The green ring',
      body: 'Overcook a hard-boiled egg and a grey-green ring forms around the yolk. It’s harmless, a reaction between sulphur in the white and iron in the yolk, but it’s a sign the egg cooked too long.',
    },
    lesson: [
      'Lowering eggs into already-boiling water makes timing reliable. Then the minutes decide the yolk: around 6 to 7 minutes for jammy, around 10 to 12 for fully firm (for large eggs straight from the fridge).',
      'Move them straight into cold or iced water when the time is up. That stops the cooking and makes them easier to peel.',
    ],
    steps: [
      'Bring a pot of water to a boil.',
      'Gently lower the eggs in with a spoon.',
      'Set a timer: about 6 to 7 minutes for jammy, 10 to 12 for firm.',
      'Move the eggs into cold or iced water for a few minutes.',
      'Tap, roll and peel, starting from the wide end.',
    ],
    example: {
      title: 'Why the wide end?',
      body: 'There’s a small air pocket under the shell at the wide end. Starting there makes it easier to get under the thin membrane.',
    },
    fact: 'Very fresh eggs are often harder to peel than eggs that are a week or so old.',
    activity: {
      type: 'order',
      prompt: 'Put the steps in order.',
      items: ['Bring water to a boil', 'Lower the eggs in gently', 'Time 6 to 12 minutes', 'Cool in cold water', 'Peel from the wide end'],
    },
    quiz: [
      { q: 'What stops the cooking?', options: ['Cold water', 'Salt', 'Vinegar'], answer: 0, why: 'And helps peeling.' },
      { q: 'A grey-green ring around the yolk means…', options: ['Bad egg', 'Overcooked', 'Undercooked'], answer: 1, why: 'Harmless but overdone.' },
      { q: 'Jammy yolks take about…', options: ['2 minutes', '6 to 7 minutes', '15 minutes'], answer: 1, why: 'For large eggs from the fridge.' },
    ],
    challenge: 'Boil two eggs, one at 7 minutes and one at 11, and compare.',
    deeper: {
      title: 'Proteins set at different temperatures',
      body: [
        'Egg white proteins begin to set at a lower temperature than the yolk’s. That’s why you can have a firm white and a runny yolk.',
        'Some cooks steam eggs instead of boiling. Steam cooks gently and evenly, and many find steamed eggs peel more easily.',
      ],
    },
  },
  {
    id: 'pan-sauce',
    category: 'food',
    title: 'Make a pan sauce',
    hook: 'The brown bits in the pan are flavour. Don’t wash them away.',
    minutes: 8,
    story: {
      title: 'The restaurant trick',
      body: 'After searing a steak or chicken, the pan has brown, sticky bits stuck to it. Many home cooks scrub them off. Restaurant cooks turn them into a sauce in three minutes.',
    },
    lesson: [
      'Those browned bits, called “fond”, are packed with Maillard-reaction flavour. Adding liquid to the hot pan dissolves them; that’s deglazing.',
      'Reduce the liquid to concentrate it, then finish with a knob of cold butter swirled in off the heat to make it glossy and slightly thick.',
    ],
    steps: [
      'Sear your meat or vegetables, then take them out to rest.',
      'Pour off most of the fat, leaving the brown bits.',
      'Add a splash of liquid (stock, wine or water) and scrape the bits up.',
      'Simmer until reduced by about half.',
      'Off the heat, swirl in a cube of cold butter. Season and pour over.',
    ],
    example: {
      title: 'Lemon chicken',
      body: 'After cooking chicken thighs, deglaze with chicken stock and a squeeze of lemon, reduce, then swirl in butter and chopped parsley.',
    },
    fact: '“Fond” is French for “base” or “bottom”.',
    activity: {
      type: 'order',
      prompt: 'Put the steps in order.',
      items: ['Sear and remove the meat', 'Pour off most of the fat', 'Deglaze and scrape', 'Reduce by about half', 'Swirl in cold butter off the heat'],
    },
    quiz: [
      { q: 'What is fond?', options: ['Burnt food', 'Flavourful browned bits', 'A type of pan'], answer: 1, why: 'Maillard flavour stuck to the pan.' },
      { q: 'Deglazing means…', options: ['Adding liquid to dissolve the bits', 'Cleaning the pan', 'Adding sugar'], answer: 0, why: 'Lifting the fond into a sauce.' },
      { q: 'The butter goes in…', options: ['At the start', 'Off the heat, at the end', 'Never'], answer: 1, why: 'For a glossy finish.' },
    ],
    challenge: 'Next time you sear anything, make a 3-minute pan sauce.',
    deeper: {
      title: 'Why cold butter',
      body: [
        'Cold butter melts slowly as you swirl it, so its fat disperses into the liquid as tiny droplets, an emulsion, instead of separating into an oily layer. French cooks call it “monter au beurre”.',
        'Burnt bits are different from fond: if they’re black and bitter, the sauce will be bitter too. Medium heat keeps fond brown.',
      ],
    },
  },
  {
    id: 'bread-basics',
    category: 'food',
    title: 'How bread works',
    hook: 'Flour, water, salt and yeast: four ingredients, a lot of chemistry.',
    minutes: 8,
    story: {
      title: 'Bread before farming',
      body: 'In 2018, archaeologists reported charred bread-like remains at a site in Jordan more than 14,000 years old, from before farming began. People were baking flatbreads before they grew wheat.',
    },
    lesson: [
      'When flour meets water, two proteins form gluten, a stretchy network. Kneading strengthens it. Yeast eats sugars and releases carbon dioxide, which the gluten traps as bubbles: the dough rises.',
      'Salt controls the yeast and tightens the gluten, adding flavour. In the oven, the gas expands, the yeast dies, and the structure sets into bread.',
    ],
    steps: [
      'Mix flour, water, salt and yeast into a shaggy dough.',
      'Knead (or fold) until smooth and stretchy.',
      'Let it rise until roughly doubled.',
      'Shape it, and let it rise again.',
      'Bake in a hot oven until golden and hollow-sounding when tapped underneath.',
    ],
    example: {
      title: 'The windowpane test',
      body: 'Stretch a small piece of dough thin. If it stretches to a translucent “window” without tearing, the gluten is well developed.',
    },
    fact: 'Sourdough uses a culture of wild yeasts and lactic acid bacteria instead of packaged yeast.',
    activity: {
      type: 'order',
      prompt: 'Put the bread steps in order.',
      items: ['Mix the ingredients', 'Knead until stretchy', 'First rise', 'Shape and second rise', 'Bake'],
    },
    quiz: [
      { q: 'What makes dough rise?', options: ['Salt', 'Carbon dioxide from yeast', 'Steam from water only'], answer: 1, why: 'Trapped by gluten.' },
      { q: 'Kneading strengthens…', options: ['Yeast', 'Gluten', 'Crust'], answer: 1, why: 'The stretchy network.' },
      { q: 'Sourdough rises with…', options: ['Baking powder', 'Wild yeast and bacteria', 'Eggs'], answer: 1, why: 'A natural starter culture.' },
    ],
    challenge: 'Do the windowpane test on any dough, or watch a bread video and spot each step.',
    deeper: {
      title: 'Why bread goes stale',
      body: [
        'Staling isn’t mainly drying out: the starch molecules recrystallise as bread cools, making it firm. That’s why stale bread softens again when you warm it.',
        'Refrigeration actually speeds staling. Freezing stops it, which is why freezing sliced bread works so well.',
      ],
    },
  },
  {
    id: 'pasta-water',
    category: 'food',
    title: 'Cook pasta like an Italian',
    hook: 'Salty water, and save a cup before you drain.',
    minutes: 6,
    story: {
      title: 'The cloudy water',
      body: 'Drain pasta and the water poured away is cloudy. That cloudiness is starch, and Italian cooks often save a cup of it. It’s the secret ingredient in many restaurant sauces.',
    },
    lesson: [
      'Salt the water well, so it tastes pleasantly salty. Pasta absorbs water as it cooks, so this is the only chance to season it from the inside.',
      'Starchy pasta water helps bind sauce and pasta. Finishing the pasta in the sauce for the last minute, with a splash of that water, makes the sauce cling instead of sliding off.',
    ],
    steps: [
      'Bring plenty of water to a rolling boil and salt it.',
      'Add the pasta and stir in the first minute so it doesn’t stick.',
      'Cook until al dente: tender with a little bite.',
      'Save a cup of the cooking water, then drain.',
      'Toss pasta in the sauce with a splash of the water for the final minute.',
    ],
    example: {
      title: 'Cacio e pepe',
      body: 'This Roman dish is just pasta, pecorino cheese, black pepper and pasta water. Without the starchy water, the cheese clumps instead of becoming a creamy sauce.',
    },
    fact: '“Al dente” is Italian for “to the tooth”.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Oil in the water stops pasta sticking together.', answer: false, why: 'Stirring early is what stops sticking; oil mostly floats.' },
        { text: 'Pasta water is cloudy because of starch.', answer: true, why: 'Starch released from the pasta.' },
        { text: 'Finishing pasta in the sauce helps it cling.', answer: true, why: 'Starch binds sauce to pasta.' },
        { text: '“Al dente” means very soft.', answer: false, why: 'It means with a little bite.' },
      ],
    },
    quiz: [
      { q: 'Why salt the water?', options: ['To boil faster', 'To season the pasta itself', 'Tradition only'], answer: 1, why: 'Pasta absorbs it.' },
      { q: 'What do you save before draining?', options: ['A cup of cooking water', 'Nothing', 'The salt'], answer: 0, why: 'Starchy water for the sauce.' },
      { q: 'What stops pasta sticking?', options: ['Oil', 'Stirring early', 'Cold water'], answer: 1, why: 'In the first minute or two.' },
    ],
    challenge: 'Next pasta night, finish it in the sauce with pasta water.',
    deeper: {
      title: 'Why oil doesn’t help',
      body: [
        'Oil floats on top of the water, so it barely touches the pasta while cooking. Worse, oily pasta can make the sauce slide off later.',
        'The “boiling point” myth: salt raises water’s boiling point, but at cooking amounts by less than a degree. It’s there for flavour.',
      ],
    },
  },
  {
    id: 'french-omelette',
    category: 'food',
    title: 'A soft French omelette',
    hook: 'Three eggs, butter, and constant motion.',
    minutes: 7,
    story: {
      title: 'The chef’s test',
      body: 'Some chefs famously test new cooks by asking for an omelette. It looks simple, but a pale, smooth, tender French omelette shows heat control, timing and technique all at once.',
    },
    lesson: [
      'A French omelette is cooked over medium heat while you stir constantly, so the eggs form tiny soft curds. It shouldn’t brown at all.',
      'When the eggs are mostly set but still slightly wet on top, you roll the omelette and tip it onto the plate. It finishes cooking in its own heat.',
    ],
    steps: [
      'Beat 3 eggs with a pinch of salt until fully even.',
      'Melt butter in a non-stick pan over medium heat until it foams.',
      'Add the eggs and stir with a spatula while shaking the pan.',
      'When softly set, smooth the surface and stop stirring.',
      'Roll it from the handle side and tip it onto a plate, seam down.',
    ],
    example: {
      title: 'Diner vs French',
      body: 'An American diner omelette is cooked flat until lightly browned, then folded around fillings. The French version is pale, rolled and soft inside. Both are delicious.',
    },
    fact: 'A French omelette is often finished with a quick brush of butter on top for shine.',
    activity: {
      type: 'order',
      prompt: 'Put the omelette steps in order.',
      items: ['Beat eggs with salt', 'Melt butter until foaming', 'Stir and shake as it cooks', 'Smooth and stop stirring', 'Roll and plate seam down'],
    },
    quiz: [
      { q: 'A French omelette should be…', options: ['Brown', 'Pale and soft', 'Crispy'], answer: 1, why: 'No browning.' },
      { q: 'Why stir constantly?', options: ['To make tiny soft curds', 'To cool it', 'To add air only'], answer: 0, why: 'Small curds = creamy texture.' },
      { q: 'It finishes cooking…', options: ['In the oven', 'In its own heat on the plate', 'In the microwave'], answer: 1, why: 'Residual heat.' },
    ],
    challenge: 'Make one omelette this week. Note what you’d change next time.',
    deeper: {
      title: 'Heat is everything',
      body: [
        'Too hot, and the eggs set on contact into rubbery sheets and brown. Too cool, and they take so long they dry out. Foaming butter that doesn’t brown is the right signal.',
        'Adding a little cold butter to the beaten eggs is one chef’s trick: it melts slowly and keeps the curds tender.',
      ],
    },
  },
  {
    id: 'herbs',
    category: 'food',
    title: 'Hardy herbs vs tender herbs',
    hook: 'Some herbs love the heat. Others want to go in at the end.',
    minutes: 5,
    story: {
      title: 'The wilted basil',
      body: 'A pot of tomato sauce simmers for an hour with a handful of basil stirred in at the start. By the end, the basil is dark and its scent is gone. Added at the end, the same leaves would have filled the kitchen with aroma.',
    },
    lesson: [
      'Hardy (woody) herbs like rosemary, thyme, sage, oregano and bay have tough leaves and hold up to long cooking. Add them early so their flavour infuses.',
      'Tender (soft) herbs like basil, parsley, coriander, mint, chives and dill lose flavour quickly with heat. Add them at the end, or raw on top.',
    ],
    example: {
      title: 'One stew, two moments',
      body: 'Add thyme and bay leaves when the stew starts simmering, then stir in chopped parsley just before serving.',
    },
    fact: 'Bay leaves are usually removed before serving because they stay tough after cooking.',
    activity: {
      type: 'match',
      prompt: 'Match each herb to when it goes in.',
      pairs: [
        ['Rosemary', 'Add early to a roast'],
        ['Basil', 'Tear in at the end'],
        ['Bay leaf', 'Simmer, then remove'],
        ['Coriander (cilantro)', 'Scatter raw on top'],
      ],
    },
    quiz: [
      { q: 'Which is a hardy herb?', options: ['Basil', 'Rosemary', 'Dill'], answer: 1, why: 'Woody stems, tough leaves.' },
      { q: 'When do tender herbs go in?', options: ['At the start', 'At the end', 'Never'], answer: 1, why: 'Heat destroys their aroma.' },
      { q: 'Why remove bay leaves?', options: ['They’re poisonous', 'They stay tough', 'They change colour'], answer: 1, why: 'Unpleasant to bite.' },
    ],
    challenge: 'Cook one dish today with a hardy herb early and a tender herb at the end.',
    deeper: {
      title: 'Volatile oils',
      body: [
        'Much of an herb’s aroma comes from volatile oils, compounds that evaporate easily. Tender herbs keep theirs in delicate leaves that release them quickly with heat.',
        'Dried herbs work best with hardy varieties. Dried oregano and thyme are good; dried basil and parsley lose most of what makes them special.',
      ],
    },
  },
  {
    id: 'food-safety',
    category: 'food',
    title: 'The food danger zone',
    hook: 'Two hours on the counter is the limit.',
    minutes: 6,
    story: {
      title: 'The picnic potato salad',
      body: 'A bowl of potato salad sits in the sun at a summer picnic for an afternoon. It looks and smells fine. That’s the problem: bacteria that cause food poisoning usually don’t change the look or smell of food.',
    },
    lesson: [
      'Bacteria multiply fastest between about 4 °C and 60 °C (40 °F and 140 °F), the “danger zone”. Keep cold food cold and hot food hot.',
      'US food-safety guidance is to refrigerate perishable food within 2 hours, or within 1 hour if it’s above about 32 °C (90 °F), like a hot day outside.',
    ],
    steps: [
      'Refrigerate leftovers within 2 hours.',
      'Keep the fridge at or below about 4 °C (40 °F).',
      'Thaw food in the fridge, not on the counter.',
      'Divide big batches into shallow containers so they cool quickly.',
      'When in doubt, throw it out.',
    ],
    example: {
      title: 'Big pot of soup',
      body: 'A huge pot of soup cools slowly in the middle and can sit in the danger zone for hours. Splitting it into smaller containers cools it much faster.',
    },
    fact: 'Food that has sat in the danger zone too long may not look, smell or taste different.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Bacteria multiply fastest between about 4 °C and 60 °C.', answer: true, why: 'The danger zone.' },
        { text: 'If food smells fine, it’s safe.', answer: false, why: 'Many harmful bacteria don’t change smell.' },
        { text: 'Thawing on the counter is the safest method.', answer: false, why: 'Thaw in the fridge.' },
        { text: 'On a hot day the limit is about 1 hour.', answer: true, why: 'Above about 32 °C (90 °F).' },
      ],
    },
    quiz: [
      { q: 'The danger zone is about…', options: ['0 to 4 °C', '4 to 60 °C', '60 to 100 °C'], answer: 1, why: '40 to 140 °F.' },
      { q: 'Refrigerate leftovers within…', options: ['2 hours', '6 hours', 'The next day'], answer: 0, why: '1 hour if it’s hot out.' },
      { q: 'How should you cool a big pot of food?', options: ['Leave it on the stove', 'Divide it into shallow containers', 'Cover it tightly'], answer: 1, why: 'Faster cooling.' },
    ],
    challenge: 'Check your fridge temperature today.',
    deeper: {
      title: 'Why reheating isn’t always enough',
      body: [
        'Some bacteria, like Staphylococcus aureus and Bacillus cereus, produce toxins that heat doesn’t destroy. Reheating can kill the bacteria but leave the toxins.',
        'That’s why the safe approach is preventing growth in the first place, rather than counting on cooking to fix food that sat out too long.',
      ],
    },
  },
  {
    id: 'salt-timing',
    category: 'food',
    title: 'When to salt your food',
    hook: 'The same pinch tastes different depending on when it goes in.',
    minutes: 5,
    story: {
      title: 'The bland steak',
      body: 'A steak salted right as it hits the pan can taste salty on the outside and plain inside. Salted a while earlier, the same steak is seasoned more evenly. Timing changes everything.',
    },
    lesson: [
      'Salt draws moisture out of meat at first. Given time, roughly 40 minutes or more, that salty liquid is reabsorbed, seasoning the meat more deeply. This is dry brining.',
      'For soups and sauces, salt gradually and taste as you go. Liquids reduce as they cook, so salting heavily at the start can leave the end result too salty.',
    ],
    example: {
      title: 'Roast chicken',
      body: 'Many cooks salt a whole chicken the day before and leave it uncovered in the fridge. The skin dries out and roasts crisper, and the meat is seasoned through.',
    },
    fact: 'A small pinch of salt can make sweet foods like caramel and chocolate taste richer.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Salting meat well ahead seasons it more deeply.', answer: true, why: 'The brine is reabsorbed.' },
        { text: 'You should fully salt a soup at the start.', answer: false, why: 'It reduces; salt gradually and taste.' },
        { text: 'Salt can make sweet foods taste richer.', answer: true, why: 'A pinch balances sweetness.' },
      ],
    },
    quiz: [
      { q: 'What is dry brining?', options: ['Salting meat ahead of time', 'Soaking in water', 'Smoking'], answer: 0, why: 'Salt, then wait.' },
      { q: 'Why salt soups gradually?', options: ['They reduce and concentrate', 'Salt evaporates', 'It’s traditional'], answer: 0, why: 'Less liquid = saltier.' },
      { q: 'Uncovered salted chicken in the fridge gets…', options: ['Soggy skin', 'Crisper skin', 'No change'], answer: 1, why: 'The skin dries out.' },
    ],
    challenge: 'Salt your next piece of meat at least 40 minutes before cooking.',
    deeper: {
      title: 'Salt and taste',
      body: [
        'Salt doesn’t only make food taste salty: in small amounts it suppresses bitterness, which makes other flavours stand out.',
        'Different salts have different crystal sizes. A teaspoon of fine table salt is saltier than a teaspoon of flaky salt, so recipes often specify by weight or brand.',
      ],
    },
  },
];
