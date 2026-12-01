import type { DayKey } from '@/lib/daily';

export type PostKind = 'discussion' | 'review';

export interface Post {
  id: string;
  day: DayKey;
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
  listPosts(day: DayKey): Promise<Post[]>;
  createPost(input: NewPost): Promise<void>;
  toggleLike(post: Post): Promise<void>;
  markLearned(day: DayKey): Promise<void>;
  getStats(day: DayKey): Promise<DayStats>;
  /** Calls `onChange` whenever anything for that day changes. Returns unsubscribe. */
  subscribe(day: DayKey, onChange: () => void): () => void;
}
