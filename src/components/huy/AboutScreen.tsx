'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { aboutScreen } from '@/data/content';
import HeadStage from './HeadStage';

const ACCENT = '#7a3cff';

/** the About screen: big year behind an illustrated head, a speech bubble, and personal facts */
export default function AboutScreen({ visible, ready }: { visible: boolean; ready: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!visible || !ready || !root.current) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(q('.ab-num'), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.1 }, 0)
      .fromTo(q('.hs-lean'), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3 }, 0.1)
      .fromTo(q('.ab-line'), { yPercent: 100 }, { yPercent: 0, duration: 1, stagger: 0.05 }, 0.3);
    return () => {
      tl.kill();
    };
  }, [visible, ready]);

  return (
    <div
      ref={root}
      aria-hidden={!visible}
      className={`absolute inset-0 z-20 bg-[#ececec] transition-[opacity,visibility] duration-700 ${visible ? 'visible opacity-100' : 'invisible opacity-0'}`}
    >
      {/* big year */}
      <span className="ab-num pointer-events-none absolute left-[2vw] top-[33vh] select-none text-[clamp(10rem,24vw,24rem)] font-semibold leading-none tracking-[-0.06em] text-white">
        {aboutScreen.year[0]}
      </span>
      <span className="ab-num pointer-events-none absolute right-[10vw] top-[33vh] hidden select-none text-[clamp(10rem,24vw,24rem)] font-semibold leading-none tracking-[-0.06em] text-white md:block">
        {aboutScreen.year[1]}
      </span>

      {/* head (click to open) */}
      <HeadStage active={visible} />

      {/* personal facts · and · statement — one column on the right */}
      <div
        className="font-display absolute bottom-6 right-6 top-[64px] z-10 flex w-[min(600px,37vw)] flex-col justify-between text-[clamp(1.2rem,2.25vw,2.3rem)] uppercase leading-[1.06] max-md:bottom-auto max-md:left-[96px] max-md:right-5 max-md:top-[84px] max-md:w-auto max-md:justify-start max-md:gap-3 max-md:text-[15px] max-md:leading-[1.12]"
        style={{ color: ACCENT }}
      >
        <ul>
          {aboutScreen.facts.map((f) => (
            <li key={f} className="overflow-hidden">
              <span className="ab-line block">{f}</span>
            </li>
          ))}
        </ul>
        <p className="hidden overflow-hidden md:block">
          <span className="ab-line block">{aboutScreen.and}</span>
        </p>
        <p className="max-md:normal-case max-md:text-[13px] max-md:leading-snug max-md:text-[#5a3bd0]">{aboutScreen.statement}</p>
      </div>

      <p className="absolute bottom-6 left-5 z-10 hidden text-[11px] text-[#666] md:block">Scroll to see work ↓</p>
    </div>
  );
}
