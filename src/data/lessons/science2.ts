import type { Lesson } from '../types';

export const SCIENCE_2: Lesson[] = [
  {
    id: 'why-seasons',
    category: 'science',
    title: 'Why we have seasons',
    hook: 'It isn’t about how close Earth is to the Sun.',
    minutes: 7,
    story: {
      title: 'Christmas on the beach',
      body: 'In Sydney, people often spend Christmas Day at the beach. In Oslo it’s dark by mid-afternoon. Same day, same distance to the Sun. The difference is which way Earth is tilted.',
    },
    lesson: [
      'Earth’s axis is tilted about 23.4 degrees. As Earth orbits the Sun, first the Northern Hemisphere and then the Southern Hemisphere is tilted toward it.',
      'The hemisphere tilted toward the Sun gets sunlight more directly and for more hours each day: summer. The other gets low-angled light and short days: winter.',
    ],
    example: {
      title: 'The distance myth',
      body: 'Earth is actually closest to the Sun in early January, during the northern winter. If distance caused seasons, both hemispheres would have summer at the same time.',
    },
    fact: 'At the equator, day length stays close to 12 hours all year round.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Seasons happen because Earth gets closer to and further from the Sun.', answer: false, why: 'Tilt causes seasons; Earth is closest in January.' },
        { text: 'Earth’s axis is tilted about 23.4°.', answer: true, why: 'That tilt drives the seasons.' },
        { text: 'When it’s summer in the north, it’s winter in the south.', answer: true, why: 'Opposite hemispheres, opposite seasons.' },
        { text: 'Summer days are longer than winter days.', answer: true, why: 'More hours of sunlight.' },
      ],
    },
    quiz: [
      { q: 'What causes the seasons?', options: ['Distance to the Sun', 'Earth’s axial tilt', 'The Moon'], answer: 1, why: 'About 23.4° of tilt.' },
      { q: 'When is Earth closest to the Sun?', options: ['Early January', 'July', 'March'], answer: 0, why: 'During the northern winter.' },
      { q: 'Summer sunlight is…', options: ['More direct and longer', 'Weaker', 'Unchanged'], answer: 0, why: 'Higher Sun, longer days.' },
    ],
    challenge: 'Note today’s sunrise and sunset times. Check again in a month.',
    deeper: {
      title: 'Solstices and equinoxes',
      body: [
        'At the June solstice the North Pole tilts most toward the Sun: the longest day in the north and shortest in the south. In December it’s the reverse.',
        'At the equinoxes in March and September, neither pole tilts toward the Sun, and day and night are nearly equal everywhere.',
      ],
    },
  },
  {
    id: 'moon-phases',
    category: 'science',
    title: 'The phases of the Moon',
    hook: 'The Moon doesn’t change shape. Our view of its sunlit half does.',
    minutes: 6,
    story: {
      title: 'The calendar in the sky',
      body: 'Long before printed calendars, people tracked time by the Moon. Many calendars still do: the Islamic calendar follows lunar months, and festivals like Easter, Ramadan and Lunar New Year are set using the Moon.',
    },
    lesson: [
      'Half the Moon is always lit by the Sun. As the Moon orbits Earth, we see different amounts of that sunlit half: none at new moon, all of it at full moon.',
      'The cycle takes about 29.5 days. Between new and full the lit part grows (waxing); after full it shrinks (waning).',
    ],
    example: {
      title: 'Reading the crescent',
      body: 'In the Northern Hemisphere, a waxing moon is lit on the right; a waning moon on the left. In the Southern Hemisphere it’s the other way around.',
    },
    fact: 'The Moon always shows us nearly the same face, because it rotates once for every orbit around Earth.',
    activity: {
      type: 'order',
      prompt: 'Put the phases in order, starting from new moon.',
      items: ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
    },
    quiz: [
      { q: 'How long is a cycle of phases?', options: ['About 7 days', 'About 29.5 days', 'About 365 days'], answer: 1, why: 'A lunar month.' },
      { q: 'Waxing means the lit part is…', options: ['Growing', 'Shrinking', 'Gone'], answer: 0, why: 'Waxing grows, waning shrinks.' },
      { q: 'At new moon we see…', options: ['All the lit half', 'None of the lit half', 'Half'], answer: 1, why: 'The lit side faces away from us.' },
    ],
    challenge: 'Look at the Moon tonight and name its phase.',
    deeper: {
      title: 'Not Earth’s shadow',
      body: [
        'A common myth is that phases are Earth’s shadow on the Moon. That only happens during a lunar eclipse, which can occur only at full moon.',
        'The month of phases (29.5 days) is longer than the Moon’s orbit relative to the stars (about 27.3 days), because Earth moves along its own orbit meanwhile.',
      ],
    },
  },
  {
    id: 'photosynthesis',
    category: 'science',
    title: 'Photosynthesis',
    hook: 'How plants turn air, water and light into food and oxygen.',
    minutes: 7,
    story: {
      title: 'Where does a tree’s weight come from?',
      body: 'In the 1600s, Jan Baptist van Helmont grew a willow in a pot for five years. The tree gained over 70 kilograms, but the soil barely lost any weight. Most of a tree’s mass, we now know, comes from the air.',
    },
    lesson: [
      'In photosynthesis, plants take in carbon dioxide from the air and water from the soil, and use the energy of light to turn them into sugar (glucose) and oxygen.',
      'It happens in chloroplasts, which contain the green pigment chlorophyll. Chlorophyll absorbs red and blue light and reflects green, which is why leaves look green.',
    ],
    example: {
      title: 'The equation',
      body: '6 CO₂ + 6 H₂O + light energy → C₆H₁₂O₆ + 6 O₂. Six carbon dioxide and six water become one glucose and six oxygen.',
    },
    fact: 'The oxygen released in photosynthesis comes from splitting water molecules.',
    activity: {
      type: 'match',
      prompt: 'Match each part to its role.',
      pairs: [
        ['Carbon dioxide', 'Taken from the air'],
        ['Water', 'Taken from the soil'],
        ['Light', 'Provides the energy'],
        ['Oxygen', 'Released as a by-product'],
        ['Chlorophyll', 'Absorbs the light'],
      ],
    },
    quiz: [
      { q: 'Which gas do plants take in for photosynthesis?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen'], answer: 1, why: 'CO₂ from the air.' },
      { q: 'Why are leaves green?', options: ['Chlorophyll reflects green light', 'They contain green water', 'They absorb green light'], answer: 0, why: 'Red and blue are absorbed.' },
      { q: 'Most of a tree’s mass comes from…', options: ['Soil', 'Air (carbon dioxide)', 'Sunlight'], answer: 1, why: 'Carbon from CO₂ builds the plant.' },
    ],
    challenge: 'Find the greenest and the palest leaf you can today. Which gets more light?',
    deeper: {
      title: 'Two stages',
      body: [
        'Photosynthesis has light-dependent reactions, which split water and capture energy, and the Calvin cycle, which uses that energy to build sugar from carbon dioxide.',
        'Plants also respire, using oxygen and sugar for energy, day and night. Over a full day a healthy plant still produces more oxygen than it uses.',
      ],
    },
  },
  {
    id: 'lightning-distance',
    category: 'science',
    title: 'How far away is the lightning?',
    hook: 'Count the seconds. Divide by three.',
    minutes: 5,
    story: {
      title: 'Counting in the dark',
      body: 'Children often count between the flash and the rumble during a storm. That old habit is real physics: light arrives almost instantly, but sound plods along at about a third of a kilometre per second.',
    },
    lesson: [
      'Sound travels through air at about 343 metres per second (at 20 °C). Light is so fast that the flash arrives practically instantly.',
      'So count the seconds from flash to thunder: divide by 3 for kilometres, or by 5 for miles. Six seconds is about 2 km away.',
    ],
    example: {
      title: 'The 30-second rule',
      body: 'Safety guidance often says that if thunder follows lightning within about 30 seconds, you’re close enough to be in danger and should go indoors.',
    },
    fact: 'If you can hear thunder, you are close enough to be struck by lightning, safety agencies warn.',
    activity: {
      type: 'input',
      prompt: 'How far away is the strike? Answer in whole kilometres.',
      questions: [
        { q: '9 seconds between flash and thunder', answers: ['3'], hint: 'Divide by 3' },
        { q: '15 seconds', answers: ['5'] },
        { q: '3 seconds', answers: ['1'] },
      ],
    },
    quiz: [
      { q: 'Speed of sound in air is about…', options: ['34 m/s', '343 m/s', '3,430 m/s'], answer: 1, why: 'At about 20 °C.' },
      { q: '12 seconds of counting means about…', options: ['2 km', '4 km', '12 km'], answer: 1, why: '12 ÷ 3 = 4.' },
      { q: 'Why does the flash arrive first?', options: ['Light is much faster than sound', 'Thunder starts later', 'It doesn’t'], answer: 0, why: 'Light is about a million times faster.' },
    ],
    challenge: 'Next storm, count and estimate the distance of three strikes.',
    deeper: {
      title: 'What thunder is',
      body: [
        'Lightning heats the air in its path to tens of thousands of degrees in a fraction of a second. The air expands explosively, creating the shock wave we hear as thunder.',
        'The rumbling comes from different parts of a long lightning channel being at different distances from you, so their sound arrives at slightly different times.',
      ],
    },
  },
  {
    id: 'dna-basics',
    category: 'science',
    title: 'DNA’s four-letter code',
    hook: 'A, T, C and G: the instructions for every living thing.',
    minutes: 7,
    story: {
      title: 'Photo 51',
      body: 'In 1952, Rosalind Franklin and her student Raymond Gosling produced an X-ray image of DNA known as Photo 51. It helped James Watson and Francis Crick build their 1953 model of DNA as a double helix.',
    },
    lesson: [
      'DNA is a long molecule made of two strands twisted into a double helix. Each strand carries a sequence of four bases: adenine (A), thymine (T), cytosine (C) and guanine (G).',
      'The bases pair in a fixed way across the strands: A with T, and C with G. That means each strand contains the information to rebuild the other, which is how DNA copies itself.',
    ],
    example: {
      title: 'Reading the partner strand',
      body: 'If one strand reads A-T-G-C, the other reads T-A-C-G. Each letter is replaced by its partner.',
    },
    fact: 'The human genome contains roughly 3 billion base pairs.',
    activity: {
      type: 'input',
      prompt: 'Write the partner strand (A↔T, C↔G).',
      questions: [
        { q: 'GATC', answers: ['ctag'] },
        { q: 'AACG', answers: ['ttgc'] },
        { q: 'TTGCA', answers: ['aacgt'] },
      ],
    },
    quiz: [
      { q: 'A pairs with…', options: ['C', 'G', 'T'], answer: 2, why: 'A–T, C–G.' },
      { q: 'DNA’s shape is…', options: ['A double helix', 'A single straight line', 'A sphere'], answer: 0, why: 'Two twisted strands.' },
      { q: 'Whose X-ray image helped reveal the structure?', options: ['Rosalind Franklin’s team', 'Marie Curie', 'Gregor Mendel'], answer: 0, why: 'Photo 51, 1952.' },
    ],
    challenge: 'Write your initials as DNA letters where you can (A, C, G, T) and find their partner strand.',
    deeper: {
      title: 'From DNA to protein',
      body: [
        'A gene’s DNA is copied into messenger RNA, which is read three letters at a time. Each three-letter codon specifies an amino acid, and chains of amino acids fold into proteins.',
        'Only a small share of human DNA, around 1 to 2 percent, codes directly for proteins. Much of the rest helps regulate when and where genes are used.',
      ],
    },
  },
  {
    id: 'how-vaccines-work',
    category: 'science',
    title: 'How vaccines work',
    hook: 'A rehearsal for your immune system.',
    minutes: 7,
    story: {
      title: 'Milkmaids and cowpox',
      body: 'In 1796, the English doctor Edward Jenner tested an old observation: milkmaids who caught mild cowpox seemed protected from deadly smallpox. He inoculated a boy with cowpox and later exposed him to smallpox. The boy didn’t get sick. The word vaccine comes from “vacca”, Latin for cow.',
    },
    lesson: [
      'Your immune system remembers germs it has fought. A vaccine shows it a harmless version or piece of a germ, so it builds that memory without you going through the illness.',
      'If the real germ shows up later, memory cells recognise it and the immune system responds faster and more strongly, often stopping illness or making it milder.',
    ],
    example: {
      title: 'Different types',
      body: 'Some vaccines use weakened or inactivated germs; others use a single protein from the germ, or instructions (like mRNA) that let your cells make that protein briefly.',
    },
    fact: 'Smallpox was declared eradicated worldwide by the World Health Organization in 1980.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Vaccines train the immune system to recognise a germ.', answer: true, why: 'They build immune memory.' },
        { text: 'The word vaccine comes from the Latin for cow.', answer: true, why: 'From Jenner’s cowpox work.' },
        { text: 'Smallpox was eradicated worldwide.', answer: true, why: 'Declared by WHO in 1980.' },
        { text: 'Memory cells make the second response slower.', answer: false, why: 'Faster and stronger.' },
      ],
    },
    quiz: [
      { q: 'What does a vaccine show the immune system?', options: ['A harmless version or piece of a germ', 'Antibiotics', 'Vitamins'], answer: 0, why: 'So it can build memory safely.' },
      { q: 'Who pioneered vaccination with cowpox?', options: ['Edward Jenner', 'Louis Pasteur', 'Alexander Fleming'], answer: 0, why: 'In 1796.' },
      { q: 'Which disease has been eradicated?', options: ['Measles', 'Smallpox', 'Flu'], answer: 1, why: 'Declared eradicated in 1980.' },
    ],
    challenge: 'Find out which vaccines are recommended for adults in your country.',
    deeper: {
      title: 'Herd immunity',
      body: [
        'When enough people in a community are immune, a germ struggles to spread, which protects people who can’t be vaccinated, such as newborns or some people with weakened immune systems.',
        'The share needed depends on how contagious a disease is. For very contagious diseases like measles, it’s commonly estimated at around 95 percent.',
      ],
    },
  },
  {
    id: 'archimedes',
    category: 'science',
    title: 'Why ships float',
    hook: 'A steel ship floats because of the water it pushes aside.',
    minutes: 6,
    story: {
      title: 'Eureka',
      body: 'Legend says the Greek mathematician Archimedes noticed the water rising as he stepped into a bath, and ran through the streets shouting “Eureka!”, “I have found it!”. The story may be embellished, but the principle bears his name.',
    },
    lesson: [
      'Archimedes’ principle: an object in a fluid is pushed up by a force equal to the weight of the fluid it displaces.',
      'An object floats if it can displace its own weight of water before it’s fully submerged. A steel ship is shaped as a huge hollow hull, so it displaces a lot of water for its weight.',
    ],
    example: {
      title: 'Ball of foil vs boat of foil',
      body: 'Crumple a sheet of aluminium foil into a tight ball and it sinks. Fold the same sheet into a boat and it floats. Same weight, different amount of water pushed aside.',
    },
    fact: 'Ships float higher in salt water than in fresh water, because salt water is denser.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'A floating object displaces its own weight of water.', answer: true, why: 'That’s the balance point.' },
        { text: 'Steel ships float because steel is lighter than water.', answer: false, why: 'Steel is denser; the hollow shape does it.' },
        { text: 'Ships float higher in salt water.', answer: true, why: 'Salt water is denser.' },
        { text: 'A crumpled foil ball and a foil boat displace the same water.', answer: false, why: 'The boat shape displaces more.' },
      ],
    },
    quiz: [
      { q: 'The upward push equals the weight of…', options: ['The object', 'The fluid displaced', 'The air above'], answer: 1, why: 'Archimedes’ principle.' },
      { q: 'Why does a steel ship float?', options: ['Its hollow shape displaces lots of water', 'Steel floats', 'Engines hold it up'], answer: 0, why: 'Shape, not material.' },
      { q: 'Ships float higher in…', options: ['Fresh water', 'Salt water', 'No difference'], answer: 1, why: 'Denser water pushes up harder.' },
    ],
    challenge: 'Try the foil ball vs foil boat test in a sink.',
    deeper: {
      title: 'Load lines',
      body: [
        'Many cargo ships carry a Plimsoll line, a mark showing how deep they may safely sit in different waters: fresh or salt, summer or winter.',
        'Submarines dive and surface by filling ballast tanks with water or blowing them out with air, changing how much they weigh compared with the water they displace.',
      ],
    },
  },
  {
    id: 'rainbows',
    category: 'science',
    title: 'How rainbows form',
    hook: 'Sun behind you, rain in front, and 42 degrees of magic.',
    minutes: 6,
    story: {
      title: 'Newton’s prism',
      body: 'In the 1660s, Isaac Newton passed sunlight through a glass prism and saw it spread into a band of colours. He showed that white light is a mix of colours, and that a second prism could recombine them.',
    },
    lesson: [
      'Inside each raindrop, sunlight bends (refracts) as it enters, reflects off the back of the drop, and bends again as it leaves. Each colour bends by a slightly different amount, so the colours separate.',
      'You only see a rainbow with the Sun behind you. The bow appears at about 42 degrees from the point directly opposite the Sun, with red on the outside and violet on the inside.',
    ],
    example: {
      title: 'Garden hose rainbow',
      body: 'Stand with your back to the Sun in the late afternoon and spray a fine mist from a hose. A rainbow appears in the spray.',
    },
    fact: 'In a double rainbow, the fainter outer bow has its colours reversed: red on the inside.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'You see a rainbow with the Sun behind you.', answer: true, why: 'Light reflects back toward you.' },
        { text: 'Red is on the outside of the main bow.', answer: true, why: 'Violet is on the inside.' },
        { text: 'Rainbows are caused by light bouncing off clouds.', answer: false, why: 'Refraction and reflection in raindrops.' },
        { text: 'A secondary bow has its colours reversed.', answer: true, why: 'Light reflects twice inside the drops.' },
      ],
    },
    quiz: [
      { q: 'Where must the Sun be?', options: ['In front of you', 'Behind you', 'Directly overhead'], answer: 1, why: 'Rainbows face away from the Sun.' },
      { q: 'What separates the colours?', options: ['Different colours bend by different amounts', 'Wind', 'Clouds'], answer: 0, why: 'Dispersion.' },
      { q: 'The bow sits at about…', options: ['10°', '42°', '90°'], answer: 1, why: 'From the anti-solar point.' },
    ],
    challenge: 'Make a hose or spray-bottle rainbow with your back to the Sun.',
    deeper: {
      title: 'Why it’s a circle',
      body: [
        'Every drop at about 42° from the point opposite the Sun sends red light to your eye, and all such points form a circle. The ground usually hides the lower part, so we see an arc.',
        'From an aeroplane, you can sometimes see a full circular rainbow. Each person sees their own rainbow, from their own set of drops.',
      ],
    },
  },
];
