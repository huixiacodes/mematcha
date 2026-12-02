'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '@/data/content';

const NAME_COLOR = '#7a3cff'; // purple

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

      // walking bob, runs for as long as she is on screen
      const steps = gsap.to('.in-girl-img', { y: -9, rotate: -1.5, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });

      const tl = gsap.timeline({ onComplete: onDone });
      // she starts just off-screen with her hands on the black panel's edge and
      // pushes it away; she and the edge travel together, revealing the white behind
      tl.set('.in-black', { x: 0 })
        .set(girl, { x: 0 })
        .call(() => steps.play(), [], 0.6)
        .to('.in-black', { x: vw, duration: 3.2, ease: 'power1.inOut' }, 0.6)
        .to(girl, { x: vw, duration: 3.2, ease: 'power1.inOut' }, 0.6)
        // keep walking off-screen
        .to(girl, { x: vw + gw + 40, duration: 0.55, ease: 'power1.in' }, '>-0.05')
        .call(() => steps.pause(), [], '>')
        // hold on the name, then the white page slides away downward
        .to('.in-white', { yPercent: 100, duration: 0.9, ease: 'power3.inOut' }, '>0.9')
        .to('.in-name', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, '<');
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
      <div className="in-girl absolute bottom-[4vh] right-full aspect-[839/1047] h-[66vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/girl-push.webp" alt="" className="in-girl-img h-full w-full origin-bottom select-none" draggable={false} />
      </div>
      <p className="absolute bottom-6 right-6 z-10 text-[11px] uppercase tracking-[0.1em] text-[#888] mix-blend-difference">Click to skip</p>
    </div>
  );
}
