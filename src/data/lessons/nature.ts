import type { Lesson } from '../types';

export const NATURE: Lesson[] = [
  {
    id: 'tree-rings',
    category: 'nature',
    genre: 'Trees',
    title: 'Read a tree’s rings',
    hook: 'A stump is a diary, one line per year.',
    minutes: 5,
    story: {
      title: 'The oldest living things',
      body: 'In the White Mountains of California grow bristlecone pines that were already old when the pyramids were young. Scientists learned their ages without cutting them down, by pulling out a pencil-thin core and counting rings.',
    },
    lesson: [
      'In places with seasons, a tree grows a pale, wide band of wood in spring and a darker, denser band later in the year. One pale band plus one dark band is one year: an annual ring.',
      'Count the dark rings from the centre outward and you have the tree’s approximate age at that height.',
      'Ring width tells a story too: wide rings mean good growing years, narrow rings mean drought, cold or competition. Scars can show old fires.',
    ],
    steps: ['Find a stump or a cut log.', 'Start at the centre (the pith).', 'Count each dark ring outwards to the bark.', 'Look for a run of narrow rings: a hard stretch of years.'],
    example: {
      title: 'Dating old buildings',
      body: 'Matching ring patterns between living trees, old beams and ancient timber lets scientists date wood to the exact year it was cut. This is called dendrochronology.',
    },
    fact: 'A Great Basin bristlecone pine nicknamed Methuselah is more than 4,800 years old. Its exact location is kept secret to protect it.',
    activity: {
      type: 'estimate',
      prompt: 'Make your best guesses.',
      questions: [
        { q: 'A stump shows 37 dark rings. About how old was the tree?', min: 0, max: 100, step: 1, answer: 37, tolerance: 2, unit: 'years', why: 'One ring per year, so about 37 years at that height.' },
        { q: 'About how old is the bristlecone pine called Methuselah?', min: 0, max: 6000, step: 50, answer: 4850, tolerance: 400, unit: 'years', why: 'More than 4,800 years.' },
        { q: 'A core sample is 30 cm long and its rings are about 0.5 mm wide. Roughly how many rings?', min: 0, max: 1500, step: 10, answer: 600, tolerance: 80, unit: 'rings', why: '300 mm ÷ 0.5 mm = about 600 rings, so about 600 years of growth.' },
      ],
    },
    quiz: [
      { q: 'One annual ring is…', options: ['One pale band plus one dark band', 'Only the pale band', 'One month of growth'], answer: 0, why: 'Spring wood plus late wood make one year.' },
      { q: 'Narrow rings usually mean…', options: ['Great years', 'Hard years like drought', 'The tree was young'], answer: 1, why: 'Less growth in tough conditions.' },
      { q: 'Dating wood by its rings is called…', options: ['Dendrochronology', 'Carbon pruning', 'Arborology'], answer: 0, why: 'From Greek dendron, tree.' },
    ],
    challenge: 'Find a stump or log this week and count its rings.',
    deeper: {
      title: 'Rings in the tropics',
      body: [
        'Trees in places without clear seasons often don’t form neat annual rings, which makes them much harder to age.',
        'There, scientists sometimes use radiocarbon dating or long-term measurements of trunk growth instead.',
      ],
    },
  },
  {
    id: 'cloud-types',
    category: 'nature',
    genre: 'Weather',
    title: 'Name the clouds',
    hook: 'Four Latin words explain most of the sky.',
    minutes: 5,
    story: {
      title: 'A pharmacist who loved the sky',
      body: 'In 1802, a young London pharmacist named Luke Howard gave a talk that named the clouds. His Latin words, cumulus, stratus and cirrus, were so useful that meteorologists still use them today.',
    },
    lesson: [
      'Cumulus means “heap”: puffy, cotton-wool clouds with flat bases, common on fair days.',
      'Stratus means “layer”: flat grey sheets that can cover the whole sky and bring drizzle. Cirrus means “curl of hair”: thin, wispy streaks very high up, made of ice crystals.',
      'Combine words for more types. Cumulonimbus is a towering storm cloud (nimbus means rain). Cirrostratus is a high, thin veil that can make a halo around the Sun.',
    ],
    example: {
      title: 'Reading the sky',
      body: 'Cirrus thickening into a milky cirrostratus veil over several hours can be an early sign of an approaching warm front and rain within a day or so.',
    },
    fact: 'The World Meteorological Organization’s International Cloud Atlas lists 10 main cloud genera, all based on Howard’s system.',
    activity: {
      type: 'match',
      prompt: 'Match each cloud to its description.',
      pairs: [
        ['Cumulus', 'Puffy heaps with flat bases'],
        ['Stratus', 'A flat grey layer'],
        ['Cirrus', 'High, wispy streaks of ice'],
        ['Cumulonimbus', 'A towering storm cloud'],
      ],
    },
    quiz: [
      { q: 'Cirrus clouds are made of…', options: ['Ice crystals', 'Dust', 'Warm rain'], answer: 0, why: 'They form very high where it is extremely cold.' },
      { q: 'Which cloud brings thunderstorms?', options: ['Cirrus', 'Cumulonimbus', 'Stratus'], answer: 1, why: 'Towering cumulonimbus clouds produce thunder and lightning.' },
      { q: 'Who named the clouds in 1802?', options: ['Luke Howard', 'Isaac Newton', 'Charles Darwin'], answer: 0, why: 'A pharmacist and amateur meteorologist.' },
    ],
    challenge: 'Look up three times today and name the clouds you see.',
    deeper: {
      title: 'Why clouds float',
      body: [
        'Clouds are tiny water droplets or ice crystals, so small that rising air keeps them aloft and they fall extremely slowly.',
        'A typical cumulus cloud can still contain hundreds of tonnes of water, spread through a huge volume of air.',
      ],
    },
  },
  {
    id: 'bird-watching',
    category: 'nature',
    genre: 'Birds',
    title: 'Identify a bird like a birder',
    hook: 'Shape first, colour last.',
    minutes: 6,
    story: {
      title: 'The blur in the hedge',
      body: 'Most birds are glimpsed for a second before they fly. Beginners try to remember colours and fail. Experienced birders notice size, shape and behaviour, and often know the bird before they see its colours at all.',
    },
    lesson: [
      'Birders call it “GISS”: general impression of size and shape. Is it sparrow-sized, pigeon-sized, crow-sized? Long tail or short? Thick bill for seeds or thin bill for insects?',
      'Then behaviour: does it hop or walk? Climb tree trunks? Flick its tail? Fly in a straight line or a bouncing one?',
      'Habitat narrows it further. Only then check colour and markings, such as wing bars, eye stripes or a coloured breast.',
    ],
    steps: ['Size: compare with a sparrow, pigeon or crow.', 'Shape: bill, tail, legs.', 'Behaviour: how it moves and feeds.', 'Habitat: where you are.', 'Colours and markings last.'],
    example: {
      title: 'Robin or not?',
      body: 'A small, round bird hopping on a lawn, pausing with its head cocked, then pulling up a worm: before you even see the orange breast, behaviour and shape suggest a robin or thrush.',
    },
    fact: 'Free apps such as Merlin can identify birds from a photo or even from their song, using machine learning.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Colour is the first thing experienced birders look at.', answer: false, why: 'Size, shape and behaviour usually come first.' },
        { text: 'A thick, short bill often means a seed-eater.', answer: true, why: 'Finches and sparrows crack seeds with strong bills.' },
        { text: 'How a bird flies can help identify it.', answer: true, why: 'Woodpeckers bounce, for example; many raptors glide.' },
        { text: 'Habitat doesn’t matter for identification.', answer: false, why: 'Where you are rules many species in or out.' },
      ],
    },
    quiz: [
      { q: 'GISS stands for…', options: ['General impression of size and shape', 'Good identification starts slowly', 'Global index of songbird species'], answer: 0, why: 'A birder’s quick overall impression.' },
      { q: 'What should you check last?', options: ['Size', 'Colour and markings', 'Behaviour'], answer: 1, why: 'Colours are easily misread in poor light.' },
      { q: 'A thin, pointed bill often means…', options: ['Insect-eater', 'Seed-cracker', 'Fish-eater only'], answer: 0, why: 'Warblers and wrens pick insects.' },
    ],
    challenge: 'Watch one bird for a full minute and note its size, shape and behaviour before its colours.',
    deeper: {
      title: 'Birding by ear',
      body: [
        'In leafy woods, experienced birders identify far more birds by sound than by sight.',
        'Start with one or two common songs near you and learn them well; each new song becomes easier to remember.',
      ],
    },
  },
  {
    id: 'leave-no-trace',
    category: 'nature',
    genre: 'Outdoors',
    title: 'Leave no trace',
    hook: 'Seven principles for enjoying nature without harming it.',
    minutes: 5,
    story: {
      title: 'Too much love',
      body: 'Popular trails can be worn into muddy gullies, and favourite lakeshores scattered with litter, not by people who don’t care but by many people who each did something small. Leave No Trace grew from that problem.',
    },
    lesson: [
      'Leave No Trace is a set of seven principles: plan ahead and prepare; travel and camp on durable surfaces; dispose of waste properly; leave what you find; minimise campfire impacts; respect wildlife; be considerate of other visitors.',
      'The idea is that small choices multiply. One person picking a flower is nothing. Thousands doing it can empty a meadow.',
      'Practical habits: stay on the trail even when it’s muddy, pack out everything you bring, and watch wildlife from a distance without feeding it.',
    ],
    example: {
      title: 'Why not feed the ducks bread?',
      body: 'Bread fills birds up without giving them the nutrition they need, and leftover bread can foul ponds. Many parks ask visitors to offer seeds or nothing at all.',
    },
    fact: 'The Leave No Trace Center for Outdoor Ethics was founded in the United States in 1994 to teach the principles.',
    activity: {
      type: 'recall',
      prompt: 'Memorise the key words from the seven principles. Then pick them out.',
      items: ['Plan', 'Durable', 'Waste', 'Leave it', 'Campfire', 'Wildlife', 'Others'],
      decoys: ['Shortcut', 'Souvenir', 'Feed', 'Speed', 'Shout'],
      seconds: 15,
    },
    quiz: [
      { q: 'On a muddy trail you should…', options: ['Walk around the mud on the grass', 'Stay on the trail', 'Turn back always'], answer: 1, why: 'Walking around widens the trail and damages plants.' },
      { q: 'Feeding wild animals is…', options: ['Kind and helpful', 'Harmful to their health and behaviour', 'Required in parks'], answer: 1, why: 'It changes behaviour and diet.' },
      { q: 'Your rubbish should…', options: ['Be buried', 'Be packed out', 'Be burned'], answer: 1, why: 'Pack it in, pack it out.' },
    ],
    challenge: 'Next time you’re outside, leave a place cleaner than you found it.',
    deeper: {
      title: 'Durable surfaces',
      body: [
        'Rock, gravel, sand, dry grass and established trails can take footsteps. Fragile plants, biological soil crusts and wet meadows can take years to recover from trampling.',
        'In very popular places, concentrate use on existing paths; in remote places, spread out so no new path forms.',
      ],
    },
  },
  {
    id: 'shadow-stick',
    category: 'nature',
    genre: 'Outdoors',
    title: 'Find north with a stick',
    hook: 'A stick, two stones and 15 minutes of sunshine.',
    minutes: 6,
    story: {
      title: 'No signal',
      body: 'Phones die and compasses get forgotten. But on a sunny day, anyone can find east and west with nothing more than a stick and a bit of patience, because the Sun does the work.',
    },
    lesson: [
      'The Sun moves across the sky from east to west, so shadows move the opposite way: from west to east.',
      'Push a straight stick upright into flat ground. Mark the tip of its shadow with a stone. Wait 15 to 20 minutes and mark the new tip.',
      'A line from the first stone to the second points roughly west to east. Stand with the first stone on your left and the second on your right: you’re facing roughly north.',
    ],
    steps: ['Push a stick upright into flat ground.', 'Mark the shadow’s tip with a stone.', 'Wait 15 to 20 minutes.', 'Mark the new tip.', 'First mark = west, second = east.'],
    example: {
      title: 'Works in both hemispheres',
      body: 'Because the Sun always moves from east to west, the first mark is west and the second east anywhere on Earth. North and south are then at right angles to that line, in both hemispheres.',
    },
    fact: 'The method is most accurate around the middle of the day and less precise near sunrise and sunset or at high latitudes.',
    activity: {
      type: 'order',
      prompt: 'Put the shadow-stick steps in order.',
      items: ['Push a stick upright in flat ground', 'Mark the tip of the shadow', 'Wait 15 to 20 minutes', 'Mark the new shadow tip', 'Draw a line: first mark west, second east'],
    },
    quiz: [
      { q: 'Shadows move from…', options: ['East to west', 'West to east', 'North to south'], answer: 1, why: 'The Sun moves east to west, so shadows go the other way.' },
      { q: 'The first stone marks…', options: ['East', 'West', 'North'], answer: 1, why: 'The first shadow tip is the west end.' },
      { q: 'How long should you wait?', options: ['10 seconds', '15 to 20 minutes', '3 hours'], answer: 1, why: 'Long enough for the shadow to move clearly.' },
    ],
    challenge: 'Try it in a park or garden on the next sunny day and check with a compass app.',
    deeper: {
      title: 'Your watch as a compass',
      body: [
        'With an analogue watch in the Northern Hemisphere, point the hour hand at the Sun. Halfway between the hour hand and 12 is roughly south.',
        'It’s an approximation, thrown off by daylight saving time and your position in the time zone, but useful in a pinch.',
      ],
    },
  },
  {
    id: 'leaf-shapes',
    category: 'nature',
    genre: 'Trees',
    title: 'Know a tree by its leaf',
    hook: 'Simple or compound? Smooth or toothed?',
    minutes: 5,
    story: {
      title: 'The botanist’s questions',
      body: 'Botanists don’t memorise thousands of trees at once. They ask the same few questions about every leaf, and each answer rules out whole groups. With practice, four questions get you most of the way.',
    },
    lesson: [
      'Is the leaf simple (one blade) or compound (made of several leaflets on one stalk, like an ash or a rose)?',
      'What’s the edge like? Smooth (entire), toothed like a saw, or lobed with deep rounded or pointed sections, like oak or maple?',
      'How are leaves arranged on the twig? Opposite each other in pairs, or alternating up the stem? Maples and ashes are opposite; oaks and birches alternate.',
    ],
    example: {
      title: 'Maple vs oak',
      body: 'Both have lobed leaves. But maple lobes are pointed and its leaves grow in opposite pairs; oak lobes are often rounded and its leaves alternate.',
    },
    fact: 'The maple leaf on Canada’s flag has 11 points. Earlier designs had more, but they blurred when the flag flapped in the wind.',
    activity: {
      type: 'match',
      prompt: 'Match the leaf words to their meanings.',
      pairs: [
        ['Compound', 'Several leaflets on one stalk'],
        ['Lobed', 'Deeply cut into sections'],
        ['Toothed', 'A saw-like edge'],
        ['Opposite', 'Leaves grow in pairs'],
      ],
    },
    quiz: [
      { q: 'An ash leaf made of many leaflets is…', options: ['Simple', 'Compound', 'Needle'], answer: 1, why: 'Several leaflets on one stalk.' },
      { q: 'Maple leaves are arranged…', options: ['Opposite', 'Alternate', 'Randomly'], answer: 0, why: 'They grow in pairs.' },
      { q: 'A smooth leaf edge is called…', options: ['Entire', 'Toothed', 'Lobed'], answer: 0, why: 'Botanists call it entire.' },
    ],
    challenge: 'Collect three different leaves and describe each with the four questions.',
    deeper: {
      title: 'Why leaves have different shapes',
      body: [
        'Leaf shape affects how a leaf sheds heat, loses water and resists wind. Toothed leaves are more common in cooler climates.',
        'Scientists have even used the share of toothed leaves in fossil floras to estimate ancient temperatures.',
      ],
    },
  },
];
