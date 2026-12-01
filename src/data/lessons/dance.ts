import type { Lesson } from '../types';

export const DANCE: Lesson[] = [
  {
    id: 'salsa-basic',
    category: 'dance',
    title: 'The salsa basic step',
    hook: 'Six steps, eight counts, endless dance floors.',
    minutes: 10,
    story: {
      title: 'New York, 1970s',
      body: 'Salsa grew from Cuban son and other Afro-Caribbean rhythms, then took its modern shape in 1960s and 70s New York, where Puerto Rican, Cuban and other Latin musicians played packed clubs. Dancers needed a shared basic so anyone could dance with anyone. The forward-and-back basic is that shared language.',
    },
    lesson: [
      'Salsa music is counted in eights. In the style called “On1”, you step on 1-2-3, pause on 4, step on 5-6-7 and pause on 8.',
      'The pauses are as important as the steps. They give the dance its bounce and keep you on the music.',
      'Keep steps small and your weight over the balls of your feet. Big steps make you late for the next beat.',
    ],
    steps: [
      'Count 1: step forward with your left foot.',
      'Count 2: shift your weight back onto your right foot (it stays in place).',
      'Count 3: bring your left foot back next to your right. Pause on 4.',
      'Count 5: step back with your right foot. Count 6: shift weight onto your left.',
      'Count 7: bring your right foot back to center. Pause on 8, then repeat.',
    ],
    example: {
      title: 'Saying it out loud',
      body: 'Say “forward, back, together, pause, back, forward, together, pause” while you step. Once your feet know it, switch to counting numbers.',
    },
    fact: 'Salsa grew out of Cuban son and other Afro-Caribbean styles, and took its modern shape in 1960s to 70s New York.',
    activity: {
      type: 'beats',
      prompt: 'Step along with the counter. Start slow, then speed up.',
      bpm: 90,
      counts: ['L fwd', 'R', 'L tog', 'pause', 'R back', 'L', 'R tog', 'pause'],
    },
    quiz: [
      { q: 'On which counts do you pause in On1?', options: ['1 and 5', '4 and 8', '2 and 6'], answer: 1, why: 'Step 1-2-3, pause 4, step 5-6-7, pause 8.' },
      { q: 'How big should your steps be?', options: ['Small', 'As big as possible', 'It doesn’t matter'], answer: 0, why: 'Small steps keep you on time.' },
      { q: 'Where did modern salsa take shape?', options: ['Paris', 'New York', 'Buenos Aires'], answer: 1, why: '1960s and 70s New York.' },
    ],
    challenge: 'Do the basic for one full salsa song without stopping.',
  },
  {
    id: 'moonwalk',
    category: 'dance',
    title: 'The moonwalk',
    hook: 'Walk forward. Move backward. Blow minds.',
    minutes: 12,
    story: {
      title: 'Motown 25',
      body: 'On a 1983 TV special celebrating Motown’s 25th anniversary, Michael Jackson performed “Billie Jean” and glided backward across the stage while seeming to walk forward. Millions of viewers tried it on their kitchen floors the next day. The step had existed for decades, but this was the moment it became legendary.',
    },
    lesson: [
      'The moonwalk, also called the backslide, is an illusion. Your feet look like they’re stepping forward, but you travel backward.',
      'The secret is one flat foot sliding back while the other foot is up on its toes. Then they swap.',
      'Smooth floor and socks help a lot. Keep your upper body still and relaxed; any bouncing ruins the illusion.',
    ],
    steps: [
      'Stand with one foot flat and the other up on its toes.',
      'Slide the flat foot straight back past the raised foot, keeping it on the floor.',
      'As it passes, pop its heel up and drop the other heel flat.',
      'Now slide the newly flat foot back.',
      'Keep alternating with a still, relaxed upper body.',
    ],
    example: {
      title: 'Practice against a counter',
      body: 'Hold the kitchen counter with both hands for balance and just practice the heel swap. When it feels natural, let go and add the slide.',
    },
    fact: 'Similar backsliding steps were performed by tap dancers and mime artists decades before the 1980s.',
    activity: {
      type: 'beats',
      prompt: 'Slow it right down. Each count is one move.',
      bpm: 60,
      counts: ['Slide L', 'Pop L', 'Slide R', 'Pop R', 'Slide L', 'Pop L', 'Slide R', 'Pop R'],
    },
    quiz: [
      { q: 'What makes the illusion work?', options: ['Jumping backward', 'A flat foot sliding back while the other is on its toes', 'Spinning'], answer: 1, why: 'The flat foot slides; the raised foot looks like a step.' },
      { q: 'What should your upper body do?', options: ['Bounce to the beat', 'Stay still and relaxed', 'Lean far back'], answer: 1, why: 'A quiet upper body sells the illusion.' },
      { q: 'Who invented the step?', options: ['Michael Jackson in 1983', 'It existed long before; he made it famous', 'A 1990s video game'], answer: 1, why: 'Tap dancers and mimes did similar slides decades earlier.' },
    ],
    challenge: 'Get 8 smooth slides in a row, then try it to music.',
  },
  {
    id: 'grapevine',
    category: 'dance',
    title: 'The grapevine step',
    hook: 'The line-dance classic you’ll use at every wedding.',
    minutes: 6,
    story: {
      title: 'The wedding floor',
      body: 'The DJ calls a line dance. Half the room freezes. The other half moves sideways in perfect sync, crossing their feet as if they’d rehearsed. They didn’t. They just know the grapevine, a four-count step that shows up in folk dances, aerobics classes and line dances everywhere.',
    },
    lesson: [
      'The grapevine travels sideways over four counts by crossing one foot behind the other.',
      'It’s symmetrical: four counts to the right, four to the left. Most line dances use that as a building block.',
      'The final count is usually a touch or tap, not a weight change. That leaves the free foot ready to lead the other way.',
    ],
    steps: [
      'Count 1: step to the right with your right foot.',
      'Count 2: cross your left foot behind your right.',
      'Count 3: step to the right again with your right foot.',
      'Count 4: bring your left foot next to your right and tap (or clap).',
      'Reverse it to the left, starting with your left foot.',
    ],
    example: {
      title: 'Add flair',
      body: 'On count 4, add a clap, a hip pop or a quarter turn. Same footwork, instantly more fun.',
    },
    fact: 'Dance styles from Greek folk dance to modern line dancing use variations of this crossing step.',
    activity: {
      type: 'beats',
      prompt: 'Right, then left. Follow the counts.',
      bpm: 96,
      counts: ['R side', 'L behind', 'R side', 'L tap', 'L side', 'R behind', 'L side', 'R tap'],
    },
    quiz: [
      { q: 'Which way does the crossing foot go?', options: ['In front', 'Behind', 'Up'], answer: 1, why: 'The classic grapevine crosses behind.' },
      { q: 'What usually happens on count 4?', options: ['A big jump', 'A tap without weight', 'A spin'], answer: 1, why: 'The tap leaves the foot free to lead back.' },
      { q: 'How many counts per direction?', options: ['2', '4', '8'], answer: 1, why: 'Four counts right, four counts left.' },
    ],
    challenge: 'Do 4 grapevines right and 4 left to a song with a strong beat.',
  },
  {
    id: 'charleston',
    category: 'dance',
    title: 'The Charleston basic',
    hook: 'The 1920s step that still lights up swing dance floors.',
    minutes: 8,
    story: {
      title: 'Roaring Twenties',
      body: 'In 1923, a Broadway musical called “Runnin’ Wild” featured a song by James P. Johnson called “The Charleston”. The dance that went with it, rooted in African American dance traditions, swept across America and Europe. Flappers kicked it in clubs, and it’s still a staple of swing dancing today.',
    },
    lesson: [
      'The Charleston basic is a four-count pattern: step forward, kick forward, step back, touch back. It rocks you forward and back on the spot.',
      'The style comes from twisting on the balls of your feet and swinging your arms in opposition to your legs.',
      'Keep your knees soft and bouncy. A stiff Charleston looks like marching.',
    ],
    steps: [
      'Count 1: step forward with your left foot.',
      'Count 2: kick your right foot forward.',
      'Count 3: step back with your right foot.',
      'Count 4: touch your left toe behind you.',
      'Repeat, swinging your arms opposite to your legs.',
    ],
    example: {
      title: 'Find the swing',
      body: 'Put on any 1920s or swing track. Bounce gently in place on every beat first. Once the bounce feels natural, layer the four-count step on top.',
    },
    fact: 'The song “The Charleston” by James P. Johnson debuted in the 1923 Broadway show “Runnin’ Wild”.',
    activity: {
      type: 'beats',
      prompt: 'Rock forward and back with the counts.',
      bpm: 100,
      counts: ['L step fwd', 'R kick', 'R step back', 'L touch back', 'L step fwd', 'R kick', 'R step back', 'L touch back'],
    },
    quiz: [
      { q: 'How many counts is the Charleston basic?', options: ['3', '4', '6'], answer: 1, why: 'Step, kick, step, touch.' },
      { q: 'Which decade made it famous?', options: ['1920s', '1950s', '1980s'], answer: 0, why: 'It swept the world in the 1920s.' },
      { q: 'How should your knees be?', options: ['Locked straight', 'Soft and bouncy', 'Deeply bent'], answer: 1, why: 'Bounce gives the dance its swing.' },
    ],
    challenge: 'Dance the Charleston basic through one full swing song.',
  },
];
