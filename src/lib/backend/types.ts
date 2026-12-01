import type { DayKey } from '@/lib/daily';

export type PostKind = 'discussion' | 'review';

/** A discussion room: one lesson on one day. */
export interface SparkKey {
  day: DayKey;
  lessonId: string;
}

export interface Post {
  id: string;
  day: DayKey;
  lessonId: string;
  kind: PostKind;
  body: string;
  rating: number | null;
  authorId: string;
  authorName: string;
  likes: number;
  likedByMe: boolean;
  createdAt: string;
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
  body: string;
  rating: number | null;
  authorName: string;
}

export interface Backend {
  /** 'demo' = on-device only; 'live' = shared globally via Supabase. */
  mode: 'demo' | 'live';
  /** Signs in (anonymously for live) and returns the user id. */
  init(): Promise<string>;
  listPosts(key: SparkKey): Promise<Post[]>;
  createPost(input: NewPost): Promise<void>;
  toggleLike(post: Post): Promise<void>;
  markLearned(key: SparkKey): Promise<void>;
  /** Updates your display name on everything you've posted. */
  rename(name: string): Promise<void>;
  getStats(key: SparkKey): Promise<DayStats>;
  /** Calls `onChange` whenever anything in that room changes. Returns unsubscribe. */
  subscribe(key: SparkKey, onChange: () => void): () => void;
}
