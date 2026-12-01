# Daily Spark ✨

**One thing to learn every day. The same thing for everyone on Earth.**

Each day at 00:00 UTC a new *Spark* unlocks: a skill, a piece of history, a creative exercise, a movement, a dance step, a science idea… Everyone in the world gets the same one, so you can rate it, review it and discuss it live with everyone else learning it today.

| Today | Community | Journey | Dark mode |
|---|---|---|---|
| ![](docs/screenshots/today.png) | ![](docs/screenshots/community.png) | ![](docs/screenshots/journey.png) | ![](docs/screenshots/today-dark.png) |

## Features

- **Today** – the daily lesson: hook, explanation, step-by-step guide, “Did you know?”, a practice challenge, and a live countdown to the next Spark.
- **I learned this** – marks completion (with haptics), builds your streak, and prompts a 1–5 star rating.
- **Community** – live *Discussion* and *Reviews* feeds for today’s Spark, with likes and real-time updates.
- **Journey** – streak, best streak, total learned, 5-week calendar, categories explored and an archive of past Sparks.
- **No peeking** – future Sparks are locked; past ones are readable but don’t count toward streaks.
- Light & dark mode, iOS / Android / web from one codebase.

## How “same lesson for everyone” works

`src/lib/daily.ts` maps the UTC date to a lesson with a deterministic, seeded shuffle of the catalog (`src/data/lessons.ts`). Every device computes the same answer with no server round-trip, and nothing repeats until the whole catalog has been used. Add lessons to the catalog to lengthen the cycle.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go (iOS/Android), or press w for web
```

Out of the box the app runs in **demo mode**: everything is stored on the device and the community feed includes a few clearly-labelled sample posts.

### Go live (global community)

1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor.
3. Enable **Anonymous sign-ins** (Authentication → Sign In / Providers).
4. `cp .env.example .env` and fill in your project URL and anon key.
5. Restart `npx expo start`.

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
| Design | Fraunces + Inter, Ionicons, `expo-linear-gradient`, `expo-haptics` | Editorial feel, per-category color system. |

## Project layout

```
src/
  app/                 Expo Router screens
    (tabs)/index.tsx   Today
    (tabs)/community.tsx
    (tabs)/journey.tsx
    lesson/[day].tsx   Past Spark
  components/          UI building blocks
  constants/theme.ts   Colors, spacing, fonts, categories
  data/lessons.ts      Lesson catalog (30 lessons, 9 categories)
  hooks/               App state, community feed, time
  lib/daily.ts         Daily lesson selection
  lib/backend/         Backend interface + demo (local) and Supabase implementations
supabase/schema.sql    Database, security policies, realtime
```

## Roadmap ideas

- Push notification when the new Spark unlocks (`expo-notifications`)
- Images/video per lesson, and a CMS-backed catalog instead of a bundled one
- Threaded replies, reporting & moderation, profanity filter
- Share-card for “I learned X today”
- Custom app icon & splash art
