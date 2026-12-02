import type { Activity } from '@/data/types';
import { BeatsActivity } from './beats';
import { EstimateActivity } from './estimate';
import { InputActivity } from './input';
import { MatchActivity } from './match';
import { OrderActivity } from './order';
import { RecallActivity } from './recall';
import { ReflectActivity } from './reflect';
import { TimerActivity } from './timer';
import { TrueFalseActivity } from './truefalse';

/** Renders the hands-on part of a lesson; the UI changes with the activity type. */
export function ActivityView({
  activity,
  color,
  note,
  onSaveNote,
  onShare,
}: {
  activity: Activity;
  color: string;
  note?: string;
  onSaveNote: (text: string) => void;
  onShare?: (text: string) => Promise<void>;
}) {
  switch (activity.type) {
    case 'order':
      return <OrderActivity {...activity} color={color} />;
    case 'match':
      return <MatchActivity {...activity} color={color} />;
    case 'timer':
      return <TimerActivity {...activity} color={color} />;
    case 'beats':
      return <BeatsActivity {...activity} color={color} />;
    case 'truefalse':
      return <TrueFalseActivity {...activity} color={color} />;
    case 'reflect':
      return <ReflectActivity {...activity} color={color} initial={note} onSave={onSaveNote} onShare={onShare} />;
    case 'input':
      return <InputActivity {...activity} color={color} />;
    case 'recall':
      return <RecallActivity {...activity} color={color} />;
    case 'estimate':
      return <EstimateActivity {...activity} color={color} />;
  }
}
