import type { Lesson } from '../types';

export const MONEY: Lesson[] = [
  {
    id: 'budget-50-30-20',
    category: 'money',
    genre: 'Budgeting',
    title: 'The 50/30/20 budget',
    hook: 'A budget simple enough to remember.',
    minutes: 6,
    story: {
      title: 'Budgets that never stick',
      body: 'Many people start a budget with 40 categories and abandon it in two weeks. The 50/30/20 rule, popularised by US senator Elizabeth Warren and her daughter in a 2005 book, works because it has only three.',
    },
    lesson: [
      'Take your income after tax. Aim to spend about 50% on needs (rent, bills, groceries, transport), 30% on wants (eating out, hobbies, subscriptions) and put 20% towards savings and paying off debt.',
      'It’s a starting point, not a law. In expensive cities, needs may take 60% or more; then you trim wants first.',
      'The power is in the split between needs and wants. Once you see the 30% clearly, small choices feel like choices instead of accidents.',
    ],
    example: {
      title: 'With 2,000 a month',
      body: '1,000 for needs, 600 for wants, 400 to savings or debt. If rent alone is 900, needs might reach 1,150: then wants drop to 450 to keep the 20% intact.',
    },
    fact: 'The rule comes from the book “All Your Worth” by Elizabeth Warren and Amelia Warren Tyagi.',
    activity: {
      type: 'estimate',
      prompt: 'Take-home pay is 2,400 a month. Slide to the amounts the 50/30/20 rule suggests.',
      questions: [
        { q: 'Needs (50%)', min: 0, max: 2400, step: 20, answer: 1200, tolerance: 40, why: '50% of 2,400 is 1,200.' },
        { q: 'Wants (30%)', min: 0, max: 2400, step: 20, answer: 720, tolerance: 40, why: '30% of 2,400 is 720.' },
        { q: 'Savings and debt (20%)', min: 0, max: 2400, step: 20, answer: 480, tolerance: 40, why: '20% of 2,400 is 480.' },
      ],
    },
    quiz: [
      { q: 'In 50/30/20, the 30% is for…', options: ['Needs', 'Wants', 'Savings'], answer: 1, why: 'Wants: things you could live without.' },
      { q: 'The percentages are based on…', options: ['Income before tax', 'Income after tax', 'Your savings'], answer: 1, why: 'Take-home pay.' },
      { q: 'If needs are more than 50%, trim…', options: ['Savings first', 'Wants first', 'Nothing'], answer: 1, why: 'Protect the 20% by cutting wants.' },
    ],
    challenge: 'Look at last month’s spending and roughly sort it into needs, wants and savings.',
    deeper: {
      title: 'Pay yourself first',
      body: [
        'Many people move their savings to a separate account automatically on payday, before spending anything. What’s left is what you can spend.',
        'Automation works because it removes a decision you’d otherwise have to make, and sometimes lose, every month.',
      ],
    },
  },
  {
    id: 'rule-of-72',
    category: 'money',
    genre: 'Investing',
    title: 'The rule of 72',
    hook: 'How long until your money doubles? Divide 72.',
    minutes: 5,
    story: {
      title: 'Interest on interest',
      body: 'A popular quote, often wrongly credited to Einstein, calls compound interest the eighth wonder of the world. Whoever said it, the maths is real: money that earns interest on its interest grows faster every year.',
    },
    lesson: [
      'Compound interest means each year’s interest is added to your balance, so next year you earn interest on a bigger amount.',
      'The rule of 72 is a mental shortcut: divide 72 by the yearly interest rate to estimate how many years it takes to double. At 6%, about 12 years. At 9%, about 8.',
      'It works for debt too. A credit card at 24% doubles an unpaid balance in roughly 3 years.',
    ],
    example: {
      title: 'Starting early',
      body: '1,000 growing at 8% doubles about every 9 years: 2,000 after 9 years, 4,000 after 18, 8,000 after 27. The last doubling adds more than the first two combined.',
    },
    fact: 'The rule of 72 appears in a 1494 mathematics book by the Italian Luca Pacioli, who is also known as a father of double-entry bookkeeping.',
    activity: {
      type: 'input',
      prompt: 'Use the rule of 72. Type the number of years.',
      questions: [
        { q: 'At 6% a year, money doubles in about…', answers: ['12'], hint: '72 ÷ 6' },
        { q: 'At 8%?', answers: ['9'], hint: '72 ÷ 8' },
        { q: 'At 3%?', answers: ['24'], hint: '72 ÷ 3' },
        { q: 'A debt at 24% doubles in about…', answers: ['3'], hint: '72 ÷ 24' },
      ],
    },
    quiz: [
      { q: 'Compound interest means…', options: ['Interest only on your first deposit', 'Interest on interest', 'A fixed fee'], answer: 1, why: 'Interest is added and then earns interest itself.' },
      { q: 'At 12%, money doubles in about…', options: ['6 years', '12 years', '72 years'], answer: 0, why: '72 ÷ 12 = 6.' },
      { q: 'The rule of 72 also applies to…', options: ['Debt', 'Only savings accounts', 'Nothing else'], answer: 0, why: 'Unpaid debt compounds too.' },
    ],
    challenge: 'Find the interest rate on one of your accounts or cards and work out its doubling time.',
    deeper: {
      title: 'Why 72?',
      body: [
        'The exact doubling time uses logarithms. 72 is a convenient number close to the true value for typical rates, and it divides neatly by 2, 3, 4, 6, 8, 9 and 12.',
        'This is general education, not financial advice: real investments go up and down, and past returns don’t guarantee future ones.',
      ],
    },
  },
  {
    id: 'emergency-fund',
    category: 'money',
    genre: 'Saving',
    title: 'Build an emergency fund',
    hook: 'The boring savings that make life less stressful.',
    minutes: 5,
    story: {
      title: 'The broken boiler',
      body: 'A broken boiler, a car repair, a sudden gap between jobs: everyone gets surprise bills. Without savings, they land on a credit card at high interest. With a small cushion, they’re just an annoying week.',
    },
    lesson: [
      'An emergency fund is money set aside only for genuine surprises: urgent repairs, medical costs, losing income.',
      'A common guideline is three to six months of essential expenses. That can feel huge, so start with a first goal, like enough for one surprise bill.',
      'Keep it somewhere easy to reach but separate from everyday spending, such as a savings account, so it doesn’t quietly disappear.',
    ],
    steps: ['Add up one month of essential costs.', 'Set a first mini-goal, like one month or a fixed amount.', 'Open a separate savings pot.', 'Automate a small transfer every payday.'],
    example: {
      title: 'Small and steady',
      body: 'Saving 25 a week builds 1,300 in a year. That alone covers many of the surprise bills that would otherwise go on a card.',
    },
    fact: 'Surveys in several countries regularly find that a large share of adults would struggle to cover an unexpected expense of a few hundred from savings.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'An emergency fund is for planned holidays.', answer: false, why: 'It’s only for genuine surprises.' },
        { text: 'Three to six months of essential costs is a common guideline.', answer: true, why: 'Start smaller and build up.' },
        { text: 'Keeping it in your everyday account makes it easier to protect.', answer: false, why: 'A separate pot helps it stay untouched.' },
        { text: 'Automatic transfers make saving easier.', answer: true, why: 'They remove the monthly decision.' },
      ],
    },
    quiz: [
      { q: 'A good first step is…', options: ['Save six months at once', 'Set a small first goal', 'Wait for a pay rise'], answer: 1, why: 'A reachable goal builds the habit.' },
      { q: 'Where should the fund live?', options: ['Separate, easy-to-reach savings', 'In cash under the bed', 'Invested in one stock'], answer: 0, why: 'Safe, separate and accessible.' },
      { q: 'Without one, surprise bills often go…', options: ['Away', 'On high-interest credit', 'To the bank for free'], answer: 1, why: 'And then they grow.' },
    ],
    challenge: 'Work out one month of your essential costs and set a first savings goal.',
    deeper: {
      title: 'When to use it',
      body: [
        'Ask three questions: is it unexpected, is it necessary, is it urgent? If all three are yes, use the fund, then rebuild it.',
        'This is general education, not personal financial advice.',
      ],
    },
  },
  {
    id: 'unit-price',
    category: 'money',
    genre: 'Smart buying',
    title: 'Compare unit prices',
    hook: 'The bigger pack isn’t always cheaper.',
    minutes: 5,
    story: {
      title: 'The family-size trap',
      body: 'Shoppers tend to assume bigger packs are better value. Often they are, but not always: researchers and consumer groups regularly find “bulk” packs that cost more per gram than smaller ones.',
    },
    lesson: [
      'The unit price is the price per standard amount: per 100 g, per litre, per item. It lets you compare packs of different sizes fairly.',
      'Many shops print it in small text on the shelf label. If not, divide the price by the amount.',
      'Value also depends on use: a cheaper-per-gram pack isn’t a saving if half of it goes off before you finish it.',
    ],
    example: {
      title: 'Two bags of rice',
      body: '1 kg for 2.00 is 0.20 per 100 g. 2.5 kg for 5.50 is 0.22 per 100 g. The small bag is the better deal here.',
    },
    fact: 'Some countries, including the EU member states, require shops to display unit prices for many products.',
    activity: {
      type: 'input',
      prompt: 'Work out the price per 100 g. Type numbers like 0.25.',
      questions: [
        { q: '500 g of pasta costs 1.00. Price per 100 g?', answers: ['0.2', '0.20', '.2', '.20'], hint: '1.00 ÷ 5' },
        { q: '250 g of cheese costs 3.00. Price per 100 g?', answers: ['1.2', '1.20'], hint: '3.00 ÷ 2.5' },
        { q: '1 kg of oats costs 1.50. Price per 100 g?', answers: ['0.15', '.15'], hint: '1.50 ÷ 10' },
      ],
    },
    quiz: [
      { q: 'A unit price lets you…', options: ['Compare different pack sizes', 'Get a discount', 'Pay later'], answer: 0, why: 'Same unit, fair comparison.' },
      { q: '1 kg for 4.00 vs 500 g for 1.80: which is cheaper per gram?', options: ['1 kg', '500 g', 'Same'], answer: 1, why: '0.36 vs 0.40 per 100 g.' },
      { q: 'A bulk pack isn’t a saving if…', options: ['It’s heavy', 'You waste part of it', 'It’s on the top shelf'], answer: 1, why: 'Waste cancels the saving.' },
    ],
    challenge: 'On your next shop, compare the unit price of two sizes of something you buy often.',
    deeper: {
      title: 'Shrinkflation',
      body: [
        '“Shrinkflation” is when a product gets smaller while the price stays the same. The packet looks familiar; the unit price quietly rises.',
        'Unit prices are the easiest way to spot it.',
      ],
    },
  },
  {
    id: 'needs-wants',
    category: 'money',
    genre: 'Budgeting',
    title: 'The 24-hour rule',
    hook: 'Wait a day before buying wants. See what changes.',
    minutes: 4,
    story: {
      title: 'Add to basket',
      body: 'Online shops are designed to make buying effortless: one tap, saved card, countdown timers. Many purchases happen in the few seconds between wanting something and thinking about it.',
    },
    lesson: [
      'The 24-hour rule: when you want to buy a non-essential, put it in the basket or write it down, and wait a day.',
      'If you still want it tomorrow, and it fits your budget, buy it without guilt. Often the urge fades, and that’s the point.',
      'Many people use longer waits for bigger purchases, like a week for anything over a set amount.',
    ],
    example: {
      title: 'The wish list',
      body: 'Keep a note called “Maybe”. Add things instead of buying them. At the end of the month, read it: you’ll usually want only a few.',
    },
    fact: 'Behavioural economists describe how a strong preference for “now” over “later”, called present bias, drives many impulse purchases.',
    activity: {
      type: 'reflect',
      prompt: 'List three recent purchases. Mark each as a need or a want, and whether you’d buy it again.',
      placeholder: '1. Headphones: want, yes…',
      minWords: 10,
    },
    quiz: [
      { q: 'The 24-hour rule applies mainly to…', options: ['Rent', 'Non-essential wants', 'Groceries'], answer: 1, why: 'Needs don’t wait; wants can.' },
      { q: 'If you still want it after waiting…', options: ['Never buy it', 'Buy it if it fits your budget', 'Wait a year'], answer: 1, why: 'The rule is a pause, not a ban.' },
      { q: 'Preferring now over later is called…', options: ['Present bias', 'Inflation', 'Compound interest'], answer: 0, why: 'A well-studied habit of mind.' },
    ],
    challenge: 'Use the 24-hour rule for the next thing you want to buy.',
    deeper: {
      title: 'Friction is your friend',
      body: [
        'Removing saved card details or deleting a shopping app adds a little friction, enough to give your thinking brain time to catch up.',
        'Shops remove friction to sell more; you can add it back to spend on purpose.',
      ],
    },
  },
  {
    id: 'diversification',
    category: 'money',
    genre: 'Investing',
    title: 'Don’t put all your eggs in one basket',
    hook: 'What diversification means, in plain words.',
    minutes: 6,
    story: {
      title: 'One company',
      body: 'Over the years, some employees have kept most of their savings in their own employer’s shares. When a company like that fails, people can lose their job and their savings at the same time. That’s the risk diversification reduces.',
    },
    lesson: [
      'Diversification means spreading money across many different investments, so one bad result doesn’t sink everything.',
      'A share (stock) is a small piece of one company. A bond is a loan to a government or company. An index fund holds many shares at once, tracking a whole market.',
      'Spreading out doesn’t remove risk, since whole markets can fall, but it removes the risk of one single failure. This is general education, not financial advice.',
    ],
    example: {
      title: 'One vs five hundred',
      body: 'If you own one company and it halves, you lose half. If you own an index fund of 500 companies and one halves, your fund barely moves.',
    },
    fact: 'The first index fund for ordinary investors was launched by Vanguard in 1976, founded by John Bogle.',
    activity: {
      type: 'match',
      prompt: 'Match each word to its meaning.',
      pairs: [
        ['Share', 'A small piece of one company'],
        ['Bond', 'A loan to a government or company'],
        ['Index fund', 'Many shares in one, tracking a market'],
        ['Diversification', 'Spreading money to reduce risk'],
      ],
    },
    quiz: [
      { q: 'Diversification mainly protects against…', options: ['All market falls', 'One single investment failing', 'Inflation'], answer: 1, why: 'It doesn’t stop whole markets falling.' },
      { q: 'An index fund…', options: ['Holds one company', 'Holds many companies', 'Is a bank account'], answer: 1, why: 'It tracks a market index.' },
      { q: 'A bond is…', options: ['A loan', 'Ownership of a company', 'A savings rule'], answer: 0, why: 'You lend money and receive interest.' },
    ],
    challenge: 'If you have a pension or savings plan, find out what it is invested in.',
    deeper: {
      title: 'Risk and time',
      body: [
        'Shares tend to swing more than bonds in the short term. Many people hold more bonds and cash for money they’ll need soon, and more shares for goals decades away.',
        'Fees matter too: a small yearly fee compounds over decades just like returns do.',
      ],
    },
  },
];
