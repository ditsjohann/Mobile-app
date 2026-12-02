import type { Lesson } from '../types';

export const MIND_2: Lesson[] = [
  {
    id: 'body-scan',
    category: 'mind',
    title: 'The body scan',
    hook: 'Move your attention slowly from head to toe.',
    minutes: 8,
    story: {
      title: 'The shoulders you didn’t know were tense',
      body: 'Stop reading for a second and notice your shoulders. Many people find they’ve been holding them raised for hours. The body scan is a way of finding tension you didn’t know you were carrying.',
    },
    lesson: [
      'In a body scan you move your attention through the body, part by part, noticing sensations without trying to change them: warmth, pressure, tingling, tension or nothing at all.',
      'It’s a core practice in mindfulness programmes such as Mindfulness-Based Stress Reduction, developed by Jon Kabat-Zinn in 1979.',
    ],
    steps: [
      'Sit or lie comfortably and close your eyes.',
      'Take three slow breaths.',
      'Bring your attention to your feet. Notice what’s there.',
      'Move slowly up: legs, hips, belly, chest, hands, arms, shoulders, neck, face.',
      'If your mind wanders, gently come back to where you were.',
    ],
    example: {
      title: 'Before sleep',
      body: 'Many people use a body scan in bed. Even if you fall asleep halfway up, that’s not failure; it means it helped you relax.',
    },
    fact: 'Mindfulness-Based Stress Reduction (MBSR) is an eight-week programme that began at the University of Massachusetts Medical School.',
    activity: {
      type: 'timer',
      prompt: 'A guided 3-minute body scan. Follow the labels.',
      shape: 'bar',
      rounds: 1,
      phases: [
        { label: 'Three slow breaths', seconds: 20 },
        { label: 'Feet and legs', seconds: 35 },
        { label: 'Hips and belly', seconds: 30 },
        { label: 'Chest and back', seconds: 30 },
        { label: 'Hands, arms, shoulders', seconds: 35 },
        { label: 'Neck and face', seconds: 30 },
        { label: 'Whole body at once', seconds: 20 },
      ],
    },
    quiz: [
      { q: 'In a body scan you try to…', options: ['Change every sensation', 'Notice sensations without changing them', 'Stretch each muscle'], answer: 1, why: 'Observing, not fixing.' },
      { q: 'If your mind wanders…', options: ['Start over angrily', 'Gently come back', 'Stop'], answer: 1, why: 'Wandering is normal.' },
      { q: 'Who developed MBSR?', options: ['Jon Kabat-Zinn', 'Sigmund Freud', 'Carl Jung'], answer: 0, why: 'In 1979.' },
    ],
    challenge: 'Do a 3-minute body scan in bed tonight.',
    deeper: {
      title: 'Interoception',
      body: [
        'Interoception is your sense of the internal state of your body: heartbeat, breath, hunger, tension. Practices like the body scan train attention toward these signals.',
        'Noticing tension early can help you respond to stress sooner, for example by relaxing your shoulders or taking a break before a headache sets in.',
      ],
    },
  },
  {
    id: 'two-minute-rule',
    category: 'mind',
    title: 'The two-minute rule',
    hook: 'If it takes less than two minutes, do it now.',
    minutes: 5,
    story: {
      title: 'The pile of tiny tasks',
      body: 'A reply to send, a bill to file, a mug to wash. Each takes a minute, but on a to-do list they become a heavy pile you keep thinking about. Productivity writer David Allen suggested a simple filter.',
    },
    lesson: [
      'In his “Getting Things Done” method, David Allen recommends: if a task takes less than two minutes, do it immediately. Tracking it would take longer than doing it.',
      'A popular variant for habits: scale any new habit down to a two-minute version. “Read every night” becomes “read one page”. Starting is the hard part.',
    ],
    example: {
      title: 'Email',
      body: 'A message needs a one-line answer? Reply now. A message needs research? Write it down as a task and move on.',
    },
    fact: 'David Allen published “Getting Things Done” in 2001.',
    activity: {
      type: 'reflect',
      prompt: 'List three tasks you’ve been putting off that would take under two minutes. Then do them.',
      placeholder: '1. …\n2. …\n3. …',
      minWords: 8,
    },
    quiz: [
      { q: 'The rule says to do it now if it takes less than…', options: ['Two minutes', 'Twenty minutes', 'Two hours'], answer: 0, why: 'Two minutes.' },
      { q: 'Why?', options: ['Tracking it costs more than doing it', 'It’s fun', 'Rules are rules'], answer: 0, why: 'Small tasks clog lists.' },
      { q: 'The habit version shrinks a habit to…', options: ['A two-minute start', 'Two hours', 'Twice a year'], answer: 0, why: 'Make starting easy.' },
    ],
    challenge: 'Clear every two-minute task in your inbox or kitchen today.',
    deeper: {
      title: 'Why open loops nag',
      body: [
        'Allen argues that unfinished commitments sit in your mind as “open loops” that keep grabbing attention. Writing them down, or finishing tiny ones, frees mental space.',
        'The rule has limits: if you’re in deep focus on something important, batching small tasks for later can be smarter than breaking your concentration for each one.',
      ],
    },
  },
  {
    id: 'eisenhower-matrix',
    category: 'mind',
    title: 'The Eisenhower matrix',
    hook: 'Urgent isn’t the same as important.',
    minutes: 7,
    story: {
      title: 'A president’s problem',
      body: 'In a 1954 speech, US President Dwight D. Eisenhower quoted a former college president: “I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent.” The idea became a planning tool named after him.',
    },
    lesson: [
      'Sort tasks into four boxes by two questions: is it urgent? Is it important? Urgent and important: do it now. Important but not urgent: schedule it. Urgent but not important: delegate it. Neither: drop it.',
      'Most growth lives in the “important, not urgent” box: exercise, learning, relationships. They never shout, so they get pushed aside.',
    ],
    example: {
      title: 'A Monday list',
      body: 'Tax deadline tomorrow: do. Plan the next quarter: schedule. A colleague’s formatting request: delegate or decline. Scrolling news: drop.',
    },
    fact: 'The matrix was popularised by Stephen Covey’s “The 7 Habits of Highly Effective People” (1989).',
    activity: {
      type: 'match',
      prompt: 'Match each box to its action.',
      pairs: [
        ['Urgent + important', 'Do it now'],
        ['Important, not urgent', 'Schedule it'],
        ['Urgent, not important', 'Delegate it'],
        ['Neither', 'Drop it'],
      ],
    },
    quiz: [
      { q: 'Exercise is usually…', options: ['Urgent and important', 'Important, not urgent', 'Neither'], answer: 1, why: 'It matters but never shouts.' },
      { q: 'What do you do with “neither”?', options: ['Drop it', 'Do it first', 'Schedule it'], answer: 0, why: 'It’s not worth your time.' },
      { q: 'The idea is named after…', options: ['Dwight Eisenhower', 'Albert Einstein', 'Henry Ford'], answer: 0, why: 'From his 1954 speech.' },
    ],
    challenge: 'Sort tomorrow’s tasks into the four boxes.',
    deeper: {
      title: 'The urgency trap',
      body: [
        'Psychologists have described a “mere urgency effect”: in experiments, people often chose tasks with short deadlines over more valuable tasks without them.',
        'Scheduling important work into the calendar, as a fixed appointment, is a common way to protect it from the constant pull of urgent requests.',
      ],
    },
  },
  {
    id: 'sleep-hygiene',
    category: 'mind',
    title: 'Better sleep habits',
    hook: 'Small changes for the third of your life you spend asleep.',
    minutes: 6,
    story: {
      title: 'The weekend jet lag',
      body: 'Stay up late on Friday and Saturday, sleep in, and Monday morning feels like you flew across time zones. Researchers call it “social jet lag”: shifting your sleep times confuses your body clock.',
    },
    lesson: [
      'Your body clock, the circadian rhythm, likes regularity. Going to bed and getting up at similar times every day, weekends included, is one of the most helpful sleep habits.',
      'Light is the strongest signal for the clock. Bright light in the morning helps you wake; dim light in the evening helps you wind down. A cool, dark, quiet bedroom helps too.',
    ],
    steps: [
      'Pick a wake time and keep it, even at weekends.',
      'Get daylight within an hour of waking.',
      'Avoid caffeine in the afternoon and evening.',
      'Dim the lights an hour before bed.',
      'If you can’t sleep after about 20 minutes, get up and do something calm until sleepy.',
    ],
    example: {
      title: 'Caffeine timing',
      body: 'Caffeine can stay in your system for many hours. A coffee at 4 pm may still be affecting you at bedtime.',
    },
    fact: 'Many health organisations recommend that adults get at least 7 hours of sleep per night.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Keeping a regular wake time helps your body clock.', answer: true, why: 'Regularity is key.' },
        { text: 'Bright light in the evening helps you fall asleep.', answer: false, why: 'Dim light in the evening helps.' },
        { text: 'A cool, dark room helps sleep.', answer: true, why: 'Most people sleep better that way.' },
        { text: 'If you can’t sleep, it’s best to lie in bed until you do.', answer: false, why: 'Get up after about 20 minutes and do something calm.' },
      ],
    },
    quiz: [
      { q: 'What’s the strongest signal for the body clock?', options: ['Food', 'Light', 'Music'], answer: 1, why: 'Light sets the circadian rhythm.' },
      { q: '“Social jet lag” comes from…', options: ['Flying', 'Shifting sleep times at weekends', 'Late dinners'], answer: 1, why: 'Irregular schedules.' },
      { q: 'Adults are usually advised at least…', options: ['5 hours', '7 hours', '10 hours'], answer: 1, why: 'At least 7 hours.' },
    ],
    challenge: 'Set one fixed wake time and keep it for the next 7 days.',
    deeper: {
      title: 'Sleep pressure',
      body: [
        'Two systems drive sleep: the circadian clock and sleep pressure, a build-up of the chemical adenosine the longer you’re awake. Caffeine works by blocking adenosine receptors.',
        'Long naps late in the day release some of that pressure, which can make falling asleep at night harder. Short naps of 20 minutes or less, earlier in the day, are less likely to.',
      ],
    },
  },
  {
    id: 'breathing-478',
    category: 'mind',
    title: '4-7-8 breathing',
    hook: 'Breathe in for 4, hold for 7, out for 8.',
    minutes: 4,
    story: {
      title: 'The long exhale',
      body: 'Notice what you do when you’re relieved: a long sigh out. A slow, long exhale is part of how the body settles. The 4-7-8 technique turns that into a pattern you can practise.',
    },
    lesson: [
      'The 4-7-8 pattern, popularised by physician Andrew Weil, is: breathe in quietly through the nose for 4 counts, hold for 7, and breathe out fully through the mouth for 8.',
      'The counts set the ratio, not the speed: count faster if 7 feels too long. Start with four cycles, and stop if you feel light-headed.',
    ],
    example: {
      title: 'When to use it',
      body: 'Before an exam, after a stressful call, or in bed when your thoughts are racing. Four cycles take about a minute.',
    },
    fact: 'Slow breathing with long exhalations is linked with activity in the parasympathetic nervous system, the “rest and digest” side.',
    activity: {
      type: 'timer',
      prompt: 'Four cycles. Stop if you feel light-headed.',
      shape: 'bar',
      rounds: 4,
      phases: [
        { label: 'Breathe in through the nose', seconds: 4 },
        { label: 'Hold', seconds: 7 },
        { label: 'Breathe out through the mouth', seconds: 8 },
      ],
    },
    quiz: [
      { q: 'What do 4, 7 and 8 stand for?', options: ['In, hold, out', 'Out, hold, in', 'Minutes'], answer: 0, why: 'Inhale 4, hold 7, exhale 8.' },
      { q: 'If 7 counts feels too long…', options: ['Count faster', 'Skip the hold', 'Hold longer'], answer: 0, why: 'The ratio matters, not the speed.' },
      { q: 'How many cycles to start?', options: ['Four', 'Forty', 'One hundred'], answer: 0, why: 'Start small.' },
    ],
    challenge: 'Use four cycles of 4-7-8 the next time you feel stressed.',
    deeper: {
      title: 'Why the exhale',
      body: [
        'Heart rate naturally rises slightly when you breathe in and falls when you breathe out. Making the exhale long leans on that slowing phase.',
        'Box breathing and 4-7-8 share the same idea: slow, structured breathing with a counted rhythm gives the mind a simple task and slows the breath rate.',
      ],
    },
  },
  {
    id: 'reframing',
    category: 'mind',
    title: 'Reframe a negative thought',
    hook: 'Thoughts are not facts. Test them.',
    minutes: 8,
    story: {
      title: '“I always mess things up”',
      body: 'A missed deadline turns into “I always mess things up” within seconds. The thought feels true because it feels bad. Cognitive behavioural therapy (CBT) offers a way to examine it instead of obeying it.',
    },
    lesson: [
      'Cognitive reframing means catching an unhelpful thought, checking it against the evidence, and finding a more balanced version. Not forced positivity, just accuracy.',
      'Common thinking traps include all-or-nothing thinking (“always”, “never”), catastrophising (assuming the worst), and mind-reading (assuming you know what others think).',
    ],
    steps: [
      'Write the thought down exactly as it sounds.',
      'Name the trap, if there is one: always/never, worst case, mind-reading.',
      'List evidence for and against it.',
      'Write a balanced version that fits the evidence.',
      'Notice how you feel now compared with before.',
    ],
    example: {
      title: 'A balanced version',
      body: '“I always mess things up” → “I missed this deadline because I took on too much. I’ve met most deadlines this year. I’ll ask for an extension and plan better.”',
    },
    fact: 'CBT was developed in the 1960s, largely by psychiatrist Aaron Beck.',
    activity: {
      type: 'reflect',
      prompt: 'Write one negative thought you had recently, then a balanced version based on evidence.',
      placeholder: 'Thought: …\nEvidence against: …\nBalanced version: …',
      minWords: 20,
    },
    quiz: [
      { q: 'Reframing aims for…', options: ['Forced positivity', 'Accuracy and balance', 'Ignoring feelings'], answer: 1, why: 'Fit the thought to the evidence.' },
      { q: '“I never do anything right” is an example of…', options: ['All-or-nothing thinking', 'Mind-reading', 'Balanced thinking'], answer: 0, why: '“Never” is a red flag.' },
      { q: 'Who largely developed CBT?', options: ['Aaron Beck', 'Ivan Pavlov', 'Abraham Maslow'], answer: 0, why: 'In the 1960s.' },
    ],
    challenge: 'Catch one “always” or “never” thought today and rewrite it.',
    deeper: {
      title: 'When to get help',
      body: [
        'Reframing is a self-help skill taught in CBT, which is an evidence-based treatment for anxiety and depression. Practising the skill alone is not a substitute for professional help when you’re struggling.',
        'If negative thoughts are persistent, overwhelming, or include thoughts of harming yourself, please contact a doctor, a mental-health professional or a crisis line in your country.',
      ],
    },
  },
  {
    id: 'phone-out-of-sight',
    category: 'mind',
    title: 'Put your phone out of sight',
    hook: 'Even a silent phone on the desk can pull at your attention.',
    minutes: 5,
    story: {
      title: 'The “brain drain” study',
      body: 'In a 2017 study, researchers asked people to do attention and memory tasks with their phone either on the desk, in their pocket or bag, or in another room. Even when switched to silent, the closer the phone, the worse people tended to score.',
    },
    lesson: [
      'Part of your attention keeps monitoring things that matter to you, and phones matter a lot. Resisting the urge to check uses up mental effort, even if you never touch the phone.',
      'The simplest fix is distance: put the phone in another room or a bag out of sight while you focus.',
    ],
    example: {
      title: 'Study session',
      body: 'Before a pomodoro, put your phone in a drawer in another room. If you need a timer, use a kitchen timer or this app on a computer.',
    },
    fact: 'The 2017 study by Adrian Ward and colleagues was titled “Brain Drain”.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'A silent phone can still distract you.', answer: true, why: 'Resisting the urge to check takes effort.' },
        { text: 'Face-down on the desk is as good as another room.', answer: false, why: 'In the study, another room was best.' },
        { text: 'Distance is the simplest fix.', answer: true, why: 'Out of sight, out of mind.' },
      ],
    },
    quiz: [
      { q: 'Where did the phone hurt scores most?', options: ['On the desk', 'In another room', 'In a bag'], answer: 0, why: 'Closest = most distracting.' },
      { q: 'Why does a silent phone distract?', options: ['It uses attention to resist checking it', 'It emits sound', 'It doesn’t'], answer: 0, why: 'Self-control costs effort.' },
      { q: 'The best place while focusing is…', options: ['In your hand', 'Another room', 'Face-down on the desk'], answer: 1, why: 'Distance helps.' },
    ],
    challenge: 'Do one focused task today with your phone in a different room.',
    deeper: {
      title: 'Attention residue',
      body: [
        'When you switch tasks, part of your attention lingers on the previous one, which researcher Sophie Leroy called “attention residue”. Quick phone checks create lots of small switches.',
        'Turning off non-essential notifications reduces the number of interruptions without needing willpower each time.',
      ],
    },
  },
  {
    id: 'name-it-to-tame-it',
    category: 'mind',
    title: 'Name your feelings',
    hook: 'Putting a feeling into words can turn its volume down.',
    minutes: 5,
    story: {
      title: 'Words in the scanner',
      body: 'In a 2007 brain-imaging study led by Matthew Lieberman, people looked at photos of angry or scared faces. When they labelled the emotion with a word, activity in the amygdala, a region involved in threat responses, was lower than when they just looked.',
    },
    lesson: [
      'Psychologists call this “affect labelling”: naming what you feel, as precisely as you can, can reduce its intensity.',
      'Precision helps. “Bad” is vague; “disappointed”, “embarrassed”, “anxious” or “overwhelmed” each point to different causes and different responses.',
    ],
    example: {
      title: 'A better word',
      body: '“I feel bad about the meeting” becomes “I feel embarrassed that I froze when asked a question.” The second points straight to what would help.',
    },
    fact: 'Psychiatrist Dan Siegel popularised the phrase “name it to tame it”.',
    activity: {
      type: 'reflect',
      prompt: 'Name what you’re feeling right now, as precisely as you can, and what caused it.',
      placeholder: 'Right now I feel … because …',
      minWords: 10,
    },
    quiz: [
      { q: 'Affect labelling means…', options: ['Naming your emotion', 'Hiding your emotion', 'Labelling food'], answer: 0, why: 'Putting it into words.' },
      { q: 'Which is more precise?', options: ['Bad', 'Embarrassed', 'Off'], answer: 1, why: 'Specific words point to causes.' },
      { q: 'In the study, labelling was linked to lower activity in…', options: ['The amygdala', 'The stomach', 'The eyes'], answer: 0, why: 'A region involved in threat responses.' },
    ],
    challenge: 'Three times today, pause and name your feeling with a precise word.',
    deeper: {
      title: 'Emotional granularity',
      body: [
        'Researchers use the term “emotional granularity” for how finely you distinguish your feelings. People with higher granularity tend to cope with stress in more flexible ways.',
        'An emotion wheel, a chart of feeling words grouped from broad to specific, is a handy tool for finding the right word.',
      ],
    },
  },
];
