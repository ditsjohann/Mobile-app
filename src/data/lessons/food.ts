import type { Lesson } from '../types';

export const FOOD: Lesson[] = [
  {
    id: 'perfect-rice',
    category: 'food',
    title: 'Fluffy stovetop rice',
    hook: 'No rice cooker needed: just a lid and patience.',
    minutes: 6,
    story: {
      title: 'The lid stays on',
      body: 'Every home cook has a rice disaster story: crunchy grains on top, a scorched layer at the bottom, or a gluey mass. Almost always, someone lifted the lid to check. The steam escaped, and with it the gentle heat that was doing the cooking.',
    },
    lesson: [
      'The absorption method cooks long-grain white rice in exactly the water it needs. When the water is gone, the rice is done.',
      'Rinsing removes surface starch that would otherwise turn sticky. Resting off the heat lets the steam even out, so the top and bottom finish together.',
      'Ratios vary by rice. About 1 part long-grain white rice to 1½ parts water is a reliable start for the stovetop.',
    ],
    steps: [
      'Rinse 1 cup of rice in cold water until it runs almost clear.',
      'Add the rice, 1½ cups of water and a pinch of salt to a pot with a tight lid.',
      'Bring to a boil, then turn the heat to the lowest setting and cover.',
      'Cook for 15 minutes without lifting the lid.',
      'Take it off the heat, keep covered for 10 minutes, then fluff with a fork.',
    ],
    example: {
      title: 'Scaling it',
      body: 'Feeding four? 2 cups rice, 3 cups water. Same timings. The ratio scales; the cooking time barely changes.',
    },
    fact: 'Rice is a staple food for more than half of the world’s population.',
    activity: {
      type: 'order',
      prompt: 'Cook the rice: put the steps in order.',
      items: ['Rinse until the water is almost clear', 'Add rice, water and salt to the pot', 'Bring to a boil', 'Cover and cook on lowest heat for 15 min', 'Rest 10 min, then fluff'],
    },
    quiz: [
      { q: 'Why rinse the rice?', options: ['To remove surface starch', 'To add flavor', 'To cook it faster'], answer: 0, why: 'Less surface starch means less stickiness.' },
      { q: 'A good starting ratio for long-grain white rice?', options: ['1 : 1½', '1 : 4', '1 : ½'], answer: 0, why: 'About 1 part rice to 1½ parts water on the stovetop.' },
      { q: 'What should you avoid while it cooks?', options: ['Salting', 'Lifting the lid', 'Using a pot'], answer: 1, why: 'Lifting the lid lets the steam escape.' },
    ],
    challenge: 'Cook a pot tonight and note your stove’s perfect timing for next time.',
  },
  {
    id: 'claw-grip',
    category: 'food',
    title: 'Dice an onion like a chef',
    hook: 'Faster, safer, fewer tears.',
    minutes: 8,
    story: {
      title: 'The first day in a kitchen',
      body: 'In many professional kitchens, a new cook’s first test is a sack of onions. Not because onions are fancy, but because how you hold the knife and the food tells the chef everything about your safety and speed.',
    },
    lesson: [
      'The claw grip keeps your fingertips tucked under, so the side of the knife rests against your knuckles. The blade can’t reach your fingertips.',
      'The root end holds the onion together while you cut. Leave it on until the very end.',
      'A sharp knife is safer than a dull one: it needs less force and slips less. It also crushes fewer cells, which means fewer tear-inducing fumes.',
    ],
    steps: [
      'Halve the onion through the root, then peel. Keep the root end intact.',
      'Lay a half flat. Curl your fingertips under, knuckles guiding the knife.',
      'Make vertical cuts toward the root, but not through it.',
      'Make one or two horizontal cuts parallel to the board.',
      'Slice across the cuts to release even dice. Discard the root.',
    ],
    example: {
      title: 'Fine vs rough dice',
      body: 'For a salsa, make your vertical cuts close together for small dice. For a stew, space them wide: big chunks survive long cooking.',
    },
    fact: 'Cutting onions releases an enzyme that produces a gas which irritates your eyes. A sharp knife damages fewer cells.',
    activity: {
      type: 'order',
      prompt: 'Put the dice in order.',
      items: ['Halve through the root and peel', 'Lay flat and set your claw grip', 'Vertical cuts toward the root', 'Horizontal cuts parallel to the board', 'Slice across to release the dice'],
    },
    quiz: [
      { q: 'Why keep the root end?', options: ['It holds the onion together', 'It tastes best', 'It’s too hard to cut'], answer: 0, why: 'It keeps the layers intact while you cut.' },
      { q: 'In a claw grip, the knife rests against your…', options: ['Fingertips', 'Knuckles', 'Palm'], answer: 1, why: 'Fingertips tucked; knuckles guide the blade.' },
      { q: 'Why is a sharp knife safer?', options: ['It’s lighter', 'It needs less force and slips less', 'It’s shinier'], answer: 1, why: 'Less force means more control.' },
    ],
    challenge: 'Dice one onion today, keeping your claw grip the whole time.',
  },
  {
    id: 'vinaigrette',
    category: 'food',
    title: 'The 3:1 vinaigrette',
    hook: 'One ratio, a hundred salad dressings.',
    minutes: 5,
    story: {
      title: 'The ratio cooks memorize',
      body: 'Ask a chef for their salad dressing recipe and you might get a shrug: “Three to one.” Three parts oil, one part acid. Change the oil, the acid or the extras, and you have a different dressing for every night of the month.',
    },
    lesson: [
      'A classic vinaigrette is about 3 parts oil to 1 part acid, such as vinegar or citrus juice. Adjust to taste: some people like 2:1 for a sharper dressing.',
      'Oil and vinegar don’t mix on their own. An emulsifier like mustard or honey helps hold tiny droplets of one inside the other, making the dressing thicker and creamier.',
      'Season the acid first: dissolve salt in the vinegar before adding oil, since salt dissolves poorly in oil.',
    ],
    steps: [
      'Add 1 tbsp vinegar or lemon juice to a jar with a pinch of salt.',
      'Add ½ tsp mustard (and a little honey if you like).',
      'Add 3 tbsp olive oil.',
      'Close the jar and shake hard for 10 seconds.',
      'Taste on a leaf and adjust: more acid, salt or oil.',
    ],
    example: {
      title: 'Three variations',
      body: 'Lemon + olive oil + garlic. Rice vinegar + sesame oil + soy sauce. Red wine vinegar + olive oil + oregano. Same ratio every time.',
    },
    fact: 'Mustard helps emulsify dressings because it contains compounds that sit between oil and water droplets.',
    activity: {
      type: 'input',
      prompt: 'Use the 3:1 ratio. Type the number.',
      questions: [
        { q: '2 tbsp vinegar → how many tbsp oil?', answers: ['6'] },
        { q: '9 tbsp oil → how many tbsp vinegar?', answers: ['3'] },
        { q: 'A ½ cup batch: how many tbsp acid? (½ cup = 8 tbsp)', answers: ['2'], hint: '8 tbsp total, 4 parts' },
      ],
    },
    quiz: [
      { q: 'The classic oil-to-acid ratio?', options: ['1 : 3', '3 : 1', '1 : 1'], answer: 1, why: 'Three parts oil, one part acid.' },
      { q: 'What does mustard do?', options: ['Adds color only', 'Helps emulsify oil and vinegar', 'Preserves the dressing'], answer: 1, why: 'It helps hold the droplets together.' },
      { q: 'Where should you dissolve the salt?', options: ['In the oil', 'In the acid', 'On the salad afterwards'], answer: 1, why: 'Salt dissolves in vinegar, not oil.' },
    ],
    challenge: 'Make a jar of vinaigrette and try it two different ways this week.',
  },
  {
    id: 'maillard',
    category: 'food',
    title: 'Searing and the Maillard reaction',
    hook: 'Why browned food tastes so much better.',
    minutes: 7,
    story: {
      title: 'A chemist’s accidental gift to cooks',
      body: 'In 1912, French chemist Louis-Camille Maillard was studying how amino acids and sugars react when heated. He wasn’t thinking about steak. But the reaction he described explains the crust on bread, the flavor of roasted coffee and the brown sear on a burger.',
    },
    lesson: [
      'The Maillard reaction happens when proteins and sugars meet high heat. It creates hundreds of new flavor and aroma compounds, and brown color.',
      'It really gets going at surface temperatures above roughly 140 °C. Water boils at 100 °C, so a wet surface can’t brown until the water is gone. That’s why you pat meat dry.',
      'Overcrowding the pan releases steam and drops the temperature. Food steams gray instead of searing brown.',
    ],
    steps: [
      'Pat the food dry with paper towels.',
      'Heat the pan until a drop of water sizzles away immediately.',
      'Add a thin layer of oil with a high smoke point.',
      'Lay the food in without crowding. Leave space between pieces.',
      'Don’t move it until it releases easily and is deep brown.',
    ],
    example: {
      title: 'Mushrooms',
      body: 'Crowd a pan with mushrooms and they’ll sweat into a gray puddle. Cook them in two batches in a hot pan, and they turn golden and nutty.',
    },
    fact: 'Louis-Camille Maillard first described the reaction in 1912.',
    activity: {
      type: 'truefalse',
      prompt: 'Sear or steam?',
      statements: [
        { text: 'Wet meat browns faster than dry meat.', answer: false, why: 'Water must evaporate first, holding the surface near 100 °C.' },
        { text: 'Crowding the pan helps food brown.', answer: false, why: 'Crowding traps steam and cools the pan.' },
        { text: 'The Maillard reaction creates new flavor compounds.', answer: true, why: 'Hundreds of them, plus brown color.' },
        { text: 'You should leave food still until it releases.', answer: true, why: 'Moving it too early tears the crust.' },
      ],
    },
    quiz: [
      { q: 'What reacts in the Maillard reaction?', options: ['Fats and water', 'Proteins and sugars', 'Salt and acid'], answer: 1, why: 'Amino acids from proteins react with sugars.' },
      { q: 'Why pat food dry?', options: ['So the surface can get hot enough to brown', 'To remove flavor', 'To make it lighter'], answer: 0, why: 'Water holds the surface near 100 °C.' },
      { q: 'What happens if you overcrowd the pan?', options: ['Faster browning', 'Food steams instead of sears', 'Nothing'], answer: 1, why: 'Trapped steam and a cooler pan.' },
    ],
    challenge: 'Sear something tonight: pat it dry, hot pan, no crowding.',
  },
];
