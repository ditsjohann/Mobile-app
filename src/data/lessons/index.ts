import type { Lesson } from '../types';
import { CREATIVITY } from './creativity';
import { DANCE } from './dance';
import { FOOD } from './food';
import { HISTORY } from './history';
import { LANGUAGE } from './language';
import { MIND } from './mind';
import { MOVEMENT } from './movement';
import { SCIENCE } from './science';
import { SKILL } from './skill';

export const LESSONS: Lesson[] = [...SKILL, ...HISTORY, ...CREATIVITY, ...MOVEMENT, ...DANCE, ...SCIENCE, ...MIND, ...LANGUAGE, ...FOOD];
export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
