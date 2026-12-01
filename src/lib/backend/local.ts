import { storage as AsyncStorage } from '@/lib/storage';

import type { Backend, DayStats, NewPost, Post, SparkKey } from './types';

const POSTS_KEY = 'spark:demo:posts:v1';
const LIKES_KEY = 'spark:demo:likes:v1';
const DONE_KEY = 'spark:demo:completions:v1';
const USER_KEY = 'spark:demo:user:v1';

const room = (k: SparkKey) => `${k.day}|${k.lessonId}`;
const listeners = new Map<string, Set<() => void>>();
const emit = (k: SparkKey) => listeners.get(room(k))?.forEach((fn) => fn());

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
const SAMPLE_PEOPLE = ['Amara', 'Kenji', 'Lucía', 'Tomasz', 'Priya', 'Noah', 'Aiyana', 'Sven'];
const SAMPLE_DISCUSSION = [
  'Never would have picked this myself — that’s exactly why I love this app.',
  'Tried it on my lunch break. Harder than it looks!',
  'Anyone else doing this with their kids today? Mine are obsessed.',
  'The challenge at the end is the best part. Day {n} and still going.',
  'I knew a bit about this already but step 3 was new to me.',
];
const SAMPLE_REVIEWS = [
  { rating: 5, body: 'Short, clear, and I actually did it. Perfect daily dose.' },
  { rating: 4, body: 'Great one. Would love a video for the trickier step.' },
  { rating: 5, body: 'Learned something I’ll use for life.' },
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function samplePosts({ day, lessonId }: SparkKey): Post[] {
  const h = hash(day + lessonId);
  const base = new Date(day + 'T00:00:00Z').getTime();
  const at = (i: number) => new Date(Math.min(Date.now() - 60_000 * (i + 1), base + 3600_000 * (1 + i * 2))).toISOString();
  const person = (i: number) => SAMPLE_PEOPLE[(h + i * 3) % SAMPLE_PEOPLE.length];
  const posts: Post[] = [];
  for (let i = 0; i < 3; i++) {
    posts.push({
      id: `sample-d-${day}-${lessonId}-${i}`,
      day,
      lessonId,
      kind: 'discussion',
      body: SAMPLE_DISCUSSION[(h + i) % SAMPLE_DISCUSSION.length].replace('{n}', String((h % 40) + 3)),
      rating: null,
      authorId: `sample-${i}`,
      authorName: person(i),
      likes: (h >>> (i * 3)) % 24,
      likedByMe: false,
      createdAt: at(i),
      sample: true,
    });
  }
  SAMPLE_REVIEWS.forEach((r, i) =>
    posts.push({
      id: `sample-r-${day}-${lessonId}-${i}`,
      day,
      lessonId,
      kind: 'review',
      body: r.body,
      rating: r.rating,
      authorId: `sample-r${i}`,
      authorName: person(i + 4),
      likes: (h >>> (i * 2)) % 12,
      likedByMe: false,
      createdAt: at(i + 3),
      sample: true,
    }),
  );
  return posts;
}

export function createLocalBackend(): Backend {
  let userId = '';

  return {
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
      const [mine, likes] = await Promise.all([
        readJSON<Post[]>(POSTS_KEY, []),
        readJSON<string[]>(LIKES_KEY, []),
      ]);
      const liked = new Set(likes);
      return [...mine.filter((p) => p.day === key.day && p.lessonId === key.lessonId), ...samplePosts(key)]
        .map((p) => ({ ...p, likedByMe: liked.has(p.id), likes: p.likes + (liked.has(p.id) ? 1 : 0) }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async createPost(input: NewPost) {
      const posts = await readJSON<Post[]>(POSTS_KEY, []);
      posts.push({
        ...input,
        id: uid(),
        authorId: userId,
        likes: 0,
        likedByMe: false,
        createdAt: new Date().toISOString(),
      });
      await writeJSON(POSTS_KEY, posts);
      emit(input);
    },

    async toggleLike(post) {
      const likes = new Set(await readJSON<string[]>(LIKES_KEY, []));
      if (likes.has(post.id)) likes.delete(post.id);
      else likes.add(post.id);
      await writeJSON(LIKES_KEY, [...likes]);
      emit(post);
    },

    async markLearned(key) {
      const done = new Set(await readJSON<string[]>(DONE_KEY, []));
      done.add(room(key));
      await writeJSON(DONE_KEY, [...done]);
      emit(key);
    },

    async getStats(key): Promise<DayStats> {
      const [posts, done] = await Promise.all([this.listPosts(key), readJSON<string[]>(DONE_KEY, [])]);
      const reviews = posts.filter((p) => p.kind === 'review' && p.rating);
      const sampleLearners = new Set(posts.filter((p) => p.sample).map((p) => p.authorName)).size;
      return {
        learners: sampleLearners + (done.includes(room(key)) ? 1 : 0),
        ratingAvg: reviews.length ? reviews.reduce((s, p) => s + (p.rating ?? 0), 0) / reviews.length : null,
        ratingCount: reviews.length,
        posts: posts.length,
      };
    },

    subscribe(key, onChange) {
      const set = listeners.get(room(key)) ?? new Set();
      set.add(onChange);
      listeners.set(room(key), set);
      return () => set.delete(onChange);
    },
  };
}
