'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '@/data/content';

const NAME_COLOR = '#7a3cff'; // purple

/**
 * Opening sequence: on a black screen, Evelyn (illustrated) walks in pushing a
 * white screen; her name is revealed in purple as the white slides across.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onDone();
        return;
      }
      const tl = gsap.timeline({ onComplete: onDone });
      // the white panel grows from the left as she pushes the dark away; the name inside
      // counter-slides so it stays put on screen and is revealed by the white
      gsap.to('.in-girl', { y: -10, rotate: 7, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 9 });
      tl.set('.in-panel', { xPercent: -100 })
        .set('.in-name-wrap', { xPercent: 100 })
        .set('.in-edge', { left: '0%' })
        .to('.in-panel', { xPercent: -62, duration: 1.1, ease: 'power2.out' }, 0.4)
        .to('.in-name-wrap', { xPercent: 62, duration: 1.1, ease: 'power2.out' }, 0.4)
        .to('.in-edge', { left: '38%', duration: 1.1, ease: 'power2.out' }, 0.4)
        .to('.in-panel', { xPercent: 0, duration: 1.7, ease: 'power1.inOut' }, '>-0.05')
        .to('.in-name-wrap', { xPercent: 0, duration: 1.7, ease: 'power1.inOut' }, '<')
        .to('.in-edge', { left: '100%', duration: 1.7, ease: 'power1.inOut' }, '<')
        .to('.in-girl', { x: '24vw', rotate: 12, opacity: 0, duration: 0.6, ease: 'power2.in' }, '>-0.25')
        .to('.in-name', { scale: 1.04, duration: 0.8, ease: 'power2.out' }, '<0.2')
        .to(root.current, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, '>0.25');
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-[#0b0b0b]"
      onClick={() => {
        gsap.globalTimeline.getChildren(false, false, true).forEach((t) => t.progress(1));
      }}
      role="presentation"
    >
      <div className="in-panel absolute inset-0 overflow-hidden bg-white">
        {/* the name lives inside the white panel, so it's only visible where the white has reached */}
        <div className="in-name-wrap absolute inset-0 flex items-center justify-center">
          <p className="in-name text-center font-semibold uppercase leading-[0.82] tracking-[-0.05em]" style={{ color: NAME_COLOR, fontSize: 'clamp(4.5rem, 17vw, 16rem)' }}>
            <span className="block">{profile.short.split(' ')[0]}</span>
            <span className="block">{profile.short.split(' ').slice(1).join(' ')}</span>
          </p>
        </div>
        {/* the girl rides on the panel's left edge, pushing it (in front of the name) */}
      </div>
      {/* she travels with the panel's edge (outside the panel so she isn't clipped) */}
      <div className="in-edge absolute bottom-[3vh] left-0 z-10 h-[78vh] -translate-x-[62%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/girl-full.webp" alt="" className="in-girl h-full w-auto origin-bottom select-none" draggable={false} />
      </div>
      <p className="absolute bottom-6 right-6 text-[11px] uppercase tracking-[0.1em] text-[#888]">Click to skip</p>
    </div>
  );
}
