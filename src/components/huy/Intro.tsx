'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '@/data/content';
import Girl from './Girl';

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
      // the panel slides in from the right; the name inside counter-slides so it stays put on screen
      tl.set('.in-panel', { xPercent: 100 })
        .set('.in-name-wrap', { xPercent: -100 })
        .to('.in-panel', { xPercent: 30, duration: 1.1, ease: 'power2.out' }, 0.5)
        .to('.in-name-wrap', { xPercent: -30, duration: 1.1, ease: 'power2.out' }, 0.5)
        .to('.in-panel', { xPercent: 0, duration: 1.6, ease: 'power1.inOut' }, '>-0.05')
        .to('.in-name-wrap', { xPercent: 0, duration: 1.6, ease: 'power1.inOut' }, '<')
        .to('.in-girl', { x: '-22vw', opacity: 0, duration: 0.6, ease: 'power2.in' }, '>-0.2')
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
        <div className="in-girl absolute bottom-[8vh] left-0 z-10 h-[46vh] w-auto -translate-x-[14%]">
          <Girl className="girl-walk h-full w-auto" />
        </div>
      </div>
      <p className="absolute bottom-6 right-6 text-[11px] uppercase tracking-[0.1em] text-[#888]">Click to skip</p>
    </div>
  );
}
