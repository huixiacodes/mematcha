'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '@/data/content';

const NAME_COLOR = '#7a3cff'; // purple
const FRAMES = ['1', '1.5', '2', '2.5', '3', '3.5', '4', '5', '6', '6.5', '7'];

/**
 * Opening sequence (same choreography as the reference):
 * black screen → Evelyn walks in from the left and plants her hands on the black →
 * pushes the black panel off to the right, revealing her name on white →
 * keeps walking off-screen → the name holds → the white page slides away downward.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onDone();
        return;
      }
      const vw = window.innerWidth;
      const girl = root.current!.querySelector<HTMLElement>('.in-girl')!;
      const gw = girl.getBoundingClientRect().width;

      // flip-book of 11 drawn poses, timed to the reference's three phases:
      // push (fast) → stall & strain (barely moving) → final burst off-screen
      const frames = gsap.utils.toArray<HTMLImageElement>('.in-frame');
      const show = (n: number) => frames.forEach((f, i) => (f.style.visibility = i === n - 1 ? 'visible' : 'hidden'));
      show(1);

      const P1 = 1.25; // push
      const P2 = 0.85; // stall / strain
      const P3 = 0.75; // final burst
      const T0 = 0.45;
      const tl = gsap.timeline({ paused: true, onComplete: onDone });
      tl.set(['.in-black', girl], { x: 0 })
        // phase 1: strong push to ~60%
        .to(['.in-black', girl], { x: vw * 0.6, duration: P1, ease: 'power2.out' }, T0)
        // phase 2: stall, inching forward while straining
        .to(['.in-black', girl], { x: vw * 0.64, duration: P2, ease: 'sine.inOut' }, T0 + P1)
        // phase 3: final burst, both slide off-screen
        .to(['.in-black', girl], { x: vw + gw + 60, duration: P3, ease: 'power3.in' }, T0 + P1 + P2);

      // poses on an even beat per phase
      const beats: [number, number][] = [];
      // frame index into FRAMES: 1 1.5 2 2.5 3 3.5 4 | 5 4 5 4 | 6 6.5 7
      [1, 2, 3, 4, 5, 6, 7].forEach((n, i) => beats.push([n, T0 + (i * P1) / 7]));
      [8, 7, 8, 7].forEach((n, i) => beats.push([n, T0 + P1 + (i * P2) / 4]));
      [9, 10, 11].forEach((n, i) => beats.push([n, T0 + P1 + P2 + (i * P3) / 4]));
      beats.forEach(([n, t]) => tl.call(() => show(n), [], t));
      tl
        .to('.in-white', { yPercent: 100, duration: 0.9, ease: 'power3.inOut' }, T0 + P1 + P2 + P3 + 0.8)
        .to('.in-name', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, '<');
      // only start if this setup is still the live one (React dev mode mounts twice)
      let alive = true;
      Promise.all(frames.map((f) => (f.decode ? f.decode().catch(() => {}) : Promise.resolve()))).then(() => {
        if (alive) tl.play();
      });
      return () => {
        alive = false;
        tl.kill();
      };
    },
    { scope: root }
  );

  const skip = () => gsap.globalTimeline.getChildren(false, false, true).forEach((t) => t.progress(1));

  return (
    <div ref={root} className="fixed inset-0 z-[100] cursor-pointer overflow-hidden" onClick={skip} role="presentation">
      {/* white page with the name (fixed in place) */}
      <div className="in-white absolute inset-0 flex items-center justify-center bg-white">
        <p className="in-name text-center font-semibold uppercase leading-[0.82] tracking-[-0.05em]" style={{ color: NAME_COLOR, fontSize: 'clamp(4.5rem, 17vw, 16rem)' }}>
          <span className="block">{profile.short.split(' ')[0]}</span>
          <span className="block">{profile.short.split(' ').slice(1).join(' ')}</span>
        </p>
      </div>
      {/* the black panel she pushes away */}
      <div className="in-black absolute inset-0 bg-[#0b0b0b]" />
      {/* Evelyn: her hands sit on the black panel's left edge */}
      <div className="in-girl absolute bottom-[3vh] right-full aspect-[1200/948] h-[min(72vh,62vw)]">
        <div className="in-frames relative h-full w-full">
          {FRAMES.map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/art/run-${n}.webp`} alt="" className="in-frame invisible absolute inset-0 h-full w-full select-none" draggable={false} />
          ))}
        </div>
      </div>
      <p className="absolute bottom-6 right-6 z-10 text-[11px] uppercase tracking-[0.1em] text-[#888] mix-blend-difference">Click to skip</p>
    </div>
  );
}
