import type { Lesson } from '../types';

export const HISTORY_2: Lesson[] = [
  {
    id: 'great-pyramid',
    category: 'history',
    title: 'The Great Pyramid of Giza',
    hook: 'The tallest human-made structure on Earth for nearly 4,000 years.',
    minutes: 7,
    story: {
      title: 'A record that lasted millennia',
      body: 'Around 2560 BC, workers on the Giza plateau finished a tomb for the pharaoh Khufu. Its original height was about 146 metres. No human-made structure stood taller until Lincoln Cathedral’s spire in England, around AD 1311.',
    },
    lesson: [
      'The Great Pyramid is the oldest of the Seven Wonders of the Ancient World and the only one still largely standing. It was built from roughly 2.3 million stone blocks.',
      'It was not built by enslaved masses, as older stories claimed. Archaeologists have found the workers’ village nearby, with bakeries and tombs, suggesting organised, paid labour crews.',
    ],
    example: {
      title: 'Lost its tip',
      body: 'Today it stands about 138 metres tall. It lost its top stones and almost all its smooth white limestone casing over the centuries, much of it reused in later buildings.',
    },
    fact: 'The pyramid’s sides are aligned with the four cardinal directions with remarkable precision.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The Great Pyramid was built for the pharaoh Khufu.', answer: true, why: 'It’s also called the Pyramid of Khufu (Cheops).' },
        { text: 'It is shorter today than when it was built.', answer: true, why: 'It lost its top stones and outer casing.' },
        { text: 'Archaeologists found evidence of a workers’ village nearby.', answer: true, why: 'With bakeries and workers’ tombs.' },
        { text: 'It is the newest of the Seven Wonders of the Ancient World.', answer: false, why: 'It’s the oldest, and the only one still largely standing.' },
      ],
    },
    quiz: [
      { q: 'Roughly when was it finished?', options: ['2560 BC', '560 BC', 'AD 560'], answer: 0, why: 'Around 2560 BC.' },
      { q: 'How many Ancient Wonders still largely stand?', options: ['One', 'Three', 'All seven'], answer: 0, why: 'Only the Great Pyramid.' },
      { q: 'Why is it shorter now?', options: ['It sank', 'It lost its top and casing stones', 'It was rebuilt smaller'], answer: 1, why: 'Stones were removed and reused.' },
    ],
    challenge: 'Find a building near you that’s about 140 m tall and imagine it made of stone blocks.',
    deeper: {
      title: 'How did they lift the blocks?',
      body: [
        'Nobody knows for certain. Leading ideas involve ramps of mudbrick and rubble, straight or wrapping around the pyramid, combined with sledges and levers.',
        'A papyrus found in 2013 at Wadi al-Jarf, the diary of an official named Merer, records crews shipping limestone along the Nile for the pyramid, the oldest inscribed papyrus known.',
      ],
    },
  },
  {
    id: 'magna-carta',
    category: 'history',
    title: 'Magna Carta',
    hook: '1215: the year a king had to accept he was under the law.',
    minutes: 7,
    story: {
      title: 'A meadow by the Thames',
      body: 'In June 1215, at Runnymede near Windsor, King John of England met rebel barons who had captured London. To make peace he agreed to a charter of liberties: Magna Carta, the “Great Charter”.',
    },
    lesson: [
      'Magna Carta limited the king’s power. Its most famous promise is that no free man would be imprisoned or punished “except by the lawful judgement of his peers or by the law of the land”.',
      'As a peace treaty it failed: the Pope annulled it within weeks and war followed. But it was reissued several times, and later generations treated it as a symbol of the rule of law.',
    ],
    example: {
      title: 'Still on the books',
      body: 'Most of its clauses have been repealed, but a few still stand in English law, including the promise of lawful judgement and the line “To no one will we sell, to no one deny or delay right or justice.”',
    },
    fact: 'Four original copies of the 1215 Magna Carta survive.',
    activity: {
      type: 'order',
      prompt: 'Put the events in order.',
      items: ['Rebel barons capture London', 'King John agrees to Magna Carta at Runnymede', 'The Pope annuls the charter', 'The charter is reissued in later years'],
    },
    quiz: [
      { q: 'Which king agreed to Magna Carta?', options: ['Richard the Lionheart', 'King John', 'Henry VIII'], answer: 1, why: 'King John, in 1215.' },
      { q: 'Where?', options: ['Runnymede', 'Westminster', 'Canterbury'], answer: 0, why: 'A meadow by the Thames near Windsor.' },
      { q: 'Did it end the war right away?', options: ['Yes', 'No, it was annulled within weeks'], answer: 1, why: 'The Pope annulled it and war followed.' },
    ],
    challenge: 'Find one law or right in your country that echoes “no one is above the law”.',
    deeper: {
      title: 'From barons to everyone',
      body: [
        'In 1215 the protections were mostly for “free men”, a minority. Its meaning widened over centuries as lawyers and politicians reread it.',
        'Its ideas influenced later documents such as the English Bill of Rights (1689) and the US Bill of Rights, and the 1948 Universal Declaration of Human Rights was called a Magna Carta for all humanity by Eleanor Roosevelt.',
      ],
    },
  },
  {
    id: 'black-death',
    category: 'history',
    title: 'The Black Death',
    hook: 'The pandemic that killed perhaps a third or more of Europe.',
    minutes: 8,
    story: {
      title: 'Ships from the Black Sea',
      body: 'In 1347, ships reached Mediterranean ports carrying a disease no one understood. Within four years it had swept across Europe, the Middle East and North Africa. Entire villages emptied.',
    },
    lesson: [
      'The Black Death was a pandemic of plague caused by the bacterium Yersinia pestis, which DNA from victims’ skeletons has confirmed. It was spread by fleas, rodents and, in its pneumonic form, by coughing.',
      'Estimates vary, but historians commonly say it killed between 30 and 60 percent of Europe’s population from 1347 to 1351.',
    ],
    example: {
      title: 'Quarantine',
      body: 'The word comes from the Venetian “quaranta giorni”, forty days. Ships arriving at Ragusa (Dubrovnik) and Venice had to wait in isolation before landing, a public-health idea born during plague outbreaks.',
    },
    fact: 'With so many workers dead, surviving labourers in many regions could demand higher wages, shaking up medieval society.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'The Black Death was caused by a bacterium.', answer: true, why: 'Yersinia pestis.' },
        { text: 'It reached Europe in the 1340s.', answer: true, why: 'From 1347.' },
        { text: 'Medieval doctors knew bacteria caused it.', answer: false, why: 'Germ theory came centuries later.' },
        { text: '“Quarantine” comes from the Italian for forty days.', answer: true, why: 'Quaranta giorni.' },
      ],
    },
    quiz: [
      { q: 'What caused the Black Death?', options: ['A virus', 'Yersinia pestis bacteria', 'Bad air'], answer: 1, why: 'Confirmed by ancient DNA.' },
      { q: 'Roughly what share of Europe died?', options: ['About 1 in 100', 'About a third or more', 'Almost everyone'], answer: 1, why: 'Commonly estimated at 30 to 60 percent.' },
      { q: 'One long-term effect was…', options: ['Lower wages for workers', 'Higher wages for surviving workers', 'No change'], answer: 1, why: 'Labour became scarce.' },
    ],
    challenge: 'Look up whether your town or region has a plague memorial or record.',
    deeper: {
      title: 'Three forms of one disease',
      body: [
        'Bubonic plague, from flea bites, causes swollen lymph nodes called buboes. Septicemic plague infects the blood. Pneumonic plague infects the lungs and can spread person to person through droplets.',
        'Plague still exists today in some animal populations and occasionally infects people, but it can be treated with antibiotics if caught early.',
      ],
    },
  },
  {
    id: 'moon-landing',
    category: 'history',
    title: 'The first Moon landing',
    hook: 'July 20, 1969: two people walked on another world.',
    minutes: 7,
    story: {
      title: 'Twenty-five seconds of fuel',
      body: 'As the lunar module Eagle descended, Neil Armstrong saw the computer guiding it toward a boulder field. He took manual control and flew on looking for a flat spot. When they touched down, mission control estimated about 25 seconds of descent fuel were left before an abort call.',
    },
    lesson: [
      'Apollo 11 launched on July 16, 1969. Neil Armstrong and Buzz Aldrin landed in the Sea of Tranquility on July 20, while Michael Collins orbited above in the command module Columbia.',
      'Armstrong stepped out first with the words “That’s one small step for man, one giant leap for mankind.” The crew returned safely, splashing down in the Pacific on July 24.',
    ],
    example: {
      title: 'Hundreds of millions watching',
      body: 'The moonwalk was broadcast live on television. An estimated 600 million people, a large share of the world’s population at the time, watched.',
    },
    fact: 'Twelve people walked on the Moon between 1969 and 1972, all during the Apollo program.',
    activity: {
      type: 'order',
      prompt: 'Put Apollo 11 in order.',
      items: ['Launch from Florida (July 16)', 'Eagle lands in the Sea of Tranquility (July 20)', 'Armstrong’s first step', 'Splashdown in the Pacific (July 24)'],
    },
    quiz: [
      { q: 'Who stayed in lunar orbit?', options: ['Buzz Aldrin', 'Michael Collins', 'Neil Armstrong'], answer: 1, why: 'Collins flew Columbia.' },
      { q: 'Where did Eagle land?', options: ['Sea of Tranquility', 'Ocean of Storms', 'The far side'], answer: 0, why: 'Mare Tranquillitatis.' },
      { q: 'How many people have walked on the Moon?', options: ['2', '12', '24'], answer: 1, why: 'Twelve, all in the Apollo program.' },
    ],
    challenge: 'Look up the Moon’s phase tonight and find the Sea of Tranquility (the dark patch on the right side as seen from the Northern Hemisphere).',
    deeper: {
      title: 'The 1202 alarm',
      body: [
        'During the descent the guidance computer flashed “1202” and “1201” alarms: it was overloaded with data. Engineers on the ground judged it safe to continue, because the computer was designed to drop low-priority tasks and keep flying.',
        'That software, written by a team led by Margaret Hamilton at MIT, is an early landmark of reliable software engineering.',
      ],
    },
  },
  {
    id: 'berlin-wall',
    category: 'history',
    title: 'The fall of the Berlin Wall',
    hook: 'A city split overnight, reunited overnight 28 years later.',
    minutes: 7,
    story: {
      title: 'A press conference mistake',
      body: 'On November 9, 1989, East German spokesman Günter Schabowski announced new travel rules at a press conference. Asked when they applied, he hesitated and said: immediately, as far as he knew. Crowds gathered at the border that night, and the guards eventually opened the gates.',
    },
    lesson: [
      'East Germany built the Berlin Wall in August 1961 to stop its citizens fleeing to West Berlin. For 28 years it divided families and became a symbol of the Cold War.',
      'Its fall in 1989 was followed by the reunification of Germany on October 3, 1990, and the end of the Cold War soon after.',
    ],
    example: {
      title: 'The death strip',
      body: 'The “wall” was really a system: two walls with a guarded strip between them, watchtowers and alarms. Most famous images show the western wall, covered in graffiti.',
    },
    fact: 'Pieces of the Berlin Wall now stand in many cities around the world as memorials.',
    activity: {
      type: 'order',
      prompt: 'Put the events in order.',
      items: ['The Wall goes up (1961)', 'Schabowski’s press conference (Nov 9, 1989)', 'Crowds cross at the border that night', 'Germany reunifies (Oct 3, 1990)'],
    },
    quiz: [
      { q: 'When was the Wall built?', options: ['1945', '1961', '1989'], answer: 1, why: 'August 1961.' },
      { q: 'When did Germany reunify?', options: ['Nov 9, 1989', 'Oct 3, 1990', '1991'], answer: 1, why: 'October 3, 1990.' },
      { q: 'Why was it built?', options: ['To stop people leaving East Germany', 'To keep out floods', 'As a city boundary only'], answer: 0, why: 'To stop people fleeing west.' },
    ],
    challenge: 'Find out if there’s a piece of the Berlin Wall in a city near you.',
    deeper: {
      title: 'Why 1989?',
      body: [
        'Pressure had been building across Eastern Europe: Poland’s Solidarity movement, Hungary opening its border with Austria in 1989, and mass protests in Leipzig and East Berlin.',
        'Soviet leader Mikhail Gorbachev had signalled that the USSR would not send tanks to prop up its allies, which made peaceful change possible.',
      ],
    },
  },
  {
    id: 'ancient-olympics',
    category: 'history',
    title: 'The ancient Olympic Games',
    hook: 'From a single footrace in 776 BC to the modern Games.',
    minutes: 6,
    story: {
      title: 'One race, one winner',
      body: 'Ancient Greek tradition dated the first Olympic Games to 776 BC, at Olympia, in honour of Zeus. The only event that year was the stadion, a sprint of about 190 metres. Its winner, a cook named Koroibos, is the first Olympic champion on record.',
    },
    lesson: [
      'The Games were held every four years at Olympia. Over time they added wrestling, boxing, chariot races and the pentathlon. A sacred truce let athletes travel safely to compete.',
      'Winners received an olive wreath, not a medal. The ancient Games ended in late antiquity; the modern Olympics were revived in Athens in 1896 by Pierre de Coubertin.',
    ],
    example: {
      title: 'Why “stadium”',
      body: 'The Greek “stadion” was both the race and a unit of length, and the track it was run on. That’s where the word stadium comes from.',
    },
    fact: 'The four-year gap between Games, the Olympiad, was used by ancient Greeks as a way of counting time.',
    activity: {
      type: 'match',
      prompt: 'Match each item to its meaning.',
      pairs: [
        ['776 BC', 'Traditional date of the first Games'],
        ['Stadion', 'A sprint of about 190 m'],
        ['Olive wreath', 'The winner’s prize'],
        ['1896', 'First modern Games, Athens'],
      ],
    },
    quiz: [
      { q: 'Where were the ancient Games held?', options: ['Athens', 'Olympia', 'Sparta'], answer: 1, why: 'At the sanctuary of Zeus at Olympia.' },
      { q: 'What did winners receive?', options: ['A gold medal', 'An olive wreath', 'Nothing'], answer: 1, why: 'A wreath of wild olive.' },
      { q: 'Who revived the Games in 1896?', options: ['Pierre de Coubertin', 'Homer', 'Napoleon'], answer: 0, why: 'At Athens in 1896.' },
    ],
    challenge: 'Time yourself over 190 m (about 2 laps of a 100 m distance) at an easy jog.',
    deeper: {
      title: 'Who could compete?',
      body: [
        'Competitors were free Greek men. Married women were barred from watching the men’s Games, but women could compete as chariot owners: Kyniska of Sparta won the chariot race, as owner, in 396 and 392 BC.',
        'Separate games for young women, the Heraia, were also held at Olympia in honour of the goddess Hera.',
      ],
    },
  },
  {
    id: 'penicillin',
    category: 'history',
    title: 'The discovery of penicillin',
    hook: 'A forgotten dish, a stray mould, and medicine changed forever.',
    minutes: 7,
    story: {
      title: 'Back from holiday',
      body: 'In September 1928, Alexander Fleming returned to his London lab and sorted through old dishes of bacteria. On one, a mould had grown, and around it the bacteria had died. “That’s funny,” he is said to have remarked.',
    },
    lesson: [
      'The mould, Penicillium, produced a substance that killed many bacteria. Fleming named it penicillin, but he couldn’t purify it in useful amounts.',
      'In 1939 to 1941, Howard Florey, Ernst Chain and their team in Oxford purified it and showed it cured infections. Mass production during the Second World War saved huge numbers of lives.',
    ],
    example: {
      title: 'The first patient',
      body: 'In 1941, Oxford police officer Albert Alexander, with a severe infection, improved dramatically on penicillin. But supplies ran out before he was cured, and he died, which showed how badly production needed to scale.',
    },
    fact: 'Fleming, Florey and Chain shared the 1945 Nobel Prize in Physiology or Medicine.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Fleming noticed bacteria dying around a mould in 1928.', answer: true, why: 'On a forgotten culture dish.' },
        { text: 'Fleming mass-produced penicillin on his own.', answer: false, why: 'Florey and Chain’s team made it practical.' },
        { text: 'Penicillin was mass-produced during the Second World War.', answer: true, why: 'Especially in the United States.' },
        { text: 'Antibiotics work against viruses like the flu.', answer: false, why: 'Antibiotics act on bacteria, not viruses.' },
      ],
    },
    quiz: [
      { q: 'What produces penicillin?', options: ['A bacterium', 'A mould', 'A plant'], answer: 1, why: 'Penicillium mould.' },
      { q: 'Who turned it into a usable medicine?', options: ['Florey and Chain’s team', 'Louis Pasteur', 'Marie Curie'], answer: 0, why: 'In Oxford, 1939 to 1941.' },
      { q: 'Antibiotics treat infections caused by…', options: ['Viruses', 'Bacteria', 'Both equally'], answer: 1, why: 'They target bacteria.' },
    ],
    challenge: 'Look up what “antibiotic resistance” means and one way to help prevent it.',
    deeper: {
      title: 'Resistance',
      body: [
        'In his 1945 Nobel lecture, Fleming warned that underdosing could let bacteria become resistant. He was right: resistant strains appeared quickly and remain a major health problem.',
        'Bacteria resist through mutations and by sharing resistance genes. Taking antibiotics only when needed, as prescribed, slows this down.',
      ],
    },
  },
  {
    id: 'history-of-zero',
    category: 'history',
    title: 'The invention of zero',
    hook: 'Nothing turned out to be one of humanity’s biggest ideas.',
    minutes: 7,
    story: {
      title: 'A dot in a manuscript',
      body: 'In the Bakhshali manuscript, an ancient Indian mathematics text, a small dot marks an empty place in a number. That dot is an early ancestor of the 0 we write today.',
    },
    lesson: [
      'Many cultures used a placeholder for “nothing in this position”: the Babylonians and the Maya both did. Indian mathematicians went further and treated zero as a number in its own right.',
      'In AD 628, the mathematician Brahmagupta wrote rules for calculating with zero, such as “a number minus itself is zero”. The Indian numeral system, with zero, travelled through the Islamic world and reached Europe; Fibonacci’s book of 1202 helped spread it.',
    ],
    example: {
      title: 'Why place value needs zero',
      body: 'Without zero, 205 and 25 look the same if you just write the digits 2 and 5. Zero holds the empty tens place so every digit sits in the right column.',
    },
    fact: 'The word “zero” comes, via Italian, from the Arabic “ṣifr”, meaning empty, which also gave us the word “cipher”.',
    activity: {
      type: 'input',
      prompt: 'Place value practice. Type the number.',
      questions: [
        { q: 'Two hundreds, no tens, five ones', answers: ['205'] },
        { q: 'Three thousands, no hundreds, four tens, no ones', answers: ['3040'] },
        { q: 'Brahmagupta’s rules for zero are from AD ___', answers: ['628'] },
      ],
    },
    quiz: [
      { q: 'Who wrote early rules for calculating with zero?', options: ['Brahmagupta', 'Euclid', 'Archimedes'], answer: 0, why: 'In AD 628.' },
      { q: 'Why does place value need zero?', options: ['To hold empty positions', 'To make numbers bigger', 'It doesn’t'], answer: 0, why: 'It keeps digits in the right columns.' },
      { q: '“Zero” comes from an Arabic word meaning…', options: ['Circle', 'Empty', 'Ten'], answer: 1, why: 'Ṣifr, empty.' },
    ],
    challenge: 'Try writing today’s date in Roman numerals. Notice there’s no zero.',
    deeper: {
      title: 'Dividing by zero',
      body: [
        'Brahmagupta also tried to define division by zero, with results that don’t hold up. Modern maths leaves it undefined: no number times zero gives, say, 5.',
        'Roman numerals had no zero and no place value, which made long multiplication painful. That practical advantage is a big reason the Indian-Arabic system won.',
      ],
    },
  },
];
