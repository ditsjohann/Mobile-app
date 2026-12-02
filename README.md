# Daily Spark ✨

**One thing to learn every day. The same thing for everyone on Earth.**

Each day at 00:00 UTC a new *Spark* unlocks: a skill, a piece of history, a creative exercise, a movement, a dance step, a science idea… Everyone in the world gets the same one, so you can rate it, review it and discuss it live with everyone else learning it today.

| Pick your mix | Tear off today | The lesson | Practice | Quiz | Journey |
|---|---|---|---|---|---|
| ![](docs/screenshots/mix.png) | ![](docs/screenshots/tear.png) | ![](docs/screenshots/today.png) | ![](docs/screenshots/practice-timer.png) | ![](docs/screenshots/quiz.png) | ![](docs/screenshots/journey.png) |

## Design: a tear-off calendar

Each day is a page on a tear-off pad. The look is ink on paper with sharp corners and flat poster colors (one per topic), one signal yellow, hard offset shadows, condensed poster headlines (Big Shoulders Display), JetBrains Mono labels and Inter for reading.

**Kip**, the mascot, is a small yellow spark (`src/components/mascot.tsx`). Kip bobs and blinks, and changes mood (happy, wow, think, sad, sleep) as you answer, finish and keep your streak.

| Effect | Code |
|---|---|
| Tear the page off: it rips at the perforation, swings off its corner and falls | `src/components/fx/tear-page.tsx` |
| Poster card that tilts with the gyroscope or your finger | `src/components/fx/tilt-card.tsx`, `lesson-hero.tsx` |
| Six-chapter progress header that fills as you read | `src/app/(tabs)/index.tsx` |
| Press-and-hold to finish: color floods in and reveals an ink label | `src/components/fx/hold-button.tsx` |
| Odometer countdown, physics confetti, sliding tab block | `src/components/fx/*`, `tab-bar.tsx` |

## Features

