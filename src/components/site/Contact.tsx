'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { contact, profile } from '@/data/content';
import Clock from '../Clock';
import Reveal from './Reveal';

/** chunky pill slider — drag the knob to the end (or press it) to reveal the email */
function RevealEmail() {
  const track = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number } | null>(null);
  const [open, setOpen] = useState(false);

  const max = () => track.current!.clientWidth - knob.current!.offsetWidth - 16;
  const finish = () => {
    gsap.to(knob.current, { x: max(), duration: 0.5, ease: 'power3.out' });
    setOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-[1000px] rounded-full border border-[#dedede] bg-[#e9e9e9] p-2.5">
      <div ref={track} className="relative flex h-[200px] items-center rounded-full border border-[#dcdcdc] bg-[#f2f2f2] p-2 md:h-[220px]">
        <button
          ref={knob}
          type="button"
          aria-label="Reveal email address"
          onClick={() => !open && finish()}
          onPointerDown={(e) => {
            if (open) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            start.current = { x: e.clientX - Number(gsap.getProperty(knob.current, 'x')) };
          }}
          onPointerMove={(e) => {
            if (!start.current) return;
            gsap.set(knob.current, { x: Math.min(max(), Math.max(0, e.clientX - start.current.x)) });
          }}
          onPointerUp={() => {
            if (!start.current) return;
            start.current = null;
            if (Number(gsap.getProperty(knob.current, 'x')) > max() * 0.6) finish();
            else gsap.to(knob.current, { x: 0, duration: 0.6, ease: 'elastic.out(1,0.6)' });
          }}
          className="relative z-10 flex aspect-square h-full touch-none items-center justify-center rounded-full border border-[#d4d4d4] bg-[radial-gradient(circle_at_50%_35%,#ededed,#e2e2e2)] text-[28px] text-mute shadow-[0_10px_24px_-14px_rgba(0,0,0,0.3)]"
        >
          {open ? '✓' : '→'}
        </button>
        <div className="absolute inset-0 flex items-center pl-[calc(min(220px,25%)+1.5rem)] pr-8">
          {open ? (
            <a href={`mailto:${profile.email}`} className="text-[clamp(1.1rem,2.6vw,2.2rem)] tracking-[-0.02em] underline-offset-4 hover:underline">
              {profile.email}
            </a>
          ) : (
            <span className="text-[14px] leading-tight text-mute">
              Reveal
              <br />
              email address
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const words = [...contact.words, ...contact.words];
  return (
    <Reveal id="contact" className="relative overflow-hidden bg-white px-6 pb-10 pt-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="rv text-[14px] text-mute">{contact.label}</p>
          <h2 className="rv mt-4 text-[clamp(2rem,3.6vw,2.9rem)] font-normal tracking-[-0.02em]">{contact.heading}</h2>
        </div>
        <span className="rv flex items-center gap-2.5 rounded-full border border-[#dedede] px-5 py-2.5 text-[14px]">
          <span className="h-2 w-2 rounded-full bg-[#1f9d6b]" /> Available for work
        </span>
      </div>

      <div className="relative mt-16 py-10">
        <div aria-hidden className="pointer-events-none absolute inset-x-[-2.5rem] top-0 select-none">
          <div className="marquee" style={{ ['--marquee-duration' as string]: '40s' }}>
            {words.map((w, i) => (
              <span key={i} className="px-10 text-[clamp(6rem,16vw,15rem)] font-medium leading-none tracking-[-0.04em] text-[#f1f1f1]">
                {w}
              </span>
            ))}
          </div>
        </div>
        <div className="rv relative pt-[clamp(3rem,7vw,6rem)]">
          <RevealEmail />
        </div>
      </div>

      <footer className="mt-24 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[13px] text-mute">
        <span>© 2026 {profile.name}</span>
        <span className="flex gap-6">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </span>
        <span>
          {profile.location} · <Clock />
        </span>
      </footer>
    </Reveal>
  );
}
