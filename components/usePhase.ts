'use client';

import { useEffect, useState } from 'react';
import { window_ } from '@/lib/content';

// Whether applications are not yet open, open, or closed. null until the browser has checked.
// Add ?test=1 to the address to unlock the form. The server still enforces the dates
// unless ACCEPT_OUTSIDE_DATES=true.
export function usePhase() {
  const [state, setState] = useState<{ phase: 'soon' | 'open' | 'closed'; daysLeft: number; test: boolean } | null>(null);
  useEffect(() => {
    const check = () => {
      const now = Date.now();
      const closes = Date.parse(window_.closes);
      setState({
        phase: now >= closes ? 'closed' : now >= Date.parse(window_.opens) ? 'open' : 'soon',
        daysLeft: Math.ceil((closes - now) / 864e5),
        test: new URLSearchParams(location.search).get('test') === '1',
      });
    };
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);
  return state;
}
