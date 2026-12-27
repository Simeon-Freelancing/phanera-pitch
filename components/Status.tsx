'use client';

import { dates } from '@/lib/content';
import { usePhase } from './usePhase';

export function Status() {
  const s = usePhase();
  let text = `Applications are open from ${dates.range}.`;
  if (s?.phase === 'closed') text = 'Applications are now closed.';
  else if (s?.phase === 'soon') text = `Applications open on ${dates.open} 2027 and close on ${dates.close}.`;
  else if (s) {
    text = s.daysLeft <= 1 ? 'Applications close tonight at 11:59 pm, Lagos time.'
      : s.daysLeft > 27 ? `Applications are open until ${dates.close}.`
      : `Applications are open. ${s.daysLeft} days left.`;
  }
  return <p id="status">{text}</p>;
}
