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

      // flip-book of 7 drawn poses (like the reference's frame animation)
      const frames = gsap.utils.toArray<HTMLElement>('.in-frame');
      const show = (n: number) => frames.forEach((f, i) => (f.style.visibility = i === n - 1 ? 'visible' : 'hidden'));
      show(1);
      const strain = gsap.to('.in-frames', { x: 1.5, duration: 0.06, ease: 'none', yoyo: true, repeat: -1, paused: true });

      // pose order + timing: lean in, sink, deepest push, strain (4↔5), rise, final shove
      const seq: [number, number][] = [
        [1, 0.5], [2, 0.85], [3, 1.15], [4, 1.45], [5, 1.75], [4, 2.0], [5, 2.25], [4, 2.5], [5, 2.75], [6, 3.0], [7, 3.25],
      ];

      const tl = gsap.timeline({ onComplete: onDone });
      tl.set('.in-black', { x: 0 }).set(girl, { x: 0 });
      seq.forEach(([n, t]) => tl.call(() => show(n), [], t));
      tl.call(() => strain.play(), [], 1.4)
        .call(() => strain.pause(), [], 3.0)
        // the push: panel + girl travel together
        .to('.in-black', { x: vw * 0.82, duration: 2.6, ease: 'power1.inOut' }, 0.6)
        .to(girl, { x: vw * 0.82, duration: 2.6, ease: 'power1.inOut' }, 0.6)
        // final shove: both slide off-screen together
        .to(['.in-black', girl], { x: vw + gw + 60, duration: 0.6, ease: 'power2.in' }, 3.3)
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
      <div className="in-girl absolute bottom-[3vh] right-full aspect-[978/798] h-[70vh]">
        <div className="in-frames relative h-full w-full">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/art/push-${n}.webp`} alt="" className="in-frame invisible absolute inset-0 h-full w-full select-none" draggable={false} />
          ))}
        </div>
      </div>
      <p className="absolute bottom-6 right-6 z-10 text-[11px] uppercase tracking-[0.1em] text-[#888] mix-blend-difference">Click to skip</p>
    </div>
  );
}
