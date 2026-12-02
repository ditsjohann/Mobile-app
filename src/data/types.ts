import type { CategoryId } from '@/constants/theme';

export interface QuizQuestion {
  q: string;
  options: string[];
  /** index into options */
  answer: number;
  why: string;
}

/** The hands-on part of a lesson. The type changes with the topic. */
export type Activity =
  | { type: 'order'; prompt: string; items: string[] } // items in the correct order
  | { type: 'match'; prompt: string; pairs: [string, string][] }
  | { type: 'timer'; prompt: string; shape: 'box' | 'bar'; rounds: number; phases: { label: string; seconds: number }[] }
  | { type: 'beats'; prompt: string; bpm: number; counts: string[] }
  | { type: 'truefalse'; prompt: string; statements: { text: string; answer: boolean; why: string }[] }
  | {
      type: 'reflect';
      prompt: string;
      placeholder: string;
      /** e.g. exactly 6 words */
      exactWords?: number;
      /** syllables per line, e.g. [5, 7, 5] */
      syllables?: number[];
      minWords?: number;
    }
  | { type: 'input'; prompt: string; questions: { q: string; answers: string[]; hint?: string }[] }
  | { type: 'recall'; prompt: string; items: string[]; decoys: string[]; seconds: number }
  | {
      type: 'estimate';
      prompt: string;
      /** Guess a number on a slider; within `tolerance` of the answer counts as right. */
      questions: { q: string; min: number; max: number; step: number; answer: number; tolerance: number; unit?: string; why: string }[];
    };

export interface Lesson {
  id: string;
  category: CategoryId;
  title: string;
  hook: string;
  minutes: number;
  story: { title: string; body: string };
  lesson: string[];
  steps?: string[];
  example: { title: string; body: string };
  fact: string;
  activity: Activity;
  quiz: QuizQuestion[];
  challenge: string;
  /** Optional extra depth for readers who want more. */
  deeper?: { title: string; body: string[] };
  /** A sub-genre within the topic, e.g. Dance → Latin. Filled from data/genres.ts if missing. */
  genre?: string;
}
