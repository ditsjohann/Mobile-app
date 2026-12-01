import type { Lesson } from '../types';

export const MIND: Lesson[] = [
  {
    id: 'box-breathing',
    category: 'mind',
    title: 'Box breathing',
    hook: 'A four-sided breath that settles you in about a minute.',
    minutes: 5,
    story: {
      title: 'Before the big moment',
      body: 'A surgeon before a long operation, a speaker in the wings, a student outside an exam room: people in high-pressure jobs often use a breathing pattern to steady themselves. Box breathing is one of the simplest. It’s taught to athletes, first responders and anyone with a racing heart.',
    },
    lesson: [
      'Box breathing has four equal sides: inhale, hold, exhale, hold. Each side lasts the same count, usually four.',
      'Slowing your breathing and lengthening the exhale signals safety to your nervous system. Many people feel calmer within a few rounds.',
      'Counting also gives an anxious mind a simple job, which interrupts spiraling thoughts.',
    ],
    steps: [
      'Sit upright and breathe out completely.',
      'Inhale through your nose for a count of 4.',
      'Hold your breath for 4.',
      'Exhale slowly through your mouth for 4.',
      'Hold empty for 4. Repeat 4 to 6 times.',
    ],
    example: {
      title: 'On the bus',
      body: 'Trace a square with your eyes around a window frame: one side per phase. Nobody will notice you’re doing anything at all.',
    },
    fact: 'Slow breathing at around six breaths per minute is linked with higher heart-rate variability, a marker of a relaxed state.',
    activity: {
      type: 'timer',
      prompt: 'Follow the dot around the square. Four rounds.',
      shape: 'box',
      rounds: 4,
      phases: [
        { label: 'Breathe in', seconds: 4 },
        { label: 'Hold', seconds: 4 },
        { label: 'Breathe out', seconds: 4 },
        { label: 'Hold', seconds: 4 },
      ],
    },
    quiz: [
      { q: 'How many sides does the box have?', options: ['Three', 'Four', 'Six'], answer: 1, why: 'Inhale, hold, exhale, hold.' },
      { q: 'What’s the usual count per side?', options: ['2', '4', '10'], answer: 1, why: 'Four is the classic count.' },
      { q: 'Why does counting help?', options: ['It burns calories', 'It gives your mind a simple job', 'It makes you breathe faster'], answer: 1, why: 'A simple task interrupts racing thoughts.' },
    ],
    challenge: 'Do one round of box breathing before your next meeting, call or hard task.',
  },
  {
    id: 'grounding-54321',
    category: 'mind',
    title: 'The 5-4-3-2-1 grounding technique',
    hook: 'Use your five senses to pull your mind back to now.',
    minutes: 5,
    story: {
      title: 'Spiral, interrupted',
      body: 'It’s 2 a.m. and one worry has turned into ten. Thinking harder won’t help, because the mind is busy with the future. Grounding pulls attention out of your head and into the room, one sense at a time.',
    },
    lesson: [
      'The 5-4-3-2-1 technique asks you to notice five things you can see, four you can feel, three you can hear, two you can smell and one you can taste.',
      'Each step needs concrete attention on the present, which leaves less room for anxious thoughts about the future or past.',
      'It works best when you’re specific. Not “a chair” but “the scratched blue chair with a jacket on it”.',
    ],
    steps: [
      'Notice 5 things you can see.',
      'Notice 4 things you can feel: your feet on the floor, fabric on your skin.',
      'Notice 3 things you can hear.',
      'Notice 2 things you can smell.',
      'Notice 1 thing you can taste.',
    ],
    example: {
      title: 'At a desk',
      body: 'See: a coffee ring, a green sticky note, rain on the window, a blinking cursor, my thumbnail. Feel: cold mug, chair edge, sleeve cuff, sock seam. And so on.',
    },
    fact: 'Grounding techniques like this one are widely taught as simple tools for managing anxiety in the moment.',
    activity: {
      type: 'reflect',
      prompt: 'Do it now, in writing. What do you see, feel, hear, smell and taste?',
      placeholder: 'See: …\nFeel: …\nHear: …\nSmell: …\nTaste: …',
      minWords: 15,
    },
    quiz: [
      { q: 'How many things do you notice that you can see?', options: ['1', '3', '5'], answer: 2, why: 'You count down from five with sight.' },
      { q: 'Why does it work?', options: ['It focuses attention on the present', 'It makes you sleepy', 'It distracts with music'], answer: 0, why: 'Concrete sensing crowds out anxious thought.' },
      { q: 'Which is a better observation?', options: ['A chair', 'The scratched blue chair with a jacket on it', 'Furniture'], answer: 1, why: 'Specific details hold attention.' },
    ],
    challenge: 'Use it once today when you feel rushed.',
  },
  {
    id: 'pomodoro',
    category: 'mind',
    title: 'The Pomodoro technique',
    hook: 'Work with a timer, not against the clock.',
    minutes: 6,
    story: {
      title: 'A tomato-shaped timer',
      body: 'In the late 1980s a university student named Francesco Cirillo was struggling to focus. He grabbed a kitchen timer shaped like a tomato, a pomodoro in Italian, and challenged himself to study for just a few focused minutes. The method he built from it is now used by millions.',
    },
    lesson: [
      'A pomodoro is 25 minutes of focus on a single task, followed by a 5-minute break. After four pomodoros you take a longer break.',
      'The fixed end point makes it easier to start: you only have to focus until the timer rings.',
      'Distractions get written down, not acted on. The breaks protect your energy so you can keep going.',
    ],
    steps: [
      'Pick one task.',
      'Set a timer for 25 minutes and work only on that task.',
      'If a distraction pops up, jot it down and get back to work.',
      'When the timer rings, take a 5-minute break.',
      'After four rounds, take a longer 15 to 30 minute break.',
    ],
    example: {
      title: 'Writing an essay',
      body: 'Pomodoro 1: outline. Pomodoro 2: introduction. Pomodoro 3: first section. Each one feels small, and after two hours the essay has a real shape.',
    },
    fact: '“Pomodoro” is Italian for tomato.',
    activity: {
      type: 'timer',
      prompt: 'Start one real pomodoro now. Pick a task first.',
      shape: 'bar',
      rounds: 1,
      phases: [
        { label: 'Focus', seconds: 25 * 60 },
        { label: 'Break', seconds: 5 * 60 },
      ],
    },
    quiz: [
      { q: 'How long is one pomodoro?', options: ['10 minutes', '25 minutes', '60 minutes'], answer: 1, why: '25 minutes of focus.' },
      { q: 'What do you do with distractions?', options: ['Handle them right away', 'Write them down and continue', 'Stop the timer'], answer: 1, why: 'Note them and return to the task.' },
      { q: 'When do you take a long break?', options: ['After every pomodoro', 'After four pomodoros', 'Never'], answer: 1, why: 'Four focused rounds, then a longer break.' },
    ],
    challenge: 'Complete two pomodoros on something you’ve been putting off.',
  },
  {
    id: 'three-good-things',
    category: 'mind',
    title: 'Three good things',
    hook: 'A two-minute evening habit, studied by psychologists.',
    minutes: 5,
    story: {
      title: 'An experiment in noticing',
      body: 'In a well-known 2005 study, psychologist Martin Seligman and colleagues asked volunteers to write down three things that went well each day, and why, for one week. Months later, that group reported being happier and less depressed than a comparison group.',
    },
    lesson: [
      'Our brains are tuned to notice what goes wrong. It’s a useful survival trait, but it can make an ordinary day feel worse than it was.',
      'The “three good things” exercise trains attention the other way. Each evening you write down three things that went well, and why they happened.',
      'The “why” matters. Explaining a good event helps you see your own part in it and notice similar moments in the future.',
    ],
    example: {
      title: 'A real entry',
      body: '1. The bus driver waited when I was running. Why: I waved and he saw me. 2. I finished the report early. Why: I started with the hardest part. 3. My sister called. Why: I’d sent her a photo yesterday.',
    },
    fact: 'Seligman and colleagues published the study in 2005 in the journal “American Psychologist”.',
    activity: {
      type: 'reflect',
      prompt: 'Write three good things from the last 24 hours, and why each happened.',
      placeholder: '1. … because …\n2. … because …\n3. … because …',
      minWords: 15,
    },
    quiz: [
      { q: 'What do you write each evening?', options: ['Three worries', 'Three things that went well, and why', 'Tomorrow’s to-do list'], answer: 1, why: 'Good events plus the reason for each.' },
      { q: 'Why include the “why”?', options: ['It makes it longer', 'It helps you see your part and spot similar moments', 'Psychologists require it'], answer: 1, why: 'Explaining builds awareness of what creates good moments.' },
      { q: 'How long did volunteers do it in the study?', options: ['One week', 'One year', 'One day'], answer: 0, why: 'A single week, with effects measured months later.' },
    ],
    challenge: 'Do it for the next seven evenings.',
  },
];
