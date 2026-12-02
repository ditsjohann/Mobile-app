import { DEEPER } from '../deeper';
import { GENRE_OF } from '../genres';
import type { Lesson } from '../types';
import { CREATIVITY } from './creativity';
import { CULTURE } from './culture';
import { MONEY } from './money';
import { MUSIC } from './music';
import { NATURE } from './nature';
import { TECH } from './tech';
import { CREATIVITY_2 } from './creativity2';
import { DANCE } from './dance';
import { DANCE_2 } from './dance2';
import { FOOD } from './food';
import { FOOD_2 } from './food2';
import { HISTORY } from './history';
import { HISTORY_2 } from './history2';
import { LANGUAGE } from './language';
import { LANGUAGE_2 } from './language2';
import { MIND } from './mind';
import { MIND_2 } from './mind2';
import { MOVEMENT } from './movement';
import { MOVEMENT_2 } from './movement2';
import { SCIENCE } from './science';
import { SCIENCE_2 } from './science2';
import { SKILL } from './skill';
import { SKILL_2 } from './skill2';

export const LESSONS: Lesson[] = [
  ...SKILL,
  ...SKILL_2,
  ...HISTORY,
  ...HISTORY_2,
  ...CREATIVITY,
  ...CREATIVITY_2,
  ...MOVEMENT,
  ...MOVEMENT_2,
  ...DANCE,
  ...DANCE_2,
  ...SCIENCE,
  ...SCIENCE_2,
  ...MIND,
  ...MIND_2,
  ...LANGUAGE,
  ...LANGUAGE_2,
  ...FOOD,
  ...FOOD_2,
  ...MUSIC,
  ...NATURE,
  ...MONEY,
  ...TECH,
  ...CULTURE,
].map((l) => ({ ...l, deeper: l.deeper ?? DEEPER[l.id], genre: l.genre ?? GENRE_OF[l.id] ?? 'General' }));

/** Genres in each topic, in catalog order. */
export const GENRES: Record<string, string[]> = LESSONS.reduce<Record<string, string[]>>((acc, l) => {
  const list = (acc[l.category] ??= []);
  if (l.genre && !list.includes(l.genre)) list.push(l.genre);
  return acc;
}, {});

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
