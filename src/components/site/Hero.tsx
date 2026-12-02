'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero, profile } from '@/data/content';
import { LineIcon } from './Icons';
import Portrait from './Portrait';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.from('.hx', { y: 24, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.06, delay: 0.1 });
      gsap.from('.hx-oval', { scale: 0.92, opacity: 0, duration: 1.6, ease: 'expo.out' });
    },
    { scope: root }
  );

  const words = [...hero.marquee, ...hero.marquee];

  return (
    <section ref={root} id="top" className="grid-paper relative flex h-[100svh] min-h-[680px] flex-col overflow-hidden">
      {/* top bar */}
      <header className="hx relative z-20 flex items-start justify-between px-6 pt-6">
        <div className="leading-tight">
          <p className="text-[17px] font-medium">{profile.name}</p>
          <p className="text-[13px] text-mute">{profile.tagline}</p>
        </div>
        <nav className="flex items-center gap-2 text-[14px] font-medium sm:gap-8">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hidden hover:opacity-60 sm:inline">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition hover:shadow-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1f9d6b] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1f9d6b]" />
            </span>
            Available for work
          </a>
        </nav>
      </header>

      {/* giant grey words gliding behind the portrait */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none">
        <div className="marquee" style={{ ['--marquee-duration' as string]: '70s' }}>
          {words.map((w, i) => (
            <span key={i} className="relative px-12 text-[clamp(5rem,13vw,12rem)] font-bold leading-none tracking-[-0.04em] text-[#d9d9d9]">
              {w}
              <span className="absolute -top-2 right-6 text-[13px] font-normal tracking-normal text-[#c4c4c4]">
                {String((i % hero.marquee.length) + 1).padStart(2, '0')}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* oval portrait */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-6 pb-4 pt-6">
        <div className="hx-oval h-[min(74vh,680px)]">
          <Portrait />
        </div>
      </div>

      {/* bottom bar */}
      <div className="hx relative z-20 flex flex-col gap-6 px-6 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-[480px] items-start gap-4">
          <a href="#about" aria-label="Scroll down" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition hover:translate-y-0.5">
            ↓
          </a>
          <p className="text-[14px] leading-snug">{hero.bio}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[44px] font-light leading-none tracking-[-0.04em]">{hero.stat.value}</span>
            <span className="text-[12px] leading-tight">
              {hero.stat.label[0]}
              <br />
              {hero.stat.label[1]}
            </span>
          </div>
          {hero.pillars.map((p) => (
            <div key={p.title} className="flex items-center gap-3">
              <LineIcon name={p.icon} className="h-10 w-10 text-ink" />
              <span className="text-[12px] leading-tight">
                {p.title}
                <br />
                <span className="text-mute">{p.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
