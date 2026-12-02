'use client';

import { useEffect, useRef } from 'react';
import { profile } from '@/data/content';

const H = 176; // height of the box
const LOGO_W = 72; // front face: vertical logo + copyright
const CARD_W = 68; // side face: sketched ID card

/**
 * Top-left 3D box. At rest the logo face shows; when you scroll the box rotates
 * a quarter turn (like a cube) to bring the sketched card face to the front,
 * then turns back to the logo shortly after you stop.
 */
export default function RailCard() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = 0;
    let k = 0;
    let idle: number | undefined;
    let raf = 0;
    const kick = () => {
      target = 1;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => (target = 0), 900);
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp'].includes(e.key)) kick();
    };
    window.addEventListener('wheel', kick, { passive: true });
    window.addEventListener('touchmove', kick, { passive: true });
    window.addEventListener('keydown', onKey);
    const tick = () => {
      k += (target - k) * (reduce ? 1 : 0.14);
      if (box.current) box.current.style.transform = `translateZ(${-CARD_W / 2}px) rotateY(${(-90 * k).toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener('wheel', kick);
      window.removeEventListener('touchmove', kick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="absolute left-4 top-5 z-30 md:left-5" style={{ width: LOGO_W, height: H, perspective: 700 }}>
      <div ref={box} className="relative h-full w-full [transform-style:preserve-3d]">
        {/* front face — logo */}
        <div
          className="absolute inset-y-0 left-0 bg-[#ececec] [backface-visibility:hidden]"
          style={{ width: LOGO_W, transform: `translateZ(${CARD_W / 2}px)` }}
        >
          {/* reads bottom → top: heavy wordmark, then "copyright" (top-aligned),
              then city (top) and dial code (bottom) — same structure as the reference */}
          <div className="flex h-full rotate-180 flex-col gap-[3px] [writing-mode:vertical-rl]">
            <p className="flex items-start whitespace-nowrap text-[29px] font-extrabold leading-[0.82] tracking-[-0.045em]">
              {profile.short}
              <span className="ml-[2px] mt-[-1px] text-[15px] font-bold leading-none tracking-normal">©</span>
            </p>
            <p className="text-end text-[10.5px] leading-none tracking-[-0.01em]">copyright 2026</p>
            <p className="flex justify-between text-[10.5px] leading-none tracking-[-0.01em]">
              <span>{profile.dial}</span>
              <span>
                {profile.city.toLowerCase()}, {profile.country}
              </span>
            </p>
          </div>
        </div>

        {/* right face — sketched ID card */}
        <div
          className="absolute inset-y-0 flex flex-col border-[1.5px] border-[#111] bg-[#ececec] [backface-visibility:hidden]"
          style={{ width: CARD_W, left: (LOGO_W - CARD_W) / 2, transform: `rotateY(90deg) translateZ(${LOGO_W / 2}px)` }}
        >
          <p className="border-b-[1.5px] border-[#111] px-1 py-[4px] text-center text-[11px] font-medium leading-none tracking-[0.02em]">EVELYN</p>
          <div className="relative flex-1 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/card.webp" alt={profile.name} className="absolute inset-0 h-full w-full object-cover object-top" draggable={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
