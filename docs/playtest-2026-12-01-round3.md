# Playtest round 3: what's missing (same four personas)

The same four simulated people played through the whole app again, including the new threads and reviews. This round ignored looks and asked one question: **what would they miss, and what would they want next?**

Each run used every feature and also *looked for* things these people would expect (a search box, a report button, a bookmark…). When the app had no such thing, it was logged as a gap. Feedback is a judgement based on what each run showed, not quotes from real people.

| Persona | Device | Checks passed | Gaps they ran into |
|---|---|---|---|
| Maya, 16, impatient, social | iPhone SE, dark | 19 / 19 | 12 |
| Henrik, 68, careful reader | iPad Mini, light | 13 / 13 | 12 |
| Aisha, 29, night-shift nurse, 3 days | Pixel 7, dark | 17 / 17 | 8 |
| Diego, 35, dance teacher | Desktop | 10 / 10 | 11 |

Nothing broke. Two behaviours are real problems rather than wishes (first section below).

## Problems found

1. **The new page can take away the lesson you're in the middle of.** Aisha did the quiz at 17:55 Chicago time, started the practice timer, and at 18:00 (midnight UTC) the screen flipped to the next day's sealed page. The hold button was gone, day 1 never counted, and her streak stayed at 0. Anyone mid-lesson at the switch loses the day. *Fix idea: keep the lesson you've started open until you finish or leave, and count it for the day you started.*
2. **There isn't much content yet.** 36 lessons in total, 4 per topic. Someone who picks one topic sees repeats every 4 days, two topics every 8 days, "Surprise me" every 36. Henrik's Silk Road lesson was about 150 words of reading (about 1 minute), and only 5 of 36 lessons have a diagram.

Smaller things:
- Links in posts are plain text, not clickable (Diego).
- Tapping someone's name does nothing (no profiles).
- The thread page has no tab bar, so you need Back to get anywhere else.
- The archive only lists the last 14 days.

What worked well: the quiz lock stopped Maya from skipping, the 25-minute timer keeps running while you look at other tabs, shared reflections appear as threads, "Your posts" collected everything for all four people, past rooms open read-only, and Enter-to-send and @mentions worked on desktop.

## What each persona is missing

### Maya, 16 · competitive and social
- **Friends**: follow people, see when friends finished today, nudge them.
- **Something to earn**: XP, levels, badges, a leaderboard.
- **More when she's hooked**: “another lesson” after finishing today's.
- **A quick mode** for busy days: a 2-minute version.
- **Share as an image or story** (Instagram/TikTok), not just copied text.
- **Reactions and GIFs/photos** in threads; **replies to reviews**.
- **Notifications** when someone replies to her thread.
- **A dark/light switch** in the app, and **a custom avatar**.
- **An account**, so her streak survives a new phone.

### Henrik, 68 · depth and accuracy
- **More depth**: a “go deeper” part 2 or advanced level; lessons that take 5 to 10 minutes to read, not 1.
- **Pictures and maps** in more lessons (5 of 36 have one).
- **Listen to the lesson** (read aloud) for tired eyes.
- **Report a mistake** in a lesson; more sources than one Wikipedia link (books, museum pages).
- **Bookmark lessons**, **search**, and **browse all lessons in a topic**.
- **A notes page** with everything he wrote, and a way to **print or export** it.
- **Mark a best answer** in his question thread; **report** inappropriate posts.
- **Use it on his tablet and phone** with the same progress.

### Aisha, 29 · night shifts and wellbeing
- **Don't lose my lesson at the switch** (problem 1).
- **Choose my own reminder time**, e.g. before a shift, not only when the page drops.
- **Pause the streak** for holidays and sick days, or **catch up** on a missed day.
- **Short lessons only** on busy days (≤ 5 minutes).
- **A journal** of all her saved reflections.
- **A weekly summary** of what she learned.
- **Post anonymously** in sensitive Mind rooms.
- **Health app tracking** of breathing and exercise minutes; a notification when a long timer ends while the phone is locked.

