'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { contact, profile } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.from('.c-line', { yPercent: 100, duration: 1.3, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 65%' } });
      gsap.from('.c-photo', { scale: 0, rotate: -30, duration: 1.4, ease: 'back.out(1.6)', delay: 0.3, scrollTrigger: { trigger: root.current, start: 'top 65%' } });
      gsap.from('.c-mail', { y: 30, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.5, scrollTrigger: { trigger: root.current, start: 'top 65%' } });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center bg-plum px-6 pb-28 pt-24 text-white">
      <h2 className="relative text-center text-[clamp(3.6rem,12vw,12rem)] font-medium leading-[0.88] tracking-[-0.06em]">
        <span className="block overflow-hidden pb-[0.06em]">
          <span className="c-line block text-white/55">{contact.lines[0]}</span>
        </span>
        <span className="block overflow-hidden pb-[0.08em]">
          <span className="c-line block text-lilac-300">{contact.lines[1]}</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatar}
          alt=""
          className="c-photo absolute left-1/2 top-1/2 h-[0.95em] w-[0.95em] -translate-x-1/2 -translate-y-[58%] rounded-full object-cover object-[50%_25%] ring-4 ring-plum"
        />
      </h2>

      <div className="c-mail mt-14 text-center">
        <p className="text-[17px] text-white/50">{contact.prompt}</p>
        <a href={`mailto:${profile.email}`} className="group relative mt-2 inline-block text-[clamp(1.6rem,3.4vw,2.8rem)] tracking-[-0.04em]">
          {profile.email}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-lilac-300 transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
        </a>
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[15px] text-white/45 md:left-10 md:right-10">
        <span>©2026</span>
        <span className="flex gap-6">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:text-white">
              {l.label}
            </a>
          ))}
        </span>
      </div>
    </section>
  );
}