- **14 topics, 138 lessons.** Skill, History, Creativity, Movement, Dance, Science, Mind, Language and Food have 12 lessons each; the new Music, Nature, Money, Tech and Culture have 6 each. With *Surprise me* a lesson comes back after 138 days.
- **Genres** inside every topic (Dance → Latin, Swing, Ballroom, Street; Music → Rhythm, Theory, Listening, Instruments…). Shown on each lesson and on the topic picker, and filterable in the Library.
- **Tutorial video on every lesson** (`src/components/video/`): a short animated, narrated clip (the phone's text-to-speech via `expo-speech`, following the Sounds setting), with chapters, pause and replay. Movement and dance lessons get an animated stick-figure demo of the move (`src/data/clips.ts`); others animate the steps, key ideas, a fact and the challenge. Drawn live, so no video files to download.
- **Example pictures**: swipeable galleries of illustrated examples (all 12 Creativity lessons, e.g. four pictures for “Draw a face”) in `src/components/examples.tsx`.
- **The Journal**: illustrated long-read articles (blog posts) that go deeper than a lesson, with pictures, tips and pull quotes (`src/data/articles.ts`). Five so far, covering every Creativity lesson; lessons link to their article.
- **Six chapters per lesson** (tap a chapter in the top bar to jump; “mark as learned” unlocks after the quiz): a story, the lesson itself (with a step checklist), a worked example with a "Did you know?" note, hands-on practice, a 3-question quiz with explanations, and a challenge.
- **Practice that changes with the topic**, in 8 interactive types (`src/components/activities/`):
  - **Write it**: text box with live word or haiku-syllable counters; save it or share it to the discussion
  - **Put it in order**: tap steps or events into sequence, then check
  - **Match the pairs**: two columns, tap to connect
  - **Guided timer**: animated breathing square, or phase bars for workouts, drawing rounds and pomodoros
  - **Step to the beat**: an 8-count dance counter with tempo control and haptics
  - **True or false**: one card at a time with explanations
  - **Type the answer**: checked answers, hints after a miss
  - **Memory test**: memorize words against the clock, then pick them out from decoys
  - **Estimate it**: guess a number on a slider, lock it in, and see how close you were
- **Your mix**: choose *Surprise me* (one random topic a day, the same for the whole world) or pick topics. Everyone learning a topic on a given day gets the same lesson and shares one discussion room.
- **Community rooms**: every lesson on every day has a room with two parts:
  - **Threads**, a small blog per lesson: start a thread (title + text), open it to read and reply, reply to someone with @mention, like posts, and sort by Active / New / Top. Kip pins a “Show your result” thread.
  - **Reviews**: average and a bar per star level (tap one to filter), sort by Newest / Helpful / Highest / Lowest, “Read more” on long reviews, “Helpful” votes, and one review per person (yours is pinned at the top with Edit and Delete).
  - Past days’ rooms open read-only from the archive (“Open the room”).
- **Your posts**: all your reviews, threads and replies in one place (Journey → Your posts), with open, edit and delete.
- **Report and block**: the ··· on anyone else's thread, reply or review lets you report it (spam, harassment, off-topic, other) or block the person. Reported posts and blocked people disappear for you right away; live, a post is hidden for everyone after 3 reports. Unblock in Journey → Account & safety.
- **Follow threads + Activity**: you follow threads you start or reply to (or tap Follow). New replies show in Activity (the bell on Community) with a badge on the Community tab. In demo mode Kip or a sample person answers a few seconds after you post, so you can see it work. Live, phones get a push notification (see below).
- **Accounts and sync**: a **transfer code** (Account & safety → Copy my code / Use this code) moves your streak, notes, saves, follows and settings to another device, in any mode. Live, you can add your email (6-digit code, no password) and your profile syncs to every device you sign in on.
- **Journey**: streak with milestones and **streak freezes** (earn one every 7 days, it covers a single missed day), a 5-week calendar colored by topic, topics explored, your mix, settings, and the archive of past Sparks.
- **Settings**: sounds on/off, text size, appearance (System / Light / Dark), quick mode by default, and a daily reminder (phone app) either when the new page drops or at a time you pick.
- **Quick mode**: a 2-minute version of any lesson (the gist, the quiz, the challenge). Switch with Full / Quick above the lesson.
- **Finish what you started**: if the new page drops while you're mid-lesson, you keep yesterday's lesson for 3 more hours and finishing it still counts for yesterday.
- **Library**: search every lesson’s text, filter by topic, and see your saved (bookmarked) lessons.
- **Your notes**: a journal of everything you wrote in practice, searchable, with “Share or copy all”.
- **Archive**: past Sparks go back as far as you like (“Show older days”). Links in posts are tappable.
- **Sounds**: page rip, beat clicks with a 5-6-7-8 count-in, breathing chimes, right/wrong cues. Generated in `assets/sounds/`.
- **Go deeper**: every lesson ends its main chapter with an optional, collapsed “Go deeper” section for people who want more.
- **Diagrams and sources**: 15 hand-drawn figures for lessons that are easier to see (`src/components/figures.tsx`), and further-reading links for the first 36 lessons (`src/data/sources.ts`).
- **Share** what you learned after finishing; renaming yourself updates your past posts.
- Light and dark mode, iOS / Android / web from one codebase.

## How “same lesson for everyone” works

`src/lib/daily.ts` gives every topic a lesson of the day using a deterministic, seeded shuffle of that topic’s lessons (`src/data/lessons/`). Every device computes the same answer with no server round-trip, and nothing repeats until the topic’s lessons are used up. The world’s Spark is a random topic of the day. People with a mix get, each day, whichever of their topics’ lessons they have gone longest without seeing (ties go to the world’s Spark, so rooms stay busy). That schedule is a pure function of the topics and the date, so every device agrees, and nobody sees a repeat until their whole mix has been shown: 8 days for two topics, 36 for “Surprise me”. Add lessons to a topic file to lengthen its cycle (there are currently 4 per topic, 36 in total).

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go (iOS/Android), or press w for web
```

**Only have a phone?** `npx expo export -p web && node scripts/build-preview.js` packs the whole app into one HTML file (`dist/preview.html`) you can host anywhere and open in a mobile browser.

Out of the box the app runs in **demo mode**: everything is stored on the device and the community feed includes a few clearly-labelled sample posts.

### Go live (global community)

1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor.
3. Enable **Anonymous** and **Email** sign-ins (Authentication → Sign In / Providers). For 6-digit codes, put `{{ .Token }}` in the “Magic link” and “Change email” email templates.
4. `cp .env.example .env` and fill in your project URL and anon key.
5. Restart `npx expo start`.
6. Optional, reply push notifications: `supabase functions deploy notify-replies`, then add a Database Webhook on `posts` (INSERT) that calls it. Push tokens need an EAS build (`eas init` adds the project id).

Untested so far: the email sign-in, profile sync, reports table and push function have only been checked against the type definitions, not a real Supabase project. The demo-mode versions of report, block, follow, Activity and transfer codes are tested in the browser.

Users are signed in anonymously, posts/likes/completions are protected by row-level security (you can only post as yourself, and only about today’s Spark), and feeds update in real time via Supabase Realtime.

## Ship it

Use [EAS](https://expo.dev/eas) — no Xcode/Android Studio needed:

```bash
npx eas-cli@latest build --platform all     # store builds in the cloud
npx eas-cli@latest submit                   # upload to App Store / Play Store
npx eas-cli@latest update                   # over-the-air updates
```

## Tech choices (research summary)

| Need | Choice | Why |
|---|---|---|
| Cross-platform app | **Expo SDK 58** (React Native 0.88, React 19) | Expo is now the default way to build React Native apps: one TypeScript codebase for iOS, Android and web, Expo Go for instant on-device testing, EAS for cloud builds & store submission. Larger hiring/JS ecosystem than Flutter. |
| Navigation | **Expo Router** | File-based routes in `src/app/`, deep links for free. |
| Backend | **Supabase** | Postgres + auth + realtime subscriptions in one free-tier service; anonymous auth means zero-friction onboarding. |
| Offline/demo | **AsyncStorage** | App works fully without any backend configured. |
| Design | Big Shoulders Display + Inter + JetBrains Mono, Ionicons, react-native-svg, Reanimated 4, `expo-haptics`, `expo-sensors` | Tear-off calendar identity, mascot, gyroscope tilt, UI-thread animation. |

## Project layout

```
src/
  app/                 Expo Router screens
    (tabs)/index.tsx   Today
    (tabs)/community.tsx
    (tabs)/journey.tsx
    lesson/[day].tsx   Past Spark
    welcome.tsx        Onboarding with Kip
    thread/[id].tsx    A thread and its replies
    thread/new.tsx     Start a thread
    room/[day].tsx     A past day's room (read-only)
    mine.tsx           Your posts
    notes.tsx          Your notes (practice journal)
    library.tsx        Search and browse lessons, saved lessons
    activity.tsx       Replies in threads you follow
    account.tsx        Account & sync, transfer code, reply alerts, blocked people
    journal/           The Journal: article list and reader
    mix.tsx            Choose your topic mix
  components/          UI building blocks, activities/, fx/, mascot
  constants/theme.ts   Colors, spacing, fonts, categories
  data/lessons/        Lesson catalog: 138 lessons in 14 topics (types in data/types.ts); data/deeper.ts, data/genres.ts
  data/clips.ts        Stick-figure keyframes for tutorial videos
  data/articles.ts     Journal articles
  hooks/               App state, community feed, time
  lib/daily.ts         Daily lesson selection
  lib/backend/         Backend interface + demo (local) and Supabase implementations
supabase/schema.sql    Database, security policies, realtime, reports, follows, profiles
supabase/functions/    notify-replies: push notifications for followed threads (untested)
```

## Roadmap ideas

- Push notification when the new Spark unlocks (`expo-notifications`)
- Images/video per lesson, and a CMS-backed catalog instead of a bundled one
- A moderator screen for reported posts, profanity filter
- Share-card for “I learned X today”
- Custom app icon & splash art
