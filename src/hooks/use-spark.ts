import { lessonById, sparkFor, type DayKey } from '@/lib/daily';
import { useApp } from './use-app';
import { useToday } from './use-today';

/** The Spark this person sees for a day: what they learned, else what their mix gives. */
export function useSpark(dayArg?: DayKey) {
  const today = useToday();
  const day = dayArg ?? today;
  const app = useApp();
  const learnedLesson = lessonById(app.history[day]);
  const spark = sparkFor(day, app.prefs);
  // For earlier days, show the lesson you actually opened (your mix may have changed since).
  const openedLesson = day !== today ? lessonById(app.opened[day]) : undefined;
  const lesson = learnedLesson ?? openedLesson ?? spark.lesson;
  return { day, lesson, world: spark.lesson.id === lesson.id && spark.world, key: { day, lessonId: lesson.id } };
}
