'use client';

import { useEffect, useRef } from 'react';
import { scroll } from './scroll';
import { profile } from '@/data/content';

const ACCENT = '#7a3cff';

/**
 * Top-left logo + sketched ID card. While you scroll, the card turns in 3D
 * (by scroll speed) and the whole rail tints purple, then settles back.
 */
export default function RailCard() {
  const rail = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = scroll.current;
    let impulse = 0; // extra kick from wheel on screens without the ribbon
    let turn = 0;
    let tint = 0;
    const onWheel = (e: WheelEvent) => (impulse += Math.max(-1, Math.min(1, e.deltaY * 0.004)));
    window.addEventListener('wheel', onWheel, { passive: true });
    const tick = () => {
      const v = scroll.current - last + impulse * 0.12;
      last = scroll.current;
      impulse *= 0.85;
      turn += (Math.max(-1, Math.min(1, v * 9)) * 70 - turn) * 0.12;
      tint += (Math.min(1, Math.abs(v) * 14) - tint) * 0.1;
      if (card.current) card.current.style.transform = `perspective(500px) rotateY(${turn.toFixed(2)}deg)`;
      rail.current?.style.setProperty('--tint', tint.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <div
      ref={rail}
      className="absolute left-4 top-5 z-30 flex gap-2 md:left-5"
      style={{ color: `color-mix(in srgb, ${ACCENT} calc(var(--tint, 0) * 100%), #111)` }}
    >
      <p className="text-[26px] font-semibold leading-none tracking-[-0.03em] [writing-mode:vertical-rl] rotate-180">
        {profile.short}
        <sup className="text-[11px]">©</sup>
      </p>
      <div className="flex gap-1 text-[10px] leading-none [writing-mode:vertical-rl] rotate-180">
        <span>copyright 2026</span>
        <span className="opacity-70">
          {profile.city.toLowerCase()}, {profile.country}
        </span>
        <span className="mt-auto opacity-70">{profile.dial}</span>
      </div>
      <div ref={card} className="relative ml-1 hidden w-[66px] self-start border-[1.5px] border-current bg-[#ececec] [transform-style:preserve-3d] sm:block">
        <p className="border-b-[1.5px] border-current px-1 py-[3px] text-center text-[11px] font-medium leading-none tracking-[0.02em]">EVELYN</p>
        <div className="relative h-[124px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/card.webp" alt={profile.name} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
          {/* purple wash while scrolling (black lines → purple, white stays white) */}
          <span className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: ACCENT, opacity: 'var(--tint, 0)' }} />
        </div>
      </div>
    </div>
  );
}
