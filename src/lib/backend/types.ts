import type { DayKey } from '@/lib/daily';

/**
 * - `discussion`: a thread (has a title) in a lesson's room
 * - `reply`: an answer inside a thread (has a parentId)
 * - `review`: a star rating with text, one per person per room
 */
export type PostKind = 'discussion' | 'review' | 'reply';

/** A room: one lesson on one day. */
export interface SparkKey {
  day: DayKey;
  lessonId: string;
}

export interface Post {
  id: string;
  day: DayKey;
  lessonId: string;
  kind: PostKind;
  /** Thread title (discussion only). */
  title: string | null;
  body: string;
  rating: number | null;
  /** The thread a reply belongs to. */
  parentId: string | null;
  authorId: string;
  authorName: string;
  likes: number;
  likedByMe: boolean;
  /** Replies in a thread. */
  replyCount: number;
  createdAt: string;
  /** Last reply (or creation) time, for sorting threads by activity. */
  lastActivityAt: string;
  editedAt: string | null;
  /** Kept at the top of the thread list. */
  pinned?: boolean;
  /** Example content shown in offline demo mode. */
  sample?: boolean;
}

export interface DayStats {
  learners: number;
  ratingAvg: number | null;
  ratingCount: number;
  posts: number;
}

export interface NewPost {
  day: DayKey;
  lessonId: string;
  kind: PostKind;
  title?: string | null;
  body: string;
  rating: number | null;
  parentId?: string | null;
  authorName: string;
}

export interface PostEdit {
  title?: string | null;
  body?: string;
  rating?: number | null;
}

export interface Backend {
  /** 'demo' = on-device only; 'live' = shared globally via Supabase. */
  mode: 'demo' | 'live';
  /** Signs in (anonymously for live) and returns the user id. */
  init(): Promise<string>;
  /** Threads and reviews in a room (replies are loaded per thread). */
  listPosts(key: SparkKey): Promise<Post[]>;
  /** A thread and its replies, oldest reply first. */
  getThread(id: string): Promise<{ thread: Post; replies: Post[] } | null>;
  /** Everything you have posted, newest first. */
  listMine(): Promise<Post[]>;
  createPost(input: NewPost): Promise<Post>;
  updatePost(post: Post, edit: PostEdit): Promise<void>;
  deletePost(post: Post): Promise<void>;
  toggleLike(post: Post): Promise<void>;
  markLearned(key: SparkKey): Promise<void>;
  /** Updates your display name on everything you've posted. */
  rename(name: string): Promise<void>;
  getStats(key: SparkKey): Promise<DayStats>;
  /** Calls `onChange` whenever anything in that room changes. Returns unsubscribe. */
  subscribe(key: SparkKey, onChange: () => void): () => void;
}
