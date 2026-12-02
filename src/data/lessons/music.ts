import type { Lesson } from '../types';

export const MUSIC: Lesson[] = [
  {
    id: 'steady-beat',
    category: 'music',
    genre: 'Rhythm',
    title: 'Keep a steady beat',
    hook: 'The one skill every musician practises first.',
    minutes: 5,
    story: {
      title: 'The drummer nobody noticed',
      body: 'Ask a band what makes a great drummer and many will say: you don’t notice them. A rock-steady beat lets everyone else relax. When the beat wobbles, the whole room feels it, even people who know nothing about music.',
    },
    lesson: [
      'The beat is the steady pulse you tap your foot to. Most pop, rock and dance music groups beats in fours: ONE two three four, ONE two three four. That’s called 4/4 time.',
      'Tempo is how fast the beat goes, measured in beats per minute (BPM). A relaxed song might sit around 70 BPM; a dance track often around 120 to 128.',
      'The trick to a steady beat is to listen more than you play. Count out loud, keep your movements small and relaxed, and lock in with the click rather than rushing ahead.',
    ],
    steps: ['Start the click and just listen for four beats.', 'Count out loud: “one, two, three, four”.', 'Clap on every beat. Keep your hands relaxed.', 'Now clap only on 2 and 4 (the backbeat), still counting.'],
    example: {
      title: 'The backbeat',
      body: 'In most pop and rock songs the snare drum hits on beats 2 and 4. Clap along on those beats to almost any song on the radio and you’ll feel how the music “locks in”.',
    },
    fact: 'Studies of audiences show many people naturally clap on 1 and 3 to classical and folk music but on 2 and 4 to jazz, gospel and pop.',
    activity: {
      type: 'beats',
      prompt: 'Clap with the click. Count out loud. Try on-beat first, then only on 2 and 4.',
      bpm: 90,
      counts: ['1', '2', '3', '4'],
    },
    quiz: [
      { q: 'What does BPM measure?', options: ['Loudness', 'Beats per minute: the tempo', 'The key of a song'], answer: 1, why: 'Tempo is speed, counted in beats per minute.' },
      { q: 'In 4/4 time, the backbeat falls on…', options: ['1 and 3', '2 and 4', 'Only 1'], answer: 1, why: 'Snare hits on 2 and 4 drive most pop and rock.' },
      { q: 'The best way to stay steady is to…', options: ['Play louder', 'Listen and count', 'Speed up when unsure'], answer: 1, why: 'Counting and listening keeps you locked to the pulse.' },
    ],
    challenge: 'Clap on 2 and 4 through one whole song today.',
    deeper: {
      title: 'Groove and microtiming',
      body: [
        'Perfect machine timing isn’t always what sounds best. Many styles have “groove”: notes played slightly before or after the exact beat on purpose.',
        'Drummers talk about playing “on top of”, “in the middle of” or “behind” the beat. A laid-back feel sits a few milliseconds late; an urgent feel sits early.',
      ],
    },
  },
  {
    id: 'major-scale',
    category: 'music',
    genre: 'Theory',
    title: 'The major scale pattern',
    hook: 'Whole, whole, half, whole, whole, whole, half.',
    minutes: 6,
    story: {
      title: 'Do-re-mi',
      body: 'The sounds “do, re, mi, fa, so, la, ti, do” go back to an 11th-century monk, Guido of Arezzo, who used a hymn to help singers remember pitches. Almost a thousand years later, children still learn the major scale the same way.',
    },
    lesson: [
      'A scale is a set of notes in order. The major scale has seven different notes and then returns to the first note, an octave higher.',
      'What makes it “major” is the pattern of steps between notes: whole, whole, half, whole, whole, whole, half. A half step is the smallest step on a piano: to the very next key, black or white.',
      'Start on C and play only white keys up to the next C: you get C major, because the white keys happen to follow exactly that pattern.',
    ],
    steps: ['Find C on a piano or a piano app (the white key just left of two black keys).', 'Play the white keys up to the next C.', 'Notice the two places with no black key between: E–F and B–C. Those are the half steps.', 'Sing along: do, re, mi, fa, so, la, ti, do.'],
    example: {
      title: 'Starting somewhere else',
      body: 'Start on G and you need one black key, F sharp, to keep the pattern. That’s why the key of G major has one sharp. The pattern stays the same; the starting note changes.',
    },
    fact: 'Guido of Arezzo also helped develop the musical staff, the set of lines that written music still sits on today.',
    activity: {
      type: 'order',
      prompt: 'Put the C major scale in order, from low C up to high C.',
      items: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'High C'],
    },
    quiz: [
      { q: 'The major scale pattern is…', options: ['W W H W W W H', 'W H W W H W W', 'H H W W H W W'], answer: 0, why: 'Whole, whole, half, whole, whole, whole, half.' },
      { q: 'Where are the half steps in C major?', options: ['C–D and F–G', 'E–F and B–C', 'G–A and A–B'], answer: 1, why: 'There is no black key between E–F and B–C.' },
      { q: 'Who popularised the do-re-mi names?', options: ['Mozart', 'Guido of Arezzo', 'Bach'], answer: 1, why: 'An 11th-century monk and teacher.' },
    ],
    challenge: 'Hum the major scale up and down, then find it on a piano app.',
    deeper: {
      title: 'Major and minor moods',
      body: [
        'Change the pattern and the mood changes. The natural minor scale goes whole, half, whole, whole, half, whole, whole. Many listeners hear it as darker or sadder.',
        'That link between scales and emotion is partly learned: it varies between musical cultures, which use many scales beyond major and minor.',
      ],
    },
  },
  {
    id: 'three-chords',
    category: 'music',
    genre: 'Theory',
    title: 'Three chords and the truth',
    hook: 'Thousands of songs use just I, IV and V.',
    minutes: 6,
    story: {
      title: 'A famous saying',
      body: 'Songwriter Harlan Howard described country music as “three chords and the truth”. He was half joking, but the three chords he meant power blues, rock, folk, punk and countless campfire songs.',
    },
    lesson: [
      'In any major key, number the notes of the scale 1 to 7. Chords built on notes 1, 4 and 5 are written with Roman numerals: I, IV and V.',
      'In C major those are C, F and G. In G major they are G, C and D. The relationship is what matters, so the same song can move to any key.',
      'The I chord feels like home, IV moves away, and V creates tension that wants to resolve back to I. That push and pull is the engine of countless songs.',
    ],
    example: {
      title: 'The 12-bar blues',
      body: 'A classic 12-bar blues goes: four bars of I, two of IV, two of I, one of V, one of IV, two of I. In A, that’s A A A A, D D, A A, E, D, A A.',
    },
    fact: 'The 12-bar blues form became one of the foundations of rock and roll in the 1950s.',
    activity: {
      type: 'match',
      prompt: 'Match each key to its I, IV and V chords.',
      pairs: [
        ['C major', 'C, F, G'],
        ['G major', 'G, C, D'],
        ['D major', 'D, G, A'],
        ['A major', 'A, D, E'],
      ],
    },
    quiz: [
      { q: 'In C major, the IV chord is…', options: ['D', 'F', 'G'], answer: 1, why: 'F is the 4th note of the C major scale.' },
      { q: 'Which chord feels like “home”?', options: ['I', 'IV', 'V'], answer: 0, why: 'The I chord is the key’s resting point.' },
      { q: 'V usually wants to move to…', options: ['IV', 'I', 'Nowhere'], answer: 1, why: 'V creates tension that resolves to I.' },
    ],
    challenge: 'Listen to a song you love and try to hear when it moves away from “home” and back.',
    deeper: {
      title: 'The four-chord song',
      body: [
        'Add the vi chord (A minor in C) and you get I–V–vi–IV: C, G, Am, F. A huge number of pop hits use this exact loop.',
        'Because these chords share notes with the scale, a singer can improvise a melody over them using only that scale and it will almost always fit.',
      ],
    },
  },
  {
    id: 'tempo-words',
    category: 'music',
    genre: 'Listening',
    title: 'Largo to Presto',
    hook: 'The Italian words that tell musicians how fast to play.',
    minutes: 5,
    story: {
      title: 'Music before the metronome',
      body: 'For centuries composers couldn’t write “120 BPM”, because there was no metronome. Instead they wrote words: slow, walking, cheerful, very fast. Many of those words were Italian, and musicians everywhere still use them.',
    },
    lesson: [
      'Tempo markings describe speed and often mood. From slow to fast, common ones are Largo (broad), Adagio (at ease), Andante (walking pace), Moderato (moderate), Allegro (cheerful and fast) and Presto (very fast).',
      'They are ranges, not exact numbers. Modern metronomes print rough guides, such as Andante around 76 to 108 BPM and Allegro around 120 to 156.',
      'You can feel tempo with your body: Andante is like a calm walk, Allegro like a brisk one, Presto like running.',
    ],
    example: {
      title: 'Beethoven’s numbers',
      body: 'Beethoven was one of the first famous composers to add metronome numbers to his music, after Johann Maelzel patented the metronome in 1815. Some of his markings are so fast that musicians still debate them.',
    },
    fact: 'Andante literally means “walking” in Italian, which is a handy way to remember its speed.',
    activity: {
      type: 'estimate',
      prompt: 'Guess the tempo. Slide to your answer in beats per minute.',
      questions: [
        { q: 'Roughly how fast is Largo?', min: 20, max: 220, step: 2, answer: 50, tolerance: 15, unit: 'BPM', why: 'Largo is very slow, roughly 40 to 60 BPM.' },
        { q: 'Roughly how fast is Allegro?', min: 20, max: 220, step: 2, answer: 136, tolerance: 20, unit: 'BPM', why: 'Allegro is usually around 120 to 156 BPM.' },
        { q: 'Roughly how fast is Presto?', min: 20, max: 220, step: 2, answer: 180, tolerance: 25, unit: 'BPM', why: 'Presto is very fast, roughly 168 to 200 BPM.' },
      ],
    },
    quiz: [
      { q: 'Which is slowest?', options: ['Allegro', 'Largo', 'Andante'], answer: 1, why: 'Largo means broad and slow.' },
      { q: 'Andante means…', options: ['Running', 'Walking', 'Sleeping'], answer: 1, why: 'A walking pace.' },
      { q: 'Who patented the metronome in 1815?', options: ['Johann Maelzel', 'Mozart', 'Vivaldi'], answer: 0, why: 'Maelzel’s metronome spread quickly; Beethoven used it.' },
    ],
    challenge: 'Pick a song and decide: is it Adagio, Andante or Allegro? Then check its BPM online.',
    deeper: {
      title: 'Changing speed on purpose',
      body: [
        'Words like accelerando (getting faster) and ritardando (slowing down) tell musicians to change tempo gradually.',
        'Rubato, “stolen time”, means stretching and squeezing the beat for expression, common in Romantic piano music like Chopin’s.',
      ],
    },
  },
  {
    id: 'active-listening',
    category: 'music',
    genre: 'Listening',
    title: 'Hear every layer',
    hook: 'Listen to one song four times and hear four different songs.',
    minutes: 7,
    story: {
      title: 'The producer’s ear',
      body: 'Record producers can listen to a dense song and pick out a single tambourine. It’s not magic hearing. It’s practice: listening for one thing at a time.',
    },
    lesson: [
      'Most songs are built in layers: rhythm (drums and percussion), bass, harmony (chords from guitar, keys or strings) and melody (usually the voice).',
      'Active listening means choosing one layer and following it all the way through. Your brain can’t hold everything at once, but it can switch its spotlight.',
      'Listen for changes too: where does a new instrument enter? Where does everything drop out? Those moments mark the song’s sections: verse, chorus, bridge.',
    ],
    steps: ['Listen 1: follow only the drums.', 'Listen 2: follow only the bass line. Hum it.', 'Listen 3: follow the chords underneath.', 'Listen 4: notice where the sections change.'],
    example: {
      title: 'Finding the bass',
      body: 'The bass is often the hardest layer to hear on phone speakers. Try headphones, and listen for the low notes that move when the chords change. Humming them helps.',
    },
    fact: 'Musicians call a song’s map of sections its “form”. Verse–chorus form is the most common in modern pop.',
    activity: {
      type: 'reflect',
      prompt: 'Pick any song and listen four times, one layer each. What did you hear that you’d never noticed?',
      placeholder: 'On listen 2 I noticed the bass…',
      minWords: 15,
    },
    quiz: [
      { q: 'Which layer usually carries the tune you sing?', options: ['Bass', 'Melody', 'Percussion'], answer: 1, why: 'The melody, usually the voice.' },
      { q: 'Active listening means…', options: ['Playing music loudly', 'Following one layer at a time', 'Skipping to the chorus'], answer: 1, why: 'Shift your attention layer by layer.' },
      { q: 'A good tool for hearing bass lines is…', options: ['Headphones', 'A phone speaker', 'Silence'], answer: 0, why: 'Small speakers lose low frequencies.' },
    ],
    challenge: 'Find one instrument in a favourite song you never noticed before.',
    deeper: {
      title: 'The cocktail party effect',
      body: [
        'Your brain’s ability to focus on one voice in a noisy room is called the cocktail party effect. Active listening uses the same skill.',
        'Musicians train it deliberately, and research suggests musical training can improve how well people pick out speech in noise.',
      ],
    },
  },
  {
    id: 'guitar-strings',
    category: 'music',
    genre: 'Instruments',
    title: 'Name the guitar strings',
    hook: 'Eddie Ate Dynamite, Good Bye Eddie.',
    minutes: 5,
    story: {
      title: 'The first lesson',
      body: 'Ask guitar teachers what they teach first and most say the same thing: the names of the strings. Without them, chord charts and tuning apps don’t make sense.',
    },
    lesson: [
      'A standard six-string guitar is tuned E A D G B E, from the thickest string (lowest note) to the thinnest (highest note).',
      'Both outer strings are E, two octaves apart. A popular memory trick is “Eddie Ate Dynamite, Good Bye Eddie”.',
      'Guitarists often number strings the other way: string 1 is the thin high E, string 6 is the thick low E. Chord diagrams use this numbering.',
    ],
    example: {
      title: 'Using a tuner',
      body: 'Clip-on or phone tuners show the note you’re playing. Pluck the thickest string: if it says E, you’re in tune; if it says D sharp, tighten slightly; if it says F, loosen slightly.',
    },
    fact: 'Standard tuning has a 4th between each pair of neighbouring strings except G to B, which is a 3rd. That quirk makes many chord shapes easier to play.',
    activity: {
      type: 'input',
      prompt: 'Type the note name for each string.',
      questions: [
        { q: 'The thickest string (6th) is…', answers: ['e', 'low e'], hint: 'Eddie' },
        { q: 'The 5th string is…', answers: ['a'], hint: 'Ate' },
        { q: 'The 3rd string is…', answers: ['g'], hint: 'Good' },
        { q: 'The 2nd string is…', answers: ['b'], hint: 'Bye' },
      ],
    },
    quiz: [
      { q: 'Standard tuning from thick to thin is…', options: ['E A D G B E', 'A D G C E A', 'E B G D A E'], answer: 0, why: 'Eddie Ate Dynamite, Good Bye Eddie.' },
      { q: 'String 1 is…', options: ['The thick low E', 'The thin high E', 'The A string'], answer: 1, why: 'Numbering starts from the thinnest string.' },
      { q: 'If a tuner shows F when you want E, you should…', options: ['Tighten', 'Loosen', 'Change strings'], answer: 1, why: 'F is higher than E, so loosen to lower the pitch.' },
    ],
    challenge: 'Say the string names out loud from memory, then from thin to thick.',
    deeper: {
      title: 'Alternate tunings',
      body: [
        'Many players retune: Drop D lowers the 6th string to D for heavy riffs; Open G tunes the strings to a G chord, loved by slide and blues players.',
        'Keith Richards wrote many famous riffs in open G with the low string removed.',
      ],
    },
  },
];
