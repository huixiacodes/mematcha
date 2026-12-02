'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { hero, profile } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

function Chars({ text }: { text: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      {text.split('').map((c, i) => (
        <span key={i} className="hc inline-block will-change-transform">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hc', { yPercent: 110, duration: 1.4, stagger: 0.025 }, 0.15)
        .from('.h-photo', { yPercent: 18, opacity: 0, scale: 0.94, duration: 1.8 }, 0.25)
        .from('.h-fade', { y: 20, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.7);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.h-line1', { xPercent: -14, ease: 'none', scrollTrigger: st });
      gsap.to('.h-line2', { xPercent: 14, ease: 'none', scrollTrigger: st });
      gsap.to('.h-photo', { yPercent: 12, scale: 0.92, ease: 'none', scrollTrigger: st });
      gsap.to('.h-inner', { scale: 0.94, opacity: 0.4, ease: 'none', scrollTrigger: st });
    },
    { scope: root }
  );

  return (
    <section id="home" ref={root} className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden bg-paper">
      <div className="h-inner relative h-full w-full origin-bottom">
        {/* line 1 sits behind the photo, line 2 in front of it */}
        <h1 className="sr-only">
          {hero.headline.join(' ')} — {hero.sub}
        </h1>
        <div aria-hidden className="h-line1 absolute left-0 right-0 top-[19vh] z-0 text-center text-[clamp(3.6rem,12.5vw,13rem)] font-medium leading-[0.9] tracking-[-0.06em] text-ink md:pr-[14vw]">
          <Chars text={hero.headline[0]} />
        </div>
        <div aria-hidden className="h-line2 absolute left-0 right-0 top-[calc(19vh+clamp(3.2rem,11vw,11.5rem))] z-0 text-center text-[clamp(3.6rem,12.5vw,13rem)] font-medium leading-[0.9] tracking-[-0.06em] text-ink md:pl-[44vw]">
          <Chars text={hero.headline[1]} />
        </div>

        {/* cut-out portrait */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.cutout}
          alt={profile.name}
          className="h-photo absolute bottom-0 left-1/2 z-10 h-[78vh] max-h-[860px] w-auto -translate-x-[72%] select-none object-contain object-bottom "
          draggable={false}
        />

        <p className="h-fade absolute left-6 top-[calc(19vh+clamp(6.6rem,23vw,24rem))] z-20 max-w-[260px] text-[17px] leading-snug text-ink/80 md:left-10">
          {hero.sub}
        </p>

        <a
          href="#about"
          aria-label="Scroll down"
          className="h-fade absolute bottom-6 left-6 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-ink hover:text-white md:left-10"
        >
          ↓
        </a>
      </div>
    </section>
  );
}
