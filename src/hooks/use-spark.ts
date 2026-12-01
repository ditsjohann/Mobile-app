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
  const lesson = learnedLesson ?? spark.lesson;
  return { day, lesson, world: learnedLesson ? spark.lesson.id === learnedLesson.id && spark.world : spark.world, key: { day, lessonId: lesson.id } };
}