### Diego, 35 · a teacher
- **Video or GIF demos** of every dance step, and **music to practise with**.
- **Share a lesson with his students / make a class group** with its own private room.
- **See upcoming lessons** to plan classes (conflicts with “no peeking”; maybe a teacher option).
- **Clickable links, photos/videos and basic formatting** in posts.
- **Profiles**: tap a name to see someone's posts; **follow a thread**; **report/moderate**.
- **Suggest or write a lesson** for others.
- **App language** options (he teaches in Spanish too).

## Wanted by more than one person

| Want | Who | Notes |
|---|---|---|
| Notifications for replies / follow a thread | Maya, Diego, Henrik | Needs the live backend + push |
| More content and depth (more lessons, longer reads, images, video) | Henrik, Diego, Maya | Biggest single gap |
| Accounts and sync across devices | Maya, Henrik | Supabase auth upgrade from anonymous |
| Profiles, follow people, friends | Maya, Diego | Social layer |
| Report / moderate posts | Henrik, Diego | Needed before going live |
| Notes journal, bookmarks, search, browse | Henrik, Aisha | All on-device, no backend needed |
| Streak flexibility (pause, catch-up) | Aisha, Maya | Freeze exists but must be earned |
| Rich posts (links, photos, reactions) | Diego, Maya | |
| Short / quick lessons | Maya, Aisha | |

## Suggested order

1. **Fix the midnight switch** taking away an open lesson (problem 1).
2. **On-device wins** (no backend needed): notes journal, bookmarks, search and browse all lessons, a longer archive, clickable links, reminder time picker, quick mode, an in-app theme switch.
3. **Content**: more lessons per topic (aim for 15 or more), a “go deeper” section, more diagrams.
4. **Before going live**: report and block, then accounts and sync, then reply notifications and follow thread.
5. **Social and growth**: profiles, friends, reactions and photos, share-image card, badges and XP, class groups for teachers.

## Follow-up: steps 1 and 2 done (2 December)

| Item | Status |
|---|---|
| Midnight switch takes away an open lesson | Fixed. If you tore off yesterday's page and haven't finished it, you keep it for 3 hours after the new page drops, with a banner and a “Go to today’s page” button. Finishing it counts for yesterday (Supabase rule updated so this also works live). Tested: Aisha's 17:50 → 18:00 scenario now ends with streak 1. |
| Notes journal | New “Your notes” page: every saved practice answer, searchable, “Share or copy all” to keep or print. |
| Bookmarks | Save button on Today and on past lessons; “★ Saved” in the Library. |
| Search & browse | New Library: full-text search of all lessons, topic filters. |
| Longer archive | “Show older days” extends Past Sparks back to launch. |
| Clickable links | Links in threads, replies, reviews and your posts open in the browser. |
| Reminder time | “Remind me”: when it drops, 7 AM, 12 PM, 6 PM or 9 PM. |
| Quick mode | Full / Quick switch on every lesson; Quick is the gist, the quiz and the challenge (about 2 minutes). Can be the default. |
| Theme switch | Appearance: System / Light / Dark. |

## Follow-up: steps 3 and 4 done (2 December)

| Item | Status |
|---|---|
| More lessons per topic | 4 → 12 per topic (36 → 108). Short of the 15 suggested. A lesson now repeats after 108 days on *Surprise me* and after 12 days with one topic. |
| “Go deeper” section | On all 108 lessons, collapsed at the end of “The lesson”. |
| More diagrams | 10 new (15 in total): ice lattice, the four first flights, a pomodoro timeline, vinaigrette ratio, the browning temperature scale, seasons, moon phases, rule of thirds, one-point perspective, 4-7-8 breathing. |
| Further-reading links for new lessons | Not done: only the first 36 lessons have them. |
| Report and block | ··· on threads, replies and reviews: report (4 reasons) or block. Hidden for you immediately; live, 3 reports hide a post for everyone. Blocked people list with Unblock in Account & safety. |
| Accounts and sync | Transfer code works in every mode (tested: second phone gets the learned days, name and follows). Live: email code sign-in that upgrades the anonymous account, profile sync table. Live part untested. |
| Follow thread + reply notifications | Auto-follow your threads and threads you reply to, Follow button, Activity inbox, unread badge on Community. Push via a Supabase Edge Function (untested). |

Browser tests: 17/17 for the new features, and 21/21 for the earlier feature suite.
