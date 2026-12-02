import type { Lesson } from '../types';

export const LANGUAGE_2: Lesson[] = [
  {
    id: 'hello-five',
    category: 'language',
    title: '“Hello” in five languages',
    hook: 'The first word of every friendship, five ways.',
    minutes: 6,
    story: {
      title: 'One word, a different welcome',
      body: 'Greeting someone in their own language, even badly, says “I made an effort for you”. Shopkeepers, hosts and new colleagues almost always light up.',
    },
    lesson: [
      'Greetings often carry more than “hello”. The Hindi “namaste” comes with palms pressed together. The Japanese “konnichiwa” is used during the day, while mornings use “ohayō gozaimasu”.',
      'Many languages separate formal and casual greetings. When unsure, use the formal one; it’s rarely wrong.',
    ],
    steps: [
      'Spanish: hola (OH-lah).',
      'French: bonjour (bon-ZHOOR).',
      'Italian: ciao (CHOW) casually, or buongiorno (bwon-JOR-no) more formally.',
      'Japanese: konnichiwa (kon-nee-chee-wah), during the day.',
      'Hindi: namaste (NUH-muh-stay), with palms together.',
    ],
    example: {
      title: 'Ciao goes both ways',
      body: 'In Italian, “ciao” means both hello and goodbye among friends. It comes from a Venetian expression meaning roughly “at your service”.',
    },
    fact: '“Ciao” comes from the Venetian “s-ciào vostro”, roughly “I am your servant”.',
    activity: {
      type: 'match',
      prompt: 'Match each greeting to its language.',
      pairs: [
        ['Hola', 'Spanish'],
        ['Bonjour', 'French'],
        ['Ciao', 'Italian'],
        ['Konnichiwa', 'Japanese'],
        ['Namaste', 'Hindi'],
      ],
    },
    quiz: [
      { q: 'Which greeting is used for both hello and goodbye?', options: ['Bonjour', 'Ciao', 'Hola'], answer: 1, why: 'Among friends in Italian.' },
      { q: '“Konnichiwa” is used…', options: ['In the morning only', 'During the day', 'At bedtime'], answer: 1, why: 'Mornings use ohayō gozaimasu.' },
      { q: 'When unsure, choose…', options: ['The casual form', 'The formal form', 'Silence'], answer: 1, why: 'Formal is rarely wrong.' },
    ],
    challenge: 'Greet three people today in three different languages.',
    deeper: {
      title: 'Formality in language',
      body: [
        'Many languages encode politeness in grammar. French has “tu” and “vous”, German “du” and “Sie”. Japanese and Korean go further, with whole systems of polite verb endings.',
        'English lost its informal “thou” centuries ago, which is why English speakers often find the choice tricky in other languages.',
      ],
    },
  },
  {
    id: 'word-roots',
    category: 'language',
    title: 'Greek and Latin word roots',
    hook: 'Learn one root, unlock dozens of words.',
    minutes: 7,
    story: {
      title: 'The word you never studied',
      body: 'You may never have heard the word “chronometer”, but you can probably guess it: “chrono” means time, “meter” means measure. A clock that measures time precisely. Roots make unfamiliar words readable.',
    },
    lesson: [
      'A large share of English vocabulary, especially in science and medicine, is built from Greek and Latin parts. Knowing common roots lets you decode long words.',
      'Greek roots include bio (life), graph (write), tele (far), phon (sound) and chrono (time). Latin roots include aqua (water), port (carry), scrib or script (write) and dict (say).',
    ],
    example: {
      title: 'Decoding',
      body: '“Telephone”: far + sound. “Biography”: life + writing. “Portable”: able to be carried. “Dictate”: to say aloud for writing.',
    },
    fact: 'Many studies of English vocabulary find that well over half of its words have Latin or Greek origins, often via French.',
    activity: {
      type: 'match',
      prompt: 'Match each root to its meaning.',
      pairs: [
        ['bio', 'life'],
        ['tele', 'far'],
        ['phon', 'sound'],
        ['aqua', 'water'],
        ['port', 'carry'],
      ],
    },
    quiz: [
      { q: '“Chrono” means…', options: ['Colour', 'Time', 'Body'], answer: 1, why: 'Chronology, chronometer.' },
      { q: '“Telescope” is roughly…', options: ['Far + see', 'Sound + see', 'Life + look'], answer: 0, why: 'Tele (far) + scope (look).' },
      { q: '“Aquarium” relates to…', options: ['Air', 'Water', 'Fire'], answer: 1, why: 'Latin aqua.' },
    ],
    challenge: 'Find three words today that contain “graph” or “port” and decode them.',
    deeper: {
      title: 'Hybrid words',
      body: [
        '“Television” is a hybrid: Greek tele (far) plus Latin visio (seeing). Purists once complained, but hybrids are everywhere now.',
        'English also got many Latin roots indirectly through French after the Norman Conquest of 1066, which is why it often has pairs like “kingly” (Germanic) and “royal” (French/Latin).',
      ],
    },
  },
  {
    id: 'morse-code',
    category: 'language',
    title: 'Morse code basics',
    hook: 'Dots, dashes and the most famous signal: SOS.',
    minutes: 8,
    story: {
      title: 'What hath God wrought',
      body: 'In 1844, Samuel Morse sent the message “What hath God wrought” by telegraph from Washington to Baltimore. Messages that had taken days on horseback now took seconds.',
    },
    lesson: [
      'Morse code turns letters into short signals (dots) and long signals (dashes). The most common letters got the shortest codes: E is a single dot, T is a single dash.',
      'The distress signal SOS is three dots, three dashes, three dots: · · · – – – · · ·. It was chosen because it’s easy to send and recognise, not because it stands for words.',
    ],
    steps: [
      'E = ·   T = –',
      'A = · –   N = – ·',
      'I = · ·   M = – –',
      'S = · · ·   O = – – –',
      'SOS = · · · – – – · · ·',
    ],
    example: {
      title: 'Spell “MOM”',
      body: 'M = – –, O = – – –, M = – –. Leave a short pause between letters and a longer pause between words.',
    },
    fact: 'Morse code is still used by amateur radio operators, and can be sent with light, sound or taps.',
    activity: {
      type: 'input',
      prompt: 'Which letter is it? Type the letter.',
      questions: [
        { q: '·', answers: ['e'] },
        { q: '–', answers: ['t'] },
        { q: '· · ·', answers: ['s'] },
        { q: '– – –', answers: ['o'] },
        { q: '· –', answers: ['a'] },
      ],
    },
    quiz: [
      { q: 'Why is E a single dot?', options: ['It’s the most common letter in English', 'Alphabetical order', 'Random'], answer: 0, why: 'Common letters got short codes.' },
      { q: 'SOS is…', options: ['· · · – – – · · ·', '– – – · · · – – –', '· – · – · –'], answer: 0, why: 'Three short, three long, three short.' },
      { q: 'Does SOS stand for “Save Our Souls”?', options: ['Yes, officially', 'No, it was chosen for being easy to send'], answer: 1, why: 'The phrase came later.' },
    ],
    challenge: 'Tap out your initials in Morse on a table.',
    deeper: {
      title: 'Two Morse codes',
      body: [
        'The original American Morse code differed from the International Morse code standardised in Europe in the 1800s. International Morse is the one used today.',
        'Experienced operators don’t count dots and dashes; they hear each letter as a rhythm, like a short melody.',
      ],
    },
  },
  {
    id: 'spanish-numbers',
    category: 'language',
    title: 'Count to ten in Spanish',
    hook: 'Uno, dos, tres: the numbers 500 million people use.',
    minutes: 6,
    story: {
      title: 'At the market',
      body: 'Prices, bus numbers, phone numbers, times: numbers are the most useful words in any language when you travel. In Spanish, the first ten unlock most of them.',
    },
    lesson: [
      'Spanish numbers one to ten are: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.',
      'Spanish spelling is very regular, so you can read them aloud as written: every vowel has one main sound.',
    ],
    steps: [
      '1 uno (OO-no), 2 dos (dohs), 3 tres (trehs).',
      '4 cuatro (KWAH-troh), 5 cinco (SEEN-koh).',
      '6 seis (says), 7 siete (see-EH-teh).',
      '8 ocho (OH-choh), 9 nueve (NWEH-veh).',
      '10 diez (dee-ES).',
    ],
    example: {
      title: 'Phone numbers',
      body: 'Read a phone number digit by digit: 5-3-8 is “cinco, tres, ocho”.',
    },
    fact: 'Spanish is one of the most widely spoken languages in the world, with around 500 million native speakers.',
    activity: {
      type: 'match',
      prompt: 'Match the number to the Spanish word.',
      pairs: [
        ['2', 'dos'],
        ['4', 'cuatro'],
        ['6', 'seis'],
        ['7', 'siete'],
        ['9', 'nueve'],
      ],
    },
    quiz: [
      { q: '“Cinco” is…', options: ['4', '5', '6'], answer: 1, why: 'Cinco = 5.' },
      { q: 'How do you say 10?', options: ['Diez', 'Dos', 'Doce'], answer: 0, why: 'Doce is 12.' },
      { q: '“Ocho” is…', options: ['8', '3', '6'], answer: 0, why: 'Ocho = 8.' },
    ],
    challenge: 'Count your steps up the next staircase in Spanish.',
    deeper: {
      title: 'Eleven to twenty',
      body: [
        '11 to 15 have their own words: once, doce, trece, catorce, quince. From 16 they combine: dieciséis (ten-and-six), diecisiete, dieciocho, diecinueve, then veinte (20).',
        'From 31 upward, numbers use “y” (and): treinta y uno is 31, cuarenta y dos is 42.',
      ],
    },
  },
  {
    id: 'schwa',
    category: 'language',
    title: 'The schwa',
    hook: 'The most common vowel sound in English has no letter of its own.',
    minutes: 6,
    story: {
      title: 'Banana',
      body: 'Say “banana” naturally. Only the middle “a” sounds like a clear “ah”; the first and last are a lazy “uh”. That “uh” is the schwa, and it’s everywhere in spoken English.',
    },
    lesson: [
      'The schwa is a short, relaxed “uh” sound, written ə in the International Phonetic Alphabet. It appears in unstressed syllables, spelled with almost any vowel.',
      'English is stress-timed: stressed syllables are strong, and the others shrink, often to a schwa. Learners who pronounce every vowel fully sound clear but less natural.',
    ],
    example: {
      title: 'Schwa everywhere',
      body: 'The a in “about”, the e in “taken”, the i in “pencil”, the o in “lemon” and the u in “supply” can all be schwas.',
    },
    fact: 'Dictionaries usually show the schwa with the symbol ə, an upside-down e.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The schwa appears in unstressed syllables.', answer: true, why: 'Stressed syllables keep full vowels.' },
        { text: 'The schwa is always spelled with the letter u.', answer: false, why: 'Any vowel letter can make it.' },
        { text: 'The first “a” in “about” is a schwa.', answer: true, why: 'uh-BOUT.' },
        { text: 'Its IPA symbol looks like an upside-down e.', answer: true, why: 'ə.' },
      ],
    },
    quiz: [
      { q: 'The schwa sounds like…', options: ['A long “ee”', 'A short relaxed “uh”', 'A clear “ah”'], answer: 1, why: 'Relaxed and short.' },
      { q: 'It appears in…', options: ['Stressed syllables', 'Unstressed syllables', 'Only at word ends'], answer: 1, why: 'Weak syllables shrink to it.' },
      { q: 'Which word has a schwa in its first syllable?', options: ['About', 'Apple', 'Eagle'], answer: 0, why: 'uh-BOUT.' },
    ],
    challenge: 'Say “photograph” and “photography” and notice how the schwas move.',
    deeper: {
      title: 'Stress moves, vowels change',
      body: [
        'In “PHOtograph” the first syllable is stressed; in “phoTOGraphy” the second is. As the stress moves, vowels that were full become schwas and vice versa.',
        'This is why English spelling is a poor guide to pronunciation: the letters stay the same while the sounds shift with stress.',
      ],
    },
  },
  {
    id: 'braille-basics',
    category: 'language',
    title: 'How Braille works',
    hook: 'Six dots, sixty-four patterns, a world of reading.',
    minutes: 7,
    story: {
      title: 'A teenage inventor',
      body: 'Louis Braille lost his sight after an accident as a young child in France. At about 15 he developed a reading system based on raised dots, adapting a military code. He published it in 1829.',
    },
    lesson: [
      'Each Braille character is a cell of up to six raised dots in two columns of three, numbered 1-2-3 down the left and 4-5-6 down the right. That gives 63 possible patterns, plus the empty cell.',
      'The first ten letters, a to j, use only the top four dots. The next ten, k to t, repeat them with dot 3 added.',
    ],
    example: {
      title: 'A, B, C',
      body: 'a is dot 1. b is dots 1 and 2. c is dots 1 and 4. k is a with dot 3 added: dots 1 and 3.',
    },
    fact: 'World Braille Day is marked on January 4, Louis Braille’s birthday.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'A Braille cell has up to six dots.', answer: true, why: 'Two columns of three.' },
        { text: 'Braille is a language.', answer: false, why: 'It’s a writing system used for many languages.' },
        { text: 'The letter a is a single dot.', answer: true, why: 'Dot 1.' },
        { text: 'k is a with dot 3 added.', answer: true, why: 'The second decade adds dot 3.' },
      ],
    },
    quiz: [
      { q: 'How many dots in a full cell?', options: ['4', '6', '8'], answer: 1, why: 'Two columns of three.' },
      { q: 'Braille is…', options: ['A language', 'A writing system', 'A sign language'], answer: 1, why: 'Used for many languages.' },
      { q: 'When did Louis Braille publish it?', options: ['1729', '1829', '1929'], answer: 1, why: 'In 1829.' },
    ],
    challenge: 'Find Braille on a sign, lift button or medicine box today.',
    deeper: {
      title: 'Contractions',
      body: [
        'Contracted Braille uses single cells for common words and letter groups, like “and” or “the”, which saves space and speeds up reading. Most experienced readers use it.',
        'Some systems, like eight-dot Braille, add two dots at the bottom for computer text and musical notation.',
      ],
    },
  },
  {
    id: 'anagrams',
    category: 'language',
    title: 'Anagrams and palindromes',
    hook: '“Listen” is “silent” in disguise.',
    minutes: 6,
    story: {
      title: 'A man, a plan, a canal: Panama',
      body: 'Read that sentence backwards, letter by letter, ignoring spaces and punctuation, and it reads the same. Wordplay like this has entertained people for thousands of years.',
    },
    lesson: [
      'An anagram rearranges all the letters of a word or phrase to make another: listen → silent, earth → heart.',
      'A palindrome reads the same forwards and backwards: level, racecar, noon. Sentence palindromes ignore spaces and punctuation.',
    ],
    example: {
      title: 'Finding anagrams',
      body: 'Write the letters in a circle instead of a line. Breaking the original order makes new words easier to spot.',
    },
    fact: 'The Sator Square, a Latin word square found at Pompeii, reads the same in several directions.',
    activity: {
      type: 'input',
      prompt: 'Find the anagram.',
      questions: [
        { q: 'LISTEN → a word meaning quiet', answers: ['silent'] },
        { q: 'EARTH → an organ in your chest', answers: ['heart'] },
        { q: 'THING → the dark part of the day', answers: ['night'] },
      ],
    },
    quiz: [
      { q: 'Which is a palindrome?', options: ['Level', 'Lever', 'Label'], answer: 0, why: 'Same backwards.' },
      { q: 'Which is an anagram of “below”?', options: ['Elbow', 'Bowel', 'Both'], answer: 2, why: 'Both use the same letters.' },
      { q: 'Sentence palindromes ignore…', options: ['Spaces and punctuation', 'Vowels', 'Nothing'], answer: 0, why: 'Only the letters count.' },
    ],
    challenge: 'Find an anagram of your own first name.',
    deeper: {
      title: 'Why the brain enjoys it',
      body: [
        'Solving anagrams involves both searching memory for words and suppressing the original word, which keeps grabbing attention.',
        'Puzzle-makers use “anagram indicators” in cryptic crosswords, words like “confused” or “broken” that hint the letters must be rearranged.',
      ],
    },
  },
  {
    id: 'hangul',
    category: 'language',
    title: 'Hangul, the Korean alphabet',
    hook: 'An alphabet designed on purpose, and learnable in a morning.',
    minutes: 8,
    story: {
      title: 'A king’s project',
      body: 'In the 1440s, King Sejong of Joseon Korea saw that ordinary people couldn’t read the Chinese characters used for writing. He oversaw the creation of a new alphabet, announced in 1446 in a document called the Hunminjeongeum, “the correct sounds for instructing the people”.',
    },
    lesson: [
      'Hangul has 24 basic letters: 14 consonants and 10 vowels. Letters are grouped into syllable blocks, so 한 (han) is ㅎ (h) + ㅏ (a) + ㄴ (n).',
      'Several consonant shapes are said to reflect the mouth: ㄱ (g/k) suggests the tongue touching the back of the mouth, and ㅁ (m) the shape of closed lips.',
    ],
    example: {
      title: 'Reading 한글',
      body: '한 = ㅎ h + ㅏ a + ㄴ n. 글 = ㄱ g + ㅡ eu + ㄹ l. Together: Hangeul, the name of the alphabet itself.',
    },
    fact: 'South Korea celebrates Hangul Day on October 9.',
    activity: {
      type: 'match',
      prompt: 'Match the letter to its sound.',
      pairs: [
        ['ㄱ', 'g / k'],
        ['ㄴ', 'n'],
        ['ㅁ', 'm'],
        ['ㅏ', 'a'],
        ['ㅎ', 'h'],
      ],
    },
    quiz: [
      { q: 'Who led the creation of Hangul?', options: ['King Sejong', 'Confucius', 'Genghis Khan'], answer: 0, why: 'Announced in 1446.' },
      { q: 'How many basic letters?', options: ['24', '26', '2,000'], answer: 0, why: '14 consonants + 10 vowels.' },
      { q: 'Letters are written…', options: ['In a straight line only', 'In syllable blocks', 'Only vertically'], answer: 1, why: 'Grouped into blocks.' },
    ],
    challenge: 'Write the Korean word for Korea, 한국 (hanguk): ㅎㅏㄴ + ㄱㅜㄱ.',
    deeper: {
      title: 'Designed vowels',
      body: [
        'Hangul’s vowels are built from three symbols: a dot (heaven), a horizontal line (earth) and a vertical line (humans). Combining them makes the vowel letters, a design that’s unusually systematic.',
        'Linguists often single out Hangul as a featural alphabet: some letter shapes relate to features of how the sound is made.',
      ],
    },
  },
];
