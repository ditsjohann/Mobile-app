import type { Lesson } from '../types';

export const SCIENCE: Lesson[] = [
  {
    id: 'blue-sky',
    category: 'science',
    title: 'Why the sky is blue',
    hook: 'Sunlight is every color at once. So why do we only see blue?',
    minutes: 7,
    story: {
      title: 'A question kids ask first',
      body: 'Almost every child asks it, and for centuries even scientists got it wrong. Some thought the blue came from water vapor or dust. In the late 1800s, Lord Rayleigh worked out the real answer: tiny gas molecules in the air scatter blue light far more than red.',
    },
    lesson: [
      'White sunlight contains all colors, from red (long waves) to violet (short waves). When it enters the atmosphere, it bumps into nitrogen and oxygen molecules much smaller than its wavelength.',
      'Those molecules scatter short wavelengths much more strongly than long ones. The effect grows steeply, roughly with 1/wavelength⁴, so blue light scatters several times more than red. Scattered blue reaches your eyes from every direction: the whole sky glows blue.',
      'Violet scatters even more, but sunlight contains less of it, some is absorbed high in the atmosphere, and our eyes are less sensitive to it.',
    ],
    example: {
      title: 'Sunsets',
      body: 'At sunset, light crosses much more air to reach you. Most of the blue is scattered away before it arrives, so the light that’s left looks orange and red.',
    },
    fact: 'On Mars, fine dust makes the daytime sky look butterscotch, and its sunsets look bluish.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The sky is blue because it reflects the ocean.', answer: false, why: 'The blue comes from scattering by air molecules.' },
        { text: 'Blue light scatters more than red light.', answer: true, why: 'Shorter wavelengths scatter much more strongly.' },
        { text: 'Sunsets are red because light crosses more air.', answer: true, why: 'The longer path scatters the blue away.' },
        { text: 'Mars has a blue daytime sky.', answer: false, why: 'Mars’s dusty daytime sky looks butterscotch; its sunsets look bluish.' },
      ],
    },
    quiz: [
      { q: 'What is this scattering called?', options: ['Rayleigh scattering', 'Newton bending', 'Doppler shift'], answer: 0, why: 'Named after Lord Rayleigh.' },
      { q: 'Why isn’t the sky violet?', options: ['Violet doesn’t scatter', 'Less violet in sunlight and our eyes are less sensitive to it', 'Clouds block it'], answer: 1, why: 'Sunlight’s spectrum and our eyes favor blue.' },
      { q: 'What scatters the light?', options: ['Tiny gas molecules', 'Big raindrops', 'The ozone hole'], answer: 0, why: 'Nitrogen and oxygen molecules much smaller than the wavelength.' },
    ],
    challenge: 'Watch the sky at noon and at sunset. Note how the color near the horizon changes.',
  },
  {
    id: 'ice-floats',
    category: 'science',
    title: 'Why ice floats',
    hook: 'Most solids sink in their own liquid. Water broke the rules.',
    minutes: 6,
    story: {
      title: 'Life under the ice',
      body: 'In winter a lake freezes over, yet fish swim slowly beneath, alive. If ice sank, lakes would freeze from the bottom up, layer after layer, and many would turn solid. A strange property of water keeps them alive.',
    },
    lesson: [
      'Most substances shrink when they freeze, so the solid sinks. Water does the opposite: ice is about 9% less dense than liquid water.',
      'Water molecules are V-shaped and link through hydrogen bonds. In liquid water those bonds constantly break and re-form, so molecules pack closely. In ice they lock into an open hexagonal lattice that takes up more space.',
      'Liquid water is densest at about 4 °C. In a freezing lake, that 4 °C water sinks to the bottom while colder water and ice stay on top, insulating everything below.',
    ],
    example: {
      title: 'The burst bottle',
      body: 'Fill a glass bottle to the brim with water, seal it and freeze it, and it can crack. As water turns to ice, it expands with enough force to break glass. Pipes burst in winter for the same reason.',
    },
    fact: 'The six-fold symmetry of snowflakes comes from that same hexagonal ice lattice.',
    activity: {
      type: 'match',
      prompt: 'Match each idea to its explanation.',
      pairs: [
        ['Ice', 'About 9% less dense than water'],
        ['Water at 4 °C', 'Densest; sinks to the lake bottom'],
        ['Hydrogen bonds', 'Lock molecules into hexagons'],
        ['Snowflakes', 'Show six-fold symmetry'],
      ],
    },
    quiz: [
      { q: 'At what temperature is liquid water densest?', options: ['0 °C', 'About 4 °C', '100 °C'], answer: 1, why: 'Water is densest near 4 °C.' },
      { q: 'Why is ice less dense?', options: ['It contains air bubbles', 'Its molecules form an open hexagonal lattice', 'It is colder'], answer: 1, why: 'The lattice takes up more space than liquid packing.' },
      { q: 'Why do pipes burst in winter?', options: ['Water expands as it freezes', 'Metal shrinks in the cold', 'Ice is heavier'], answer: 0, why: 'Freezing water expands and pushes outward.' },
    ],
    challenge: 'Freeze a full, sealed plastic bottle of water and see how much it bulges.',
  },
  {
    id: 'fibonacci-nature',
    category: 'science',
    title: 'Fibonacci in nature',
    hook: '1, 1, 2, 3, 5, 8… and the spirals in a sunflower.',
    minutes: 8,
    story: {
      title: 'A puzzle about rabbits',
      body: 'In 1202 the Italian mathematician Leonardo of Pisa, later nicknamed Fibonacci, published “Liber Abaci”. Among its puzzles: if a pair of rabbits produces a new pair every month, and each new pair starts breeding after a month, how many pairs will there be after a year? The answer grows as 1, 1, 2, 3, 5, 8…',
    },
    lesson: [
      'In the Fibonacci sequence, each number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55…',
      'Divide each number by the one before it and the ratio approaches about 1.618, the golden ratio.',
      'Many plants add each new seed or leaf at a constant angle of about 137.5°, the “golden angle”. That packs them efficiently and produces visible spirals, whose counts are often consecutive Fibonacci numbers.',
    ],
    example: {
      title: 'Count a sunflower',
      body: 'Look at the seed head of a sunflower. Count the spirals curving clockwise, then those curving counterclockwise. You’ll often get pairs like 34 and 55, or 55 and 89.',
    },
    fact: 'Fibonacci introduced the sequence to Europe in his 1202 book “Liber Abaci”, although Indian mathematicians had described it centuries earlier.',
    activity: {
      type: 'input',
      prompt: 'Type the missing numbers.',
      questions: [
        { q: '1, 1, 2, 3, 5, 8, 13, 21, __', answers: ['34'], hint: '13 + 21' },
        { q: '…, 34, 55, __', answers: ['89'], hint: '34 + 55' },
        { q: 'The golden angle is about __ degrees', answers: ['137.5', '137,5', '137'], hint: 'Between 137 and 138' },
      ],
    },
    quiz: [
      { q: 'How is each Fibonacci number made?', options: ['Doubling the last one', 'Adding the two before it', 'Squaring it'], answer: 1, why: 'Each term is the sum of the previous two.' },
      { q: 'The ratio of neighbors approaches…', options: ['1.414', '1.618', '3.142'], answer: 1, why: 'The golden ratio, about 1.618.' },
      { q: 'Why do plants use the golden angle?', options: ['To pack seeds efficiently', 'To attract bees', 'It’s random'], answer: 0, why: 'It spaces each new seed so none line up and waste room.' },
    ],
    challenge: 'Find a pinecone, pineapple or succulent and count its spirals.',
  },
  {
    id: 'north-star',
    category: 'science',
    title: 'Find the North Star',
    hook: 'A navigation trick that has guided travelers for centuries.',
    minutes: 6,
    story: {
      title: 'Follow the Drinking Gourd',
      body: 'In the United States before the Civil War, people escaping slavery were said to follow the “Drinking Gourd”, the Big Dipper, to find the North Star and head north toward freedom. Whatever the details of the folk song, the method itself is real and works on any clear night.',
    },
    lesson: [
      'Polaris sits almost exactly above Earth’s North Pole. As Earth spins, every other star seems to circle around it, while Polaris barely moves.',
      'That makes it a reliable compass in the Northern Hemisphere: face Polaris and you’re facing north. Its height above the horizon also roughly equals your latitude.',
      'It isn’t especially bright. You find it by using the Big Dipper as a pointer.',
    ],
    steps: [
      'On a clear night, find the Big Dipper: seven bright stars shaped like a ladle.',
      'Locate the two stars at the outer edge of the bowl: Merak and Dubhe.',
      'Draw a line from Merak through Dubhe, out of the top of the bowl.',
      'Go about five times their distance along that line.',
      'The moderately bright star there is Polaris. Face it: you’re facing north.',
    ],
    example: {
      title: 'Latitude for free',
      body: 'In Paris, at about 49° north, Polaris sits about halfway up the sky. In Singapore, near the equator, it sits right on the horizon.',
    },
    fact: 'Polaris is only around the 50th brightest star in the night sky. It’s famous for its position, not its brightness.',
    activity: {
      type: 'order',
      prompt: 'Put the star-hop in order.',
      items: ['Find the Big Dipper', 'Spot Merak and Dubhe at the bowl’s edge', 'Draw a line from Merak through Dubhe', 'Go about five times that distance', 'Arrive at Polaris'],
    },
    quiz: [
      { q: 'Why does Polaris barely move?', options: ['It’s very close', 'It sits almost above Earth’s North Pole', 'It’s a planet'], answer: 1, why: 'It lines up with Earth’s rotation axis.' },
      { q: 'Which stars point to it?', options: ['Merak and Dubhe', 'Sirius and Vega', 'Betelgeuse and Rigel'], answer: 0, why: 'The two pointer stars of the Big Dipper’s bowl.' },
      { q: 'Polaris’s height above the horizon is roughly your…', options: ['Longitude', 'Latitude', 'Altitude'], answer: 1, why: 'At the equator it’s on the horizon; at the pole it’s overhead.' },
    ],
    challenge: 'Tonight, find Polaris and point north. Check with a compass app.',
  },
];
