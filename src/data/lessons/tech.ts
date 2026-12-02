import type { Lesson } from '../types';

export const TECH: Lesson[] = [
  {
    id: 'passphrase',
    category: 'tech',
    genre: 'Security',
    title: 'Make a strong passphrase',
    hook: 'Four random words beat one clever password.',
    minutes: 5,
    story: {
      title: 'P@ssw0rd!',
      body: 'For years people were told to swap letters for symbols. Attackers simply taught their software the same tricks. Today, security guidance has shifted: length beats complexity.',
    },
    lesson: [
      'Password-cracking tools try billions of guesses, starting with common passwords and predictable tricks like “P@ssw0rd1”. Length makes guessing dramatically harder.',
      'A passphrase of three or four random, unrelated words, like “marble-kettle-orbit-plum”, is long, hard to guess and easy to remember. The UK’s National Cyber Security Centre recommends this approach.',
      'Use a different password for every important account, store them in a password manager, and turn on two-step verification wherever you can.',
    ],
    steps: ['Pick 3–4 random words that don’t form a sentence.', 'Join them, optionally with dashes.', 'Use it only for one account.', 'Save it in a password manager.', 'Turn on two-step verification.'],
    example: {
      title: 'Why reuse is risky',
      body: 'When one website is breached, attackers try the leaked email and password on other sites. This is called credential stuffing. A unique password for each site stops it.',
    },
    fact: 'Leaked password lists show “123456” and “password” among the most common passwords year after year.',
    activity: {
      type: 'truefalse',
      prompt: 'True or false?',
      statements: [
        { text: 'Length matters more than swapping letters for symbols.', answer: true, why: 'Cracking tools already know common substitutions.' },
        { text: 'Reusing one strong password everywhere is safe.', answer: false, why: 'One breach exposes every account.' },
        { text: 'Two-step verification adds protection even if a password leaks.', answer: true, why: 'An attacker also needs the second factor.' },
        { text: 'A famous song lyric makes a good passphrase.', answer: false, why: 'Well-known phrases are in attackers’ word lists.' },
      ],
    },
    quiz: [
      { q: 'Which is strongest?', options: ['P@ssw0rd1', 'marble-kettle-orbit-plum', 'Summer2024'], answer: 1, why: 'Long and random.' },
      { q: 'Credential stuffing works when people…', options: ['Use long passwords', 'Reuse passwords', 'Use a manager'], answer: 1, why: 'Leaked logins are tried elsewhere.' },
      { q: 'A password manager…', options: ['Stores unique passwords for you', 'Makes passwords public', 'Replaces your email'], answer: 0, why: 'One strong master password protects the rest.' },
    ],
    challenge: 'Turn on two-step verification for your main email account today.',
    deeper: {
      title: 'Passkeys',
      body: [
        'Passkeys replace passwords with a cryptographic key stored on your device, unlocked with your fingerprint, face or PIN.',
        'Because there’s no password to type, there’s nothing to phish or reuse. Many major services now support them.',
      ],
    },
  },
  {
    id: 'binary',
    category: 'tech',
    genre: 'How it works',
    title: 'Count in binary',
    hook: 'How computers count with only 0 and 1.',
    minutes: 6,
    story: {
      title: 'Light switches',
      body: 'Deep down, a computer chip is billions of tiny switches that are either off or on. Everything you see on a screen, every photo and song, is stored as patterns of those two states: 0 and 1.',
    },
    lesson: [
      'We count in base 10: each place is worth ten times the one to its right (ones, tens, hundreds). Binary is base 2: each place is worth twice the one to its right (1, 2, 4, 8, 16…).',
      'To read a binary number, add up the place values wherever there’s a 1. 101 = 4 + 0 + 1 = 5. 1101 = 8 + 4 + 0 + 1 = 13.',
      'One binary digit is a bit. Eight bits make a byte, which can store 256 different values, from 0 to 255.',
    ],
    example: {
      title: 'Counting on fingers',
      body: 'Treat each finger as a bit: raised = 1, down = 0. With five fingers in binary you can count from 0 to 31 on one hand.',
    },
    fact: 'Gottfried Leibniz described the modern binary number system in 1703, more than two centuries before electronic computers.',
    activity: {
      type: 'input',
      prompt: 'Convert binary to normal numbers. Place values: 8, 4, 2, 1.',
      questions: [
        { q: '11 in binary is…', answers: ['3'], hint: '2 + 1' },
        { q: '101 in binary is…', answers: ['5'], hint: '4 + 1' },
        { q: '1000 in binary is…', answers: ['8'] },
        { q: '1111 in binary is…', answers: ['15'], hint: '8 + 4 + 2 + 1' },
      ],
    },
    quiz: [
      { q: 'Binary uses…', options: ['0 to 9', 'Only 0 and 1', 'Letters'], answer: 1, why: 'Base 2.' },
      { q: 'How many bits in a byte?', options: ['4', '8', '10'], answer: 1, why: 'Eight bits = one byte.' },
      { q: '110 in binary is…', options: ['6', '3', '110'], answer: 0, why: '4 + 2 + 0.' },
    ],
    challenge: 'Count from 0 to 10 in binary on your fingers.',
    deeper: {
      title: 'Text is numbers too',
      body: [
        'Letters are stored as numbers. In ASCII and Unicode, capital A is 65, which is 01000001 in binary.',
        'Unicode now covers more than 150,000 characters, including every major writing system and emoji.',
      ],
    },
  },
  {
    id: 'spot-phishing',
    category: 'tech',
    genre: 'Security',
    title: 'Spot a phishing message',
    hook: 'Five warning signs in a fake email or text.',
    minutes: 6,
    story: {
      title: 'Your parcel is waiting',
      body: '“Your parcel couldn’t be delivered. Pay 1.99 to rebook.” Millions of these texts are sent every day. They look official, they ask for a tiny amount, and the real goal is your card details.',
    },
    lesson: [
      'Phishing is a message pretending to be someone trustworthy to trick you into clicking a link, sharing a password or paying.',
      'Warning signs: urgency (“act within 24 hours”), an unexpected request for money or login details, a sender address or link that doesn’t quite match the real company, and generic greetings like “Dear customer”.',
      'The safest habit: don’t click. Go to the company’s app or type its website yourself, and check there.',
    ],
    steps: ['Pause: does it create urgency or fear?', 'Check the sender’s real address.', 'Hover over or long-press links to see where they really go.', 'Never enter passwords from a message link.', 'Check directly in the official app or website.'],
    example: {
      title: 'Look-alike addresses',
      body: 'A link to “paypa1-secure.com” or “amazon.account-verify.net” is not PayPal or Amazon. The real domain is the part just before the first single slash.',
    },
    fact: 'Phishing is consistently one of the most commonly reported types of cybercrime in government surveys.',
    activity: {
      type: 'match',
      prompt: 'Match each red flag to why it’s suspicious.',
      pairs: [
        ['“Act within 24 hours!”', 'Urgency stops you thinking'],
        ['“Dear customer”', 'Real companies usually use your name'],
        ['paypa1-secure.com', 'A look-alike web address'],
        ['“Confirm your password”', 'Real services don’t ask by message'],
      ],
    },
    quiz: [
      { q: 'The safest response to a suspicious link is…', options: ['Click to check', 'Open the official app instead', 'Reply and ask'], answer: 1, why: 'Go directly to the real service.' },
      { q: 'Which is a phishing sign?', options: ['Urgent threat', 'Your full name', 'An expected receipt'], answer: 0, why: 'Pressure is a classic trick.' },
      { q: 'In “bank.secure-login.net” the real domain is…', options: ['bank', 'secure-login.net', 'login'], answer: 1, why: 'The domain is the last part before the path.' },
    ],
    challenge: 'Look through your spam folder and find two phishing warning signs.',
    deeper: {
      title: 'Spear phishing',
      body: [
        'Targeted “spear phishing” uses personal details, like your boss’s name or a real project, to seem convincing.',
        'If a message asks for money or secrets, confirm through a different channel, like a phone call to a number you already know.',
      ],
    },
  },
  {
    id: 'keyboard-shortcuts',
    category: 'tech',
    genre: 'Productivity',
    title: 'Five shortcuts that save hours',
    hook: 'Copy, paste, undo, find, switch.',
    minutes: 4,
    story: {
      title: 'The mouse detour',
      body: 'Moving a hand to the mouse, finding a menu and clicking takes a few seconds. Do that hundreds of times a day and it adds up. Keyboard shortcuts turn those seconds into a single motion.',
    },
    lesson: [
      'On Windows and Linux most shortcuts use Ctrl; on a Mac, use Cmd (⌘) instead.',
      'The essentials: Ctrl+C copy, Ctrl+V paste, Ctrl+Z undo, Ctrl+F find on the page, and Alt+Tab (Cmd+Tab on Mac) to switch apps.',
      'Learn one new shortcut a week. Force yourself to use it for a few days and it becomes automatic.',
    ],
    example: {
      title: 'Find on any page',
      body: 'Looking for one word in a long article or terms and conditions? Ctrl+F (Cmd+F) highlights every match instantly. On phones, it’s usually “Find in page” in the browser menu.',
    },
    fact: 'Larry Tesler, a computer scientist at Xerox PARC, is credited with popularising cut, copy and paste in the 1970s.',
    activity: {
      type: 'match',
      prompt: 'Match the shortcut to what it does (Windows/Linux; use Cmd on Mac).',
      pairs: [
        ['Ctrl+C', 'Copy'],
        ['Ctrl+V', 'Paste'],
        ['Ctrl+Z', 'Undo'],
        ['Ctrl+F', 'Find on the page'],
      ],
    },
    quiz: [
      { q: 'On a Mac, Ctrl+C becomes…', options: ['Cmd+C', 'Alt+C', 'Shift+C'], answer: 0, why: 'Cmd replaces Ctrl for most shortcuts.' },
      { q: 'Undo is…', options: ['Ctrl+U', 'Ctrl+Z', 'Ctrl+X'], answer: 1, why: 'Z for undo.' },
      { q: 'Alt+Tab…', options: ['Switches apps', 'Closes everything', 'Opens settings'], answer: 0, why: 'Cmd+Tab on a Mac.' },
    ],
    challenge: 'Use Ctrl+F (or Cmd+F) to find something on a web page today.',
    deeper: {
      title: 'Redo and paste plain',
      body: [
        'Redo is Ctrl+Y or Ctrl+Shift+Z (Cmd+Shift+Z on Mac).',
        'Ctrl+Shift+V (Cmd+Shift+Option+V on Mac) often pastes plain text without formatting, handy when copying from websites.',
      ],
    },
  },
  {
    id: 'how-internet-works',
    category: 'tech',
    genre: 'How it works',
    title: 'What happens when you open a website',
    hook: 'From typing a name to seeing the page in under a second.',
    minutes: 6,
    story: {
      title: 'A letter in pieces',
      body: 'Imagine sending a book by post by tearing it into numbered pages, posting each one separately by different routes, and having them reassembled at the other end. That’s roughly how the internet moves data.',
    },
    lesson: [
      'Computers find each other by numbers called IP addresses. When you type a name like example.com, your device first asks the Domain Name System (DNS), the internet’s phone book, for the matching IP address.',
      'Your browser then connects to that server, usually over an encrypted HTTPS connection (the padlock), and requests the page.',
      'Data travels in small chunks called packets, which may take different routes and are reassembled on your device. Your browser then draws the page.',
    ],
    example: {
      title: 'The padlock',
      body: 'HTTPS encrypts what travels between you and the website, so others on the same Wi-Fi can’t read it. It doesn’t prove the site is honest, only that the connection is private.',
    },
    fact: 'The World Wide Web was invented by Tim Berners-Lee at CERN in 1989. The internet itself is older, growing from ARPANET in 1969.',
    activity: {
      type: 'order',
      prompt: 'Put the steps of loading a website in order.',
      items: ['You type the website name', 'DNS looks up its IP address', 'Your browser connects to the server', 'The server sends the page in packets', 'Your browser draws the page'],
    },
    quiz: [
      { q: 'DNS is like…', options: ['A phone book for websites', 'A virus scanner', 'A Wi-Fi password'], answer: 0, why: 'It turns names into IP addresses.' },
      { q: 'Data travels in…', options: ['One big piece', 'Packets', 'Emails'], answer: 1, why: 'Small chunks, reassembled at the end.' },
      { q: 'The HTTPS padlock means…', options: ['The site is trustworthy', 'The connection is encrypted', 'The site is free'], answer: 1, why: 'Private connection, not proof of honesty.' },
    ],
    challenge: 'Look at the address bar on a site you use: find the padlock and the real domain name.',
    deeper: {
      title: 'Undersea cables',
      body: [
        'Most data between continents travels not by satellite but through fibre-optic cables laid on the sea floor.',
        'There are hundreds of these cables, and the longest stretch tens of thousands of kilometres.',
      ],
    },
  },
  {
    id: 'binary-search',
    category: 'tech',
    genre: 'Coding',
    title: 'Guess any number in 7 tries',
    hook: 'Your first algorithm: halve the problem each time.',
    minutes: 5,
    story: {
      title: 'Higher or lower?',
      body: 'Think of a number between 1 and 100. Most people guessing go 50, 70, 65… and stumble. A computer scientist always wins in seven guesses or fewer, using a recipe called binary search.',
    },
    lesson: [
      'An algorithm is a precise recipe for solving a problem. Binary search finds an item in a sorted list by always checking the middle.',
      'Guess the middle (50). If the answer is “higher”, throw away the bottom half; if “lower”, the top half. Repeat with the middle of what’s left.',
      'Each guess halves the possibilities: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. So 7 guesses always find a number from 1 to 100, and 20 guesses are enough for one in a million.',
    ],
    example: {
      title: 'Finding a word',
      body: 'Looking up a word in a paper dictionary, you open near the middle, then jump forward or back by smaller amounts. That’s binary search with your hands.',
    },
    fact: 'Computer scientists describe binary search as running in “logarithmic time”: doubling the list adds only one more step.',
    activity: {
      type: 'estimate',
      prompt: 'Using binary search, what’s the most guesses you’d ever need?',
      questions: [
        { q: 'A number from 1 to 100', min: 1, max: 100, step: 1, answer: 7, tolerance: 0, unit: 'guesses', why: '2⁷ = 128, which covers 100.' },
        { q: 'A number from 1 to 1,000', min: 1, max: 100, step: 1, answer: 10, tolerance: 0, unit: 'guesses', why: '2¹⁰ = 1,024.' },
        { q: 'A number from 1 to 1,000,000', min: 1, max: 100, step: 1, answer: 20, tolerance: 0, unit: 'guesses', why: '2²⁰ is just over a million.' },
      ],
    },
    quiz: [
      { q: 'Binary search needs the list to be…', options: ['Sorted', 'Short', 'Random'], answer: 0, why: '“Higher” or “lower” only works in order.' },
      { q: 'After the first guess, how much is left?', options: ['About half', 'About a tenth', 'All of it'], answer: 0, why: 'Each guess halves the range.' },
      { q: 'An algorithm is…', options: ['A precise recipe', 'A computer brand', 'A type of virus'], answer: 0, why: 'Step-by-step instructions.' },
    ],
    challenge: 'Play higher-or-lower with someone and win in 7 guesses.',
    deeper: {
      title: 'Why sorting matters',
      body: [
        'Searching an unsorted list means checking items one by one: up to a million checks for a million items.',
        'That’s why databases keep sorted indexes: a little extra work when saving makes every search dramatically faster.',
      ],
    },
  },
];
