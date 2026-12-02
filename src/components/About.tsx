'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { about } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.from('.a-label', { y: 20, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.a-label', start: 'top 85%' } });
      gsap.from('.a-word', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.a-head', start: 'top 85%' } });
      if (reduce) return;
      // the reel pill grows as it scrolls into view
      gsap.fromTo('.a-reel', { width: '58%', height: '42vh' }, { width: '94%', height: '82vh', ease: 'none', scrollTrigger: { trigger: '.a-reel-wrap', start: 'top 85%', end: 'center 55%', scrub: true } });
      gsap.fromTo('.a-reel-text', { scale: 0.8 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.a-reel-wrap', start: 'top 85%', end: 'center 55%', scrub: true } });
      // statement words light up one by one
      gsap.fromTo('.a-sw', { opacity: 0.18 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.a-statement', start: 'top 80%', end: 'bottom 50%', scrub: true } });
    },
    { scope: root }
  );

  const words = about.statement.split(' ');

  return (
    <section id="about" ref={root} className="relative z-10 rounded-t-[40px] bg-plum pb-32 pt-[22vh] text-white md:rounded-t-[56px]">
      <p className="a-label text-center text-[17px] text-white/55">
        {about.label[0]}
        <span className="text-lilac-300">{about.label[1]}</span>
      </p>
      <h2 className="a-head mx-auto mt-8 max-w-[900px] px-6 text-center text-[clamp(2.6rem,6vw,5.4rem)] font-medium leading-[1] tracking-[-0.05em]">
        {about.headline.split(' ').map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <span className="a-word inline-block">{w}&nbsp;</span>
          </span>
        ))}
      </h2>

      {/* rounded reel */}
      <div className="a-reel-wrap mt-20 flex justify-center">
        <div className="a-reel group relative h-[82vh] w-[94%] overflow-hidden rounded-full">
          {about.reel ? (
            <video src={about.reel} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <div className="aurora absolute inset-0" />
          )}
          <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />
          <p className="a-reel-text absolute inset-0 flex items-center justify-center whitespace-nowrap text-[clamp(3.5rem,14vw,14rem)] font-medium tracking-[-0.06em] text-white/90">
            PLAY REEL
          </p>
          {!about.reel && (
            <p className="absolute bottom-[12%] left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-[13px] text-white/80 backdrop-blur">
              Your showreel goes here
            </p>
          )}
        </div>
      </div>

      {/* statement */}
      <p className="a-statement mx-auto mt-32 max-w-[880px] px-6 text-center text-[clamp(2rem,4.2vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.045em]">
        {words.map((w, i) => {
          const hi = w.startsWith('*');
          return (
            <span key={i} className={`a-sw ${hi ? 'text-lilac-300' : ''}`}>
              {w.replace(/\*/g, '')}{' '}
            </span>
          );
        })}
      </p>
    </section>
  );
}
