'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/data/content';

/** Live local time in Kuala Lumpur (rendered after mount to avoid hydration mismatch). */
export default function Clock() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: profile.timezone,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t ?? '--:--:--'}</span>;
}
