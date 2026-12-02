import { storage as AsyncStorage } from '@/lib/storage';

import { LESSON_BY_ID } from '@/data/lessons';
import type { Activity } from '@/data/types';
import type { Backend, DayStats, NewPost, Post, ReportReason, SparkKey } from './types';

const POSTS_KEY = 'spark:demo:posts:v1';
const LIKES_KEY = 'spark:demo:likes:v1';
const DONE_KEY = 'spark:demo:completions:v1';
const USER_KEY = 'spark:demo:user:v1';
const REPORTS_KEY = 'spark:demo:reports:v1';
const ANSWERED_KEY = 'spark:demo:answered:v1';

/** Demo only: how long before Kip or a sample person answers, so reply alerts can be tried. */
export const DEMO_REPLY_DELAY = 8000;

const roomKey = (k: SparkKey) => `${k.day}|${k.lessonId}`;
const listeners = new Map<string, Set<() => void>>();
const emit = (k: SparkKey) => listeners.get(roomKey(k))?.forEach((fn) => fn());

async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
const writeJSON = (key: string, value: unknown) => AsyncStorage.setItem(key, JSON.stringify(value));

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

// ---- Sample community (demo mode only, clearly flagged as `sample`) ----
// Written per practice type so they always fit the lesson they appear under.
const SAMPLE_PEOPLE = ['Amara', 'Kenji', 'Lucía', 'Tomasz', 'Priya', 'Noah', 'Aiyana', 'Sven'];
const BY_ACTIVITY: Record<Activity['type'], string[]> = {
  order: ['Got the order wrong on my first try. The second time it clicked.', 'Putting the steps in order helped more than reading them.'],
  match: ['Matched them all, but only after two wrong guesses.', 'The matching game is a sneaky good way to remember these.'],
  timer: ['Did the whole timer. Harder than it looks!', 'I paused halfway, but I finished it.'],
  beats: ['Started on Slow, made it to Normal by the end.', 'Counting out loud with the beat counter really helps.'],
  truefalse: ['Got one of the true/false ones wrong and learned something.', 'The explanations after each card are great.'],
  reflect: ['Writing it down made it stick.', 'I saved mine to read again next week.'],
  input: ['Typing the answers is way harder than multiple choice.', 'Needed one hint, then got the rest.'],
  recall: ['The memory test is wild. Got all six with the palace trick!', 'Forgot one word. Doing it again tonight.'],
  estimate: ['My guesses were way off on the second one!', 'Got two inside the range. The slider is fun.'],
};
const ANSWERS = [
  'Good point. I hadn’t thought of it that way.',
  'Same! Trying it again tomorrow.',
  'Thanks, that helped me too.',
  'Ha, that was my experience exactly.',
];
const GENERIC = ['Never would have picked this myself. That’s why I like this app.', 'Doing this one with my kids tonight.'];
const THREAD_TITLE: Record<Activity['type'], string> = {
  order: 'Did anyone get the order right first try?',
  match: 'Tricks for remembering the pairs?',
  timer: 'How did the timer session go?',
  beats: 'What tempo are you on?',
  truefalse: 'Which true/false one surprised you?',
  reflect: 'Share what you wrote',
  input: 'Which answer tripped you up?',
  recall: 'How many words did you remember?',
  estimate: 'How close were your guesses?',
};
const SAMPLE_REVIEWS = [
  { rating: 5, body: 'Short, clear, and I actually did it.' },
  { rating: 4, body: 'Great one. Would love a video for the trickier part.' },
  { rating: 5, body: 'Learned something I’ll use.' },
  { rating: 3, body: 'Good, but a bit short for me. A second example would help.' },
  {
    rating: 4,
    body: 'I really liked how the story set things up before the actual lesson. The practice part took me two tries, which honestly made it stick better than just reading. The quiz was fair. My only wish: a way to save my favourite lessons so I can come back to them.',
  },
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const sid = (kind: string, day: string, lessonId: string, i: number) => `s:${kind}:${day}:${lessonId}:${i}`;

function base(p: Partial<Post> & Pick<Post, 'id' | 'day' | 'lessonId' | 'kind' | 'body' | 'authorId' | 'authorName' | 'createdAt'>): Post {
  return {
    title: null,
    rating: null,
    parentId: null,
    likes: 0,
    likedByMe: false,
    replyCount: 0,
    lastActivityAt: p.createdAt,
    editedAt: null,
    ...p,
  };
}

/** Lesson-aware example threads, replies and reviews for demo mode. */
function samplePosts({ day, lessonId }: SparkKey): Post[] {
  const lesson = LESSON_BY_ID[lessonId];
  if (!lesson) return [];
  const h = hash(day + lessonId);
  const dayStart = new Date(day + 'T00:00:00Z').getTime();
  // Spread through the day, never in the future.
  const at = (hours: number) => new Date(Math.min(Date.now() - 60_000, dayStart + hours * 3600_000)).toISOString();
  const person = (i: number) => SAMPLE_PEOPLE[(h + i * 3) % SAMPLE_PEOPLE.length];
  const like = (i: number, max: number) => (h >>> (i * 3)) % max;
  const type = lesson.activity.type;
  const out: Post[] = [];

  const thread = (i: number, title: string, body: string, author: string, authorId: string, hours: number, pinned = false) =>
    out.push(base({ id: sid('t', day, lessonId, i), day, lessonId, kind: 'discussion', title, body, authorId, authorName: author, createdAt: at(hours), likes: like(i, 20), pinned, sample: true }));
  const reply = (t: number, i: number, body: string, who: number, hours: number) =>
    out.push(base({ id: sid('c', day, lessonId, t * 10 + i), day, lessonId, kind: 'reply', parentId: sid('t', day, lessonId, t), body, authorId: `sample-${who}`, authorName: person(who), createdAt: at(hours), likes: like(i + t, 9), sample: true }));

  thread(0, 'Show your result', 'Finished today’s practice? Post how it went: what worked, what didn’t, and your quiz score.', 'Kip', 'kip', 0.1, true);
  reply(0, 0, BY_ACTIVITY[type][h % 2], 0, 2);
  reply(0, 1, `${BY_ACTIVITY[type][(h + 1) % 2]} Got 3/3 on the quiz on my second try.`, 1, 5);

  thread(1, 'Who’s doing today’s challenge?', `“${lesson.challenge}” Starting tonight. Report back here!`, person(2), 'sample-2', 1.5);
  reply(1, 0, 'I’m in. Will post later how it went.', 3, 3);
  reply(1, 1, GENERIC[(h >>> 3) % GENERIC.length], 4, 6);
  reply(1, 2, 'Did it! Took longer than I thought, but worth it.', 5, 9);

  thread(2, THREAD_TITLE[type], BY_ACTIVITY[type][(h + 1) % 2], person(6), 'sample-6', 4);
  reply(2, 0, `Same here. The “${lesson.example.title}” example made it click for me.`, 7, 7);

  SAMPLE_REVIEWS.forEach((r, i) =>
    out.push(
      base({ id: sid('r', day, lessonId, i), day, lessonId, kind: 'review', body: r.body, rating: r.rating, authorId: `sample-r${i}`, authorName: person(i + 4), createdAt: at(2 + i * 2.5), likes: like(i + 2, 14), sample: true }),
    ),
  );
  return out;
}

/** Older saved posts predate threads; fill in the new fields. */
function normalize(p: Partial<Post> & Post): Post {
  return {
    ...p,
    title: p.title ?? (p.kind === 'discussion' ? p.body.split('\n')[0].slice(0, 80) : null),
    parentId: p.parentId ?? null,
    replyCount: 0,
    lastActivityAt: p.createdAt,
    editedAt: p.editedAt ?? null,
  };
}

export function createLocalBackend(): Backend {
  let userId = '';

  const mine = async () => (await readJSON<Post[]>(POSTS_KEY, [])).map(normalize);
  const likesSet = async () => new Set(await readJSON<string[]>(LIKES_KEY, []));

  /** Adds like state, reply counts and last activity. */
  const decorate = (list: Post[], liked: Set<string>) => {
    const replies = new Map<string, Post[]>();
    list.filter((p) => p.kind === 'reply' && p.parentId).forEach((r) => replies.set(r.parentId!, [...(replies.get(r.parentId!) ?? []), r]));
    return list.map((p) => {
      const rs = replies.get(p.id) ?? [];
      const last = rs.reduce((m, r) => (r.createdAt > m ? r.createdAt : m), p.createdAt);
      return { ...p, likedByMe: liked.has(p.id), likes: p.likes + (liked.has(p.id) ? 1 : 0), replyCount: rs.length, lastActivityAt: last };
    });
  };

  const room = async (key: SparkKey) => {
    const [m, liked] = await Promise.all([mine(), likesSet()]);
    return decorate([...m.filter((p) => p.day === key.day && p.lessonId === key.lessonId), ...samplePosts(key)], liked);
  };

  /**
   * Demo only: a moment after you start a thread (Kip) or reply in one (a sample person),
   * someone answers, once per thread. That's how follow + reply alerts can be tried offline.
   */
  const answerLater = (thread: { id: string; day: string; lessonId: string; authorId: string }, you: string, kind: 'thread' | 'reply') => {
    setTimeout(async () => {
      const done = new Set(await readJSON<string[]>(ANSWERED_KEY, []));
      if (done.has(thread.id)) return;
      done.add(thread.id);
      await writeJSON(ANSWERED_KEY, [...done]);
      const h = hash(thread.id);
      const who = kind === 'thread' ? null : SAMPLE_PEOPLE[h % SAMPLE_PEOPLE.length];
      const body =
        kind === 'thread'
          ? 'Thanks for starting this one! People who follow it get a note when someone replies. (Demo: I answer new threads so you can see how that works.)'
          : `@${you} ${ANSWERS[h % ANSWERS.length]}`;
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      const answer = base({
        id: uid(),
        day: thread.day,
        lessonId: thread.lessonId,
        kind: 'reply',
        parentId: thread.id,
        body,
        authorId: who ? `sample-a${h % 8}` : 'kip',
        authorName: who ?? 'Kip',
        createdAt: new Date().toISOString(),
        sample: true,
      });
      await writeJSON(POSTS_KEY, [...posts, answer]);
      emit(thread);
    }, DEMO_REPLY_DELAY);
  };

  const keyOf = (id: string): SparkKey | null => {
    const parts = id.split(':');
    return parts[0] === 's' ? { day: parts[2], lessonId: parts[3] } : null;
  };

  const api: Backend = {
    mode: 'demo',

    async init() {
      userId = (await AsyncStorage.getItem(USER_KEY)) ?? '';
      if (!userId) {
        userId = `local-${uid()}`;
        await AsyncStorage.setItem(USER_KEY, userId);
      }
      return userId;
    },

    async listPosts(key) {
      return (await room(key)).filter((p) => p.kind !== 'reply').sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async getThread(id) {
      const m = await mine();
      const own = m.find((p) => p.id === id);
      const key = own ? { day: own.day, lessonId: own.lessonId } : keyOf(id);
      if (!key) return null;
      const all = await room(key);
      const thread = all.find((p) => p.id === id);
      if (!thread) return null;
      const replies = all.filter((p) => p.parentId === id).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      return { thread, replies };
    },

    async listMine() {
      const [m, liked] = await Promise.all([mine(), likesSet()]);
      // Include sample threads so replies to them get counted correctly elsewhere; only return your own.
      return decorate(m, liked)
        .filter((p) => p.authorId === userId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async createPost(input: NewPost) {
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      const now = new Date().toISOString();
      // One review per person per room: a second one replaces the first.
      const kept =
        input.kind === 'review'
          ? posts.filter((p) => !(p.kind === 'review' && p.authorId === userId && p.day === input.day && p.lessonId === input.lessonId))
          : posts;
      const created = base({
        id: uid(),
        day: input.day,
        lessonId: input.lessonId,
        kind: input.kind,
        title: input.title ?? null,
        body: input.body,
        rating: input.rating,
        parentId: input.parentId ?? null,
        authorId: userId,
        authorName: input.authorName,
        createdAt: now,
      });
      await writeJSON(POSTS_KEY, [...kept, created]);
      emit(input);
      if (input.kind === 'discussion') answerLater(created, input.authorName, 'thread');
      if (input.kind === 'reply' && input.parentId) answerLater({ id: input.parentId, day: input.day, lessonId: input.lessonId, authorId: '' }, input.authorName, 'reply');
      return created;
    },

    async updatePost(post, edit) {
      if (post.sample) throw new Error('Sample posts can’t be edited');
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      await writeJSON(
        POSTS_KEY,
        posts.map((p) => (p.id === post.id && p.authorId === userId ? { ...p, ...edit, editedAt: new Date().toISOString() } : p)),
      );
      emit(post);
    },

    async deletePost(post) {
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      await writeJSON(POSTS_KEY, posts.filter((p) => !(p.id === post.id && p.authorId === userId) && p.parentId !== post.id));
      emit(post);
    },

    async rename(name) {
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      if (!posts.some((p) => p.authorId === userId && p.authorName !== name)) return;
      await writeJSON(POSTS_KEY, posts.map((p) => (p.authorId === userId ? { ...p, authorName: name } : p)));
      [...new Set(posts.filter((p) => p.authorId === userId).map((p) => `${p.day}|${p.lessonId}`))].forEach((r) => {
        const [day, lessonId] = r.split('|');
        emit({ day, lessonId });
      });
    },

    async toggleLike(post) {
      const likes = await likesSet();
      if (likes.has(post.id)) likes.delete(post.id);
      else likes.add(post.id);
      await writeJSON(LIKES_KEY, [...likes]);
      emit(post);
    },

    async markLearned(key) {
      const done = new Set(await readJSON<string[]>(DONE_KEY, []));
      done.add(roomKey(key));
      await writeJSON(DONE_KEY, [...done]);
      emit(key);
    },

    async getStats(key): Promise<DayStats> {
      const [posts, done] = await Promise.all([room(key), readJSON<string[]>(DONE_KEY, [])]);
      const reviews = posts.filter((p) => p.kind === 'review' && p.rating);
      const people = new Set(posts.filter((p) => p.sample).map((p) => p.authorName)).size;
      return {
        learners: people + (done.includes(roomKey(key)) ? 1 : 0),
        ratingAvg: reviews.length ? reviews.reduce((s, p) => s + (p.rating ?? 0), 0) / reviews.length : null,
        ratingCount: reviews.length,
        posts: posts.length,
      };
    },

    async report(post: Post, reason: ReportReason) {
      const list = await readJSON<{ id: string; reason: ReportReason; at: string }[]>(REPORTS_KEY, []);
      await writeJSON(REPORTS_KEY, [...list.filter((r) => r.id !== post.id), { id: post.id, reason, at: new Date().toISOString() }]);
    },

    async setFollow() {
      // Follows live in the profile on this device.
    },

    async listReplies(threadIds) {
      const threads = await Promise.all(threadIds.slice(0, 60).map((id) => api.getThread(id).catch(() => null)));
      return threads
        .flatMap((t) => t?.replies ?? [])
        .filter((r) => r.authorId !== userId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async savePushToken() {},

    accounts: false,
    async getEmail() {
      return null;
    },
    async sendCode(): Promise<never> {
      throw new Error('Email sign-in needs the live server. Use a transfer code instead.');
    },
    async verifyCode(): Promise<never> {
      throw new Error('Email sign-in needs the live server.');
    },
    async signOut() {
      return userId;
    },
    async pullProfile() {
      return null;
    },
    async pushProfile() {},

    subscribe(key, onChange) {
      const set = listeners.get(roomKey(key)) ?? new Set();
      set.add(onChange);
      listeners.set(roomKey(key), set);
      return () => set.delete(onChange);
    },
  };
  return api;
}
