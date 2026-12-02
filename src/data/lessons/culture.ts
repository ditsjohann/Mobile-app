import type { Lesson } from '../types';

export const CULTURE: Lesson[] = [
  {
    id: 'japanese-bow',
    category: 'culture',
    genre: 'Customs',
    title: 'How to bow in Japan',
    hook: 'Fifteen, thirty or forty-five degrees.',
    minutes: 5,
    story: {
      title: 'The convenience store',
      body: 'Visitors to Japan often notice that shop staff bow as customers leave, train conductors bow before leaving a carriage, and business partners bow before shaking hands. A bow says hello, thank you, sorry and respect, depending on how deep it is.',
    },
    lesson: [
      'Bow from the waist with a straight back, not just by nodding your head. Keep your eyes looking down and, if standing, hands at your sides (men) or together in front (women, traditionally).',
      'A light bow of about 15°, eshaku, is for casual greetings and passing colleagues. About 30°, keirei, is the standard respectful bow, for customers or meeting someone. About 45°, saikeirei, shows deep respect or a serious apology.',
      'Visitors aren’t expected to be perfect. A sincere small bow, returned when someone bows to you, is always appreciated.',
    ],
    example: {
      title: 'Bow, then shake',
      body: 'In international business in Japan, people often combine both: a small bow with a handshake, or a bow first and then a handshake.',
    },
    fact: 'Japanese companies sometimes train new employees in bowing angles as part of business etiquette courses.',
    activity: {
      type: 'estimate',
      prompt: 'Slide to the angle of each bow.',
      questions: [
        { q: 'Eshaku: a light, casual bow', min: 0, max: 90, step: 1, answer: 15, tolerance: 5, unit: '°', why: 'About 15 degrees.' },
        { q: 'Keirei: the standard respectful bow', min: 0, max: 90, step: 1, answer: 30, tolerance: 5, unit: '°', why: 'About 30 degrees.' },
        { q: 'Saikeirei: the deepest everyday bow', min: 0, max: 90, step: 1, answer: 45, tolerance: 7, unit: '°', why: 'About 45 degrees or more.' },
      ],
    },
    quiz: [
      { q: 'You bow from…', options: ['The neck', 'The waist with a straight back', 'The knees'], answer: 1, why: 'A head nod alone is not a bow.' },
      { q: 'The standard respectful bow is about…', options: ['15°', '30°', '90°'], answer: 1, why: 'Keirei, about 30°.' },
      { q: 'A deep 45° bow can mean…', options: ['A casual hello', 'A serious apology or deep respect', 'Goodbye to a friend'], answer: 1, why: 'Saikeirei is the most formal.' },
    ],
    challenge: 'Practise a 30° bow in front of a mirror: back straight, eyes down.',
    deeper: {
      title: 'Bowing elsewhere',
      body: [
        'Bowing is also customary in Korea, where a deep bow called keunjeol is made on the floor to elders at Lunar New Year.',
        'In Thailand, the wai, palms pressed together with a slight bow, is used for greeting and thanks.',
      ],
    },
  },
  {
    id: 'diwali',
    category: 'culture',
    genre: 'Festivals',
    title: 'Diwali, the festival of lights',
    hook: 'Light over darkness, for more than a billion people.',
    minutes: 5,
    story: {
      title: 'A city of lamps',
      body: 'On the darkest night of the month of Kartik, homes across India and the world fill with small clay oil lamps called diyas. Doorsteps are decorated with colourful patterns, families share sweets, and fireworks light the sky.',
    },
    lesson: [
      'Diwali (or Deepavali, “row of lights”) is celebrated by Hindus, Jains, Sikhs and some Buddhists, usually in October or November, on the new-moon night of the lunar month Kartik.',
      'Its meaning varies by tradition. Many Hindus celebrate the return of Rama to Ayodhya and honour Lakshmi, goddess of prosperity. Jains mark the nirvana of Mahavira; Sikhs celebrate Bandi Chhor Divas.',
      'Common customs include cleaning and decorating the home, lighting diyas, drawing rangoli patterns with coloured powder, exchanging sweets and gifts, and visiting family.',
    ],
    example: {
      title: 'Rangoli',
      body: 'Rangoli are patterns made on the floor at the entrance of a home from coloured powder, rice or flower petals. They welcome guests and, for many families, the goddess Lakshmi.',
    },
    fact: 'Diwali lasts about five days in many places, with the main night of lights in the middle.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Diwali is celebrated only by Hindus.', answer: false, why: 'Jains, Sikhs and some Buddhists also celebrate.' },
        { text: 'Diyas are small oil lamps.', answer: true, why: 'Usually made of clay.' },
        { text: 'Diwali falls on the same calendar date every year.', answer: false, why: 'It follows the lunar calendar, usually October or November.' },
        { text: 'Rangoli are patterns made with coloured powder or petals.', answer: true, why: 'Often at the entrance of a home.' },
      ],
    },
    quiz: [
      { q: 'Deepavali means…', options: ['Row of lights', 'New year', 'Sweet day'], answer: 0, why: 'Deepa = lamp, avali = row.' },
      { q: 'Diwali takes place on…', options: ['A full moon', 'A new moon', 'The summer solstice'], answer: 1, why: 'The darkest night of Kartik.' },
      { q: 'Which goddess is widely honoured at Diwali?', options: ['Lakshmi', 'Athena', 'Freya'], answer: 0, why: 'Goddess of prosperity.' },
    ],
    challenge: 'Find out when Diwali falls this year and one way it’s celebrated near you.',
    deeper: {
      title: 'A global festival',
      body: [
        'Diwali is a public holiday in India, Nepal, Sri Lanka, Singapore, Malaysia, Fiji and several other countries.',
        'Cities with large South Asian communities, like Leicester in the UK, host some of the largest Diwali celebrations outside India.',
      ],
    },
  },
  {
    id: 'chinese-zodiac',
    category: 'culture',
    genre: 'Festivals',
    title: 'The twelve zodiac animals',
    hook: 'Why the Rat comes first.',
    minutes: 5,
    story: {
      title: 'The Great Race',
      body: 'A popular legend says the Jade Emperor held a race to choose the animals of the calendar. The clever Rat rode on the Ox’s back and jumped off at the finish line to win first place. The Pig, who stopped for a meal and a nap, came last.',
    },
    lesson: [
      'The Chinese zodiac is a 12-year cycle, with each year linked to an animal: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog and Pig.',
      'The year changes at Lunar New Year, which falls between late January and mid-February, so someone born in early January belongs to the previous year’s animal.',
      'Versions of the zodiac are used across East and Southeast Asia, with small differences: Vietnam has the Cat instead of the Rabbit, for example.',
    ],
    example: {
      title: 'Red envelopes',
      body: 'At Lunar New Year, elders traditionally give children money in red envelopes (hongbao) for luck. Red is linked with good fortune and is said to scare away the mythical beast Nian.',
    },
    fact: 'The zodiac also combines with five elements (wood, fire, earth, metal, water), making a full cycle of 60 years.',
    activity: {
      type: 'order',
      prompt: 'Put the first six zodiac animals in order, as they finished the Great Race.',
      items: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake'],
    },
    quiz: [
      { q: 'Which animal comes first?', options: ['Dragon', 'Rat', 'Ox'], answer: 1, why: 'It rode on the Ox and jumped ahead.' },
      { q: 'How long is the animal cycle?', options: ['10 years', '12 years', '60 years'], answer: 1, why: 'Twelve animals, one per year.' },
      { q: 'In Vietnam, the Rabbit is replaced by…', options: ['The Cat', 'The Fox', 'The Bear'], answer: 0, why: 'A Vietnamese variation.' },
    ],
    challenge: 'Find out your zodiac animal, and the animal for the coming Lunar New Year.',
    deeper: {
      title: 'The 60-year cycle',
      body: [
        'Each animal pairs with one of five elements in turn, so “Fire Horse” or “Water Rabbit” years come around only every 60 years.',
        'Reaching 60 completes a full cycle, which is why a 60th birthday is especially celebrated in parts of East Asia.',
      ],
    },
  },
  {
    id: 'untranslatable-words',
    category: 'culture',
    genre: 'Ideas',
    title: 'Words that don’t translate',
    hook: 'Hygge, wabi-sabi, ubuntu, saudade.',
    minutes: 5,
    story: {
      title: 'A word for that feeling',
      body: 'Sometimes another language has a single word for something you’ve felt all your life but never named. Finding it can feel like being understood.',
    },
    lesson: [
      'Hygge (Danish): a feeling of cosy, warm togetherness: candles, blankets, good company. Wabi-sabi (Japanese): finding beauty in things that are imperfect, impermanent and simple.',
      'Ubuntu (Nguni languages of southern Africa): “I am because we are”, the idea that people are defined by their relationships and community. Saudade (Portuguese): a deep, bittersweet longing for something or someone absent.',
      'Linguists point out that “untranslatable” really means “not translatable in one word”. You can explain them; you just can’t swap them one-for-one.',
    ],
    example: {
      title: 'Kintsugi',
      body: 'Kintsugi, repairing broken pottery with gold, is often used to illustrate wabi-sabi: the cracks become part of the object’s beauty rather than something to hide.',
    },
    fact: 'Archbishop Desmond Tutu helped make ubuntu known worldwide, describing it as the essence of being human.',
    activity: {
      type: 'match',
      prompt: 'Match each word to its meaning.',
      pairs: [
        ['Hygge', 'Cosy togetherness'],
        ['Wabi-sabi', 'Beauty in imperfection'],
        ['Ubuntu', 'I am because we are'],
        ['Saudade', 'Bittersweet longing'],
      ],
    },
    quiz: [
      { q: 'Hygge comes from…', options: ['Danish', 'Dutch', 'Japanese'], answer: 0, why: 'A Danish word.' },
      { q: 'Kintsugi illustrates…', options: ['Hygge', 'Wabi-sabi', 'Saudade'], answer: 1, why: 'Beauty in imperfection and repair.' },
      { q: '“Untranslatable” usually means…', options: ['Impossible to explain', 'No single-word equivalent', 'A made-up word'], answer: 1, why: 'It can be explained, just not swapped.' },
    ],
    challenge: 'Pick one of these words and notice a moment today that fits it.',
    deeper: {
      title: 'Language and thought',
      body: [
        'Does having a word change what you notice? Research on colour words suggests language can subtly affect how quickly people distinguish shades.',
        'But speakers of every language can still feel and describe things they have no single word for.',
      ],
    },
  },
  {
    id: 'gestures',
    category: 'culture',
    genre: 'Customs',
    title: 'Gestures that change meaning',
    hook: 'A thumbs up isn’t friendly everywhere.',
    minutes: 5,
    story: {
      title: 'Lost in a nod',
      body: 'A traveller in Bulgaria asks if the bus goes to the centre. The driver shakes his head. She steps back, disappointed, and the bus leaves without her. He meant yes.',
    },
    lesson: [
      'Gestures feel universal, but many are learned. In Bulgaria, and in parts of Greece and Albania, a nod can mean no and a head shake can mean yes, especially among older people.',
      'The thumbs up is positive in many countries but has traditionally been rude in parts of the Middle East, West Africa and South America. The “OK” circle has been considered offensive in parts of Brazil and Turkey.',
      'When travelling, words and a smile are safer than gestures, and copying what locals do is a good guide.',
    ],
    example: {
      title: 'Beckoning',
      body: 'Curling your index finger to call someone over is common in the US and UK, but in the Philippines and parts of Asia it’s used for animals and is rude toward people. A palm-down scooping motion is more polite there.',
    },
    fact: 'Even pointing varies: in some cultures people point with their lips or chin, or with the whole hand rather than one finger.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'In Bulgaria a nod can mean no.', answer: true, why: 'Head gestures are often reversed there.' },
        { text: 'The thumbs up means the same everywhere.', answer: false, why: 'It has been rude in some regions.' },
        { text: 'Beckoning with one curled finger is rude in the Philippines.', answer: true, why: 'It’s used for animals.' },
        { text: 'When unsure, copying locals is a good guide.', answer: true, why: 'Observe before you gesture.' },
      ],
    },
    quiz: [
      { q: 'A head shake meaning yes is associated with…', options: ['Bulgaria', 'Japan', 'Canada'], answer: 0, why: 'Also parts of Greece and Albania.' },
      { q: 'Safest abroad is…', options: ['Lots of hand signals', 'Words, a smile and watching locals', 'The OK sign'], answer: 1, why: 'Gestures vary widely.' },
      { q: 'Gestures are mostly…', options: ['Universal', 'Learned and cultural', 'Random'], answer: 1, why: 'Many differ between cultures.' },
    ],
    challenge: 'Ask someone from another country which gesture surprised them most when they travelled.',
    deeper: {
      title: 'Universal expressions',
      body: [
        'Unlike hand gestures, some facial expressions, like smiling and frowning, are recognised widely across cultures, as psychologist Paul Ekman’s research suggested.',
        'Even so, rules about when it’s appropriate to show emotions differ a lot between cultures.',
      ],
    },
  },
  {
    id: 'day-of-the-dead',
    category: 'culture',
    genre: 'Festivals',
    title: 'Día de Muertos',
    hook: 'A celebration of the people we miss.',
    minutes: 5,
    story: {
      title: 'A path of marigolds',
      body: 'In Mexico, on the first days of November, families build altars covered in orange marigolds, candles, photos and favourite foods. The bright petals are said to help the souls of loved ones find their way home for a visit.',
    },
    lesson: [
      'Día de Muertos (Day of the Dead) is celebrated mainly on 1 and 2 November in Mexico and by Mexican communities worldwide. It blends Indigenous traditions with Catholic All Saints’ and All Souls’ Days.',
      'It’s a joyful remembrance, not a sad one. Families clean and decorate graves, share stories and build ofrendas: home altars with photos, candles, water, pan de muerto (bread of the dead) and the person’s favourite things.',
      'Sugar skulls (calaveras) and the elegant skeleton figure La Catrina remind everyone, with humour, that death is part of life.',
    ],
    example: {
      title: 'An ofrenda',
      body: 'An ofrenda might hold a grandmother’s photo, her favourite chocolate, a cup of coffee, marigolds and a candle: a portrait of who she was, made by the people who loved her.',
    },
    fact: 'UNESCO recognised the Indigenous festivity dedicated to the dead as Intangible Cultural Heritage of Humanity in 2003, inscribed on its list in 2008.',
    activity: {
      type: 'reflect',
      prompt: 'Think of someone you remember fondly. What three things would you place on their ofrenda, and why?',
      placeholder: 'Their old radio, because…',
      minWords: 12,
    },
    quiz: [
      { q: 'Día de Muertos is mainly celebrated on…', options: ['31 October', '1 and 2 November', '25 December'], answer: 1, why: 'Matching All Saints’ and All Souls’ Days.' },
      { q: 'An ofrenda is…', options: ['A parade', 'A home altar', 'A song'], answer: 1, why: 'With photos, food and flowers.' },
      { q: 'The flower most linked to the festival is…', options: ['The rose', 'The marigold', 'The tulip'], answer: 1, why: 'Cempasúchil, the Mexican marigold.' },
    ],
    challenge: 'Share a favourite memory of someone you miss with a friend or family member.',
    deeper: {
      title: 'La Catrina',
      body: [
        'La Catrina began as a satirical etching by printmaker José Guadalupe Posada in the early 1900s, mocking people who copied European fashions.',
        'Diego Rivera later painted her in a famous mural, and she became one of the festival’s best-known symbols.',
      ],
    },
  },
];
