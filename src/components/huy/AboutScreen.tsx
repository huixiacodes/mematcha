'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { aboutScreen } from '@/data/content';
import Head from './Head';

const ACCENT = '#7a3cff';

/** the About screen: big year behind an illustrated head, a speech bubble, and personal facts */
export default function AboutScreen({ visible }: { visible: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!visible || !root.current) return;
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(q('.ab-num'), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.1 }, 0)
      .fromTo(q('.ab-head'), { y: 60, opacity: 0, rotate: -4 }, { y: 0, opacity: 1, rotate: 0, duration: 1.3 }, 0.1)
      .fromTo(q('.ab-bubble'), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.8)' }, 0.5)
      .fromTo(q('.ab-line'), { yPercent: 100 }, { yPercent: 0, duration: 1, stagger: 0.05 }, 0.3);
    return () => {
      tl.kill();
    };
  }, [visible]);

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

      {/* head + bubble */}
      <div className="absolute left-1/2 top-[24vh] w-[min(430px,64vw)] -translate-x-1/2 md:left-[45%]">
        <Head className="ab-head relative z-10 w-full" />
        <div className="ab-bubble absolute -left-[78%] top-[2%] z-20 hidden origin-right bg-[#111] px-6 py-5 md:block">
          <p className="font-display max-w-[320px] text-[clamp(1.3rem,2.2vw,2.1rem)] uppercase leading-[1.08] text-[#ececec]">{aboutScreen.bubble}</p>
          <span className="absolute -right-3 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[12px] border-l-[14px] border-y-transparent border-l-[#111]" />
        </div>
      </div>

      {/* personal facts · and · statement — one column on the right */}
      <div className="font-display absolute bottom-6 right-6 top-[64px] z-10 flex w-[min(640px,42vw)] flex-col justify-between text-[clamp(1.2rem,2.25vw,2.3rem)] uppercase leading-[1.06] max-md:left-6 max-md:top-auto max-md:w-auto" style={{ color: ACCENT }}>
        <ul className="hidden md:block">
          {aboutScreen.facts.map((f) => (
            <li key={f} className="overflow-hidden">
              <span className="ab-line block">{f}</span>
            </li>
          ))}
        </ul>
        <p className="hidden overflow-hidden md:block">
          <span className="ab-line block">{aboutScreen.and}</span>
        </p>
        <p className="max-md:text-[1.5rem]">{aboutScreen.statement}</p>
      </div>

      <p className="absolute bottom-6 left-5 z-10 hidden text-[11px] text-[#666] md:block">Scroll to see work ↓</p>
    </div>
  );
}
