'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { hero, profile } from '@/data/content';
import { heroProgress } from './BloomDeer';
import Clock from './Clock';

gsap.registerPlugin(ScrollTrigger);

const BloomDeer = dynamic(() => import('./BloomDeer'), { ssr: false });

/**
 * Seedwell-style hero: a headline over the blooming deer; scrolling dives the
 * camera into the blossom antlers while the mission statement sharpens out of a blur.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo('.h-in', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.08, delay: 0.2 });
      gsap.from('.h-canvas', { opacity: 0, scale: 0.96, duration: 2.2, ease: 'expo.out' });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => (heroProgress.current = self.progress),
        },
      });
      tl.fromTo('.h-title', { y: 0, opacity: 1 }, { y: -80, opacity: 0, duration: 0.3 }, 0)
        .fromTo('.h-mission', { opacity: 0, filter: 'blur(18px)', y: 30 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.35 }, 0.42)
        .to('.h-mission', { opacity: 0, filter: 'blur(10px)', y: -30, duration: 0.15 }, 0.85);
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_70%,#fbf8fd_0%,#efe8f6_55%,#e6ddf1_100%)]">
        <div className="h-canvas absolute inset-0">
          <BloomDeer className="!absolute inset-0" />
        </div>

        {/* headline — the name, big */}
        <div className="h-title pointer-events-none absolute inset-x-0 top-[11vh] z-10 text-center">
          <p className="h-in text-[11px] font-medium uppercase tracking-[0.14em] text-[#2a1d3a]/60">{hero.kicker}</p>
          <h1 className="h-in mt-2 text-[clamp(3.6rem,12vw,11rem)] font-medium leading-[0.88] tracking-[-0.055em] text-[#2a1d3a]">
            {profile.name}
          </h1>
          <p className="h-in mt-5 text-[clamp(1.1rem,2.2vw,1.75rem)] font-normal tracking-[-0.02em] text-[#2a1d3a]/80">
            {hero.headline[0]}{' '}
            <span className="relative inline-block">
              {hero.headline[1]}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#2a1d3a]/70" />
            </span>
          </p>
        </div>

        {/* mission — sharpens in as the camera dives into the blossoms */}
        <p className="h-mission pointer-events-none absolute left-6 top-[18vh] z-10 w-[min(560px,86vw)] text-[clamp(1.35rem,2.4vw,2.1rem)] md:left-16 font-normal leading-[1.25] tracking-[-0.02em] text-[#2a1d3a] opacity-0">
          {hero.mission}
        </p>

        {/* bguillaume-style footer line */}
        <div className="h-in absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-6 text-[11px] uppercase tracking-[0.06em] text-[#2a1d3a]/70 md:px-16">
          <span className="flex gap-5">
            <span className="hidden sm:inline">{profile.coords}</span>
            <span>{profile.location}</span>
            <Clock />
          </span>
          <span className="flex items-center gap-2">
            Scroll
            <span className="inline-block h-6 w-px animate-pulse bg-[#2a1d3a]/50" />
          </span>
        </div>
      </div>
    </section>
  );
}
