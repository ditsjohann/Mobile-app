import type { Lesson } from '../types';

export const LANGUAGE: Lesson[] = [
  {
    id: 'thank-you-five',
    category: 'language',
    title: '“Thank you” in five languages',
    hook: 'The most useful phrase in any language, five times over.',
    minutes: 6,
    story: {
      title: 'The magic word abroad',
      body: 'Travelers often say the same thing: the moment they thanked someone in their own language, the whole conversation changed. A shopkeeper smiled, a stranger offered directions, a waiter brought extra bread. Two syllables can show respect faster than any guidebook.',
    },
    lesson: [
      'Gratitude is one of the first words worth learning anywhere, and it’s often the one people are happiest to hear a visitor try.',
      'Many languages have polite and casual forms. In Japanese, “arigatō” is casual; “arigatō gozaimasu” is polite and safe with strangers.',
      'Pronunciation doesn’t need to be perfect. Effort is what people notice.',
    ],
    steps: [
      'Spanish: gracias (GRAH-see-ahs).',
      'Japanese: arigatō gozaimasu (ah-ree-GAH-toh go-ZAI-mas), the polite form.',
      'Swahili: asante (ah-SAHN-teh). Add “sana” for “thank you very much”.',
      'Korean: gamsahamnida (gahm-sah-hahm-NEE-dah).',
      'Hindi: dhanyavaad (DHUN-yuh-vaad).',
    ],
    example: {
      title: 'Level up',
      body: 'Spanish: “muchas gracias” means “thank you very much”. Swahili: “asante sana”. Same idea: add a word for “very” or “much”.',
    },
    fact: 'Swahili is a lingua franca across East Africa, used by tens of millions of people as a first or second language.',
    activity: {
      type: 'match',
      prompt: 'Match each “thank you” to its language.',
      pairs: [
        ['Gracias', 'Spanish'],
        ['Arigatō', 'Japanese'],
        ['Asante', 'Swahili'],
        ['Gamsahamnida', 'Korean'],
        ['Dhanyavaad', 'Hindi'],
      ],
    },
    quiz: [
      { q: 'How do you say “thank you very much” in Swahili?', options: ['Asante sana', 'Gracias sana', 'Arigatō sana'], answer: 0, why: '“Sana” means “very much”.' },
      { q: 'Which Japanese form is polite?', options: ['Arigatō', 'Arigatō gozaimasu', 'Dōmo'], answer: 1, why: '“Gozaimasu” makes it polite.' },
      { q: '“Gamsahamnida” is…', options: ['Hindi', 'Korean', 'Japanese'], answer: 1, why: 'It’s the formal Korean “thank you”.' },
    ],
    challenge: 'Thank three people today, each in a different one of these languages.',
  },
  {
    id: 'nato-alphabet',
    category: 'language',
    title: 'The NATO phonetic alphabet',
    hook: 'Spell anything clearly, even over a terrible phone line.',
    minutes: 10,
    story: {
      title: 'B or D? P or T?',
      body: 'Over a crackly radio, “B”, “D”, “P” and “T” all sound alike. In aviation and the military, a misheard letter can mean the wrong runway. After testing word lists with speakers of many languages, a spelling alphabet was adopted in the 1950s that is still used by pilots, police and call centers today.',
    },
    lesson: [
      'The spelling alphabet assigns one distinct code word to each letter. The words were chosen to be hard to confuse with each other and pronounceable by speakers of many languages.',
      'It’s officially the International Radiotelephony Spelling Alphabet, but most people call it the NATO alphabet.',
      'Two spellings are deliberate: “Alfa” (not Alpha) and “Juliett” (with two t’s), so speakers of other languages pronounce them correctly.',
    ],
    steps: [
      'Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf.',
      'Hotel, India, Juliett, Kilo, Lima, Mike.',
      'November, Oscar, Papa, Quebec, Romeo, Sierra.',
      'Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.',
      'Practice by spelling your full name out loud.',
    ],
    example: {
      title: 'Booking reference',
      body: 'Your booking code is “BDP7TK”. Say: “Bravo, Delta, Papa, seven, Tango, Kilo.” No “was that a B or a D?”',
    },
    fact: '“Alfa” and “Juliett” are spelled that way on purpose, so speakers of other languages pronounce them correctly.',
    activity: {
      type: 'input',
      prompt: 'Type the code word for each letter.',
      questions: [
        { q: 'K', answers: ['kilo'] },
        { q: 'Q', answers: ['quebec'] },
        { q: 'W', answers: ['whiskey', 'whisky'] },
        { q: 'J', answers: ['juliett', 'juliet'] },
        { q: 'S', answers: ['sierra'] },
      ],
    },
    quiz: [
      { q: 'Code word for M?', options: ['Mother', 'Mike', 'Metro'], answer: 1, why: 'M is Mike.' },
      { q: 'Why “Alfa” instead of “Alpha”?', options: ['A typo', 'So more people pronounce it correctly', 'It’s shorter to type'], answer: 1, why: '“ph” isn’t read as “f” in every language.' },
      { q: 'Which letter is “Echo”?', options: ['A', 'E', 'O'], answer: 1, why: 'E is Echo.' },
    ],
    challenge: 'Spell your name, your street and a friend’s name without looking.',
  },
  {
    id: 'asl-basics',
    category: 'language',
    title: 'Hello and thank you in ASL',
    hook: 'Two signs that make any conversation kinder.',
    minutes: 6,
    story: {
      title: 'A school in Hartford',
      body: 'In 1817, Thomas Hopkins Gallaudet and Laurent Clerc, a Deaf teacher from France, opened the first permanent school for Deaf students in the United States, in Hartford, Connecticut. French Sign Language met local signing traditions there, and American Sign Language grew from that mix.',
    },
    lesson: [
      'American Sign Language is a complete language with its own grammar, used by Deaf communities across the US and parts of Canada.',
      'ASL is not English on the hands. It has its own word order, and facial expressions are part of the grammar. Raised eyebrows can turn a statement into a question.',
      'Because of its history, ASL is more closely related to French Sign Language than to British Sign Language.',
    ],
    steps: [
      'HELLO: hold a flat hand near your forehead, like a casual salute.',
      'Move it outward and away from your head.',
      'THANK YOU: touch the fingertips of a flat hand to your chin.',
      'Move your hand forward and slightly down toward the person.',
      'Add a warm facial expression. It’s part of the meaning.',
    ],
    example: {
      title: 'At a café',
      body: 'Your order arrives and the server is across a noisy room. Catch their eye and sign THANK YOU. It works across distance and noise.',
    },
    fact: 'ASL is historically related to French Sign Language, not British Sign Language.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'ASL is English spelled out with hands.', answer: false, why: 'ASL is a separate language with its own grammar.' },
        { text: 'Facial expressions are part of ASL grammar.', answer: true, why: 'They can mark questions, emphasis and more.' },
        { text: 'ASL and British Sign Language are closely related.', answer: false, why: 'ASL is related to French Sign Language.' },
        { text: 'THANK YOU starts with fingertips at the chin.', answer: true, why: 'Then the hand moves forward toward the person.' },
      ],
    },
    quiz: [
      { q: 'Where does THANK YOU start?', options: ['Forehead', 'Chin', 'Chest'], answer: 1, why: 'Fingertips touch the chin, then move forward.' },
      { q: 'ASL is most related to…', options: ['British Sign Language', 'French Sign Language', 'Spoken English'], answer: 1, why: 'Through Laurent Clerc and the Hartford school.' },
      { q: 'Raised eyebrows can…', options: ['Mean nothing', 'Turn a statement into a question', 'Mean “goodbye”'], answer: 1, why: 'Facial grammar marks question types.' },
    ],
    challenge: 'Use both signs today, and look up the sign for your favorite food.',
  },
  {
    id: 'count-japanese',
    category: 'language',
    title: 'Count to ten in Japanese',
    hook: 'Ichi, ni, san… and why four has two names.',
    minutes: 7,
    story: {
      title: 'Avoiding unlucky numbers',
      body: 'In Japanese, one way to say four is “shi”, which sounds like the word for death. Seven can be “shichi”, which contains the same sound. So people often use the alternative readings “yon” and “nana”. Some hospitals and hotels skip room number 4 altogether.',
    },
    lesson: [
      'Japanese numbers are wonderfully regular. Learn one to ten, and you can build up to 99: eleven is “jū-ichi” (ten-one), twenty is “ni-jū” (two-ten).',
      'Four and seven have two common readings each: shi or yon, shichi or nana. Nine is usually kyū.',
      'The “u” in many words is often barely pronounced, so “desu” sounds like “dess”.',
    ],
    steps: [
      '1 ichi, 2 ni, 3 san.',
      '4 shi or yon, 5 go.',
      '6 roku, 7 shichi or nana.',
      '8 hachi, 9 kyū, 10 jū.',
      'Build bigger numbers: 11 jū-ichi, 20 ni-jū, 35 san-jū-go.',
    ],
    example: {
      title: 'Your age',
      body: 'If you’re 27: ni-jū-nana (two-ten-seven). If you’re 43: yon-jū-san (four-ten-three).',
    },
    fact: 'Because “shi” can sound like the word for death, some buildings in Japan skip room number 4.',
    activity: {
      type: 'match',
      prompt: 'Match the number to the Japanese word.',
      pairs: [
        ['3', 'san'],
        ['5', 'go'],
        ['7', 'nana'],
        ['8', 'hachi'],
        ['10', 'jū'],
      ],
    },
    quiz: [
      { q: 'How do you say 20?', options: ['jū-ni', 'ni-jū', 'ni-ni'], answer: 1, why: 'Two-ten = ni-jū. (jū-ni is 12.)' },
      { q: 'Why is “yon” often used for 4?', options: ['It’s shorter', '“Shi” sounds like the word for death', 'It’s more formal'], answer: 1, why: 'People avoid the unlucky-sounding “shi”.' },
      { q: 'What is “san-jū-go”?', options: ['35', '53', '305'], answer: 0, why: 'Three-ten-five = 35.' },
    ],
    challenge: 'Count your steps up a staircase in Japanese.',
  },
];
