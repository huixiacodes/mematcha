'use client';
/* eslint-disable react-hooks/immutability -- `scroll` is a shared mutable store read every frame by the ribbon */

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { about, profile, projects } from '@/data/content';
import { scroll } from './scroll';
import Clock from './Clock';
import Intro from './Intro';

const Ribbon = dynamic(() => import('./Ribbon'), { ssr: false });

type Panel = 'about' | 'contact' | null;
const pad = (v: number) => String(v).padStart(2, '0');

export default function Experience() {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const idle = useRef<number | undefined>(undefined);

  // the ribbon spins in from the last project down to 01 when the intro ends
  useEffect(() => {
    scroll.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroll.current = scroll.target = n * 2 - 1;
  }, [n]);
  const finishIntro = useCallback(() => {
    setIntro(false);
    scroll.target = 0;
  }, []);

  // wheel / touch / keys drive the ribbon; it settles on the nearest card
  useEffect(() => {
    const settle = () => {
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => (scroll.target = Math.round(scroll.target)), 160);
    };
    const onWheel = (e: WheelEvent) => {
      if (panel) return;
      e.preventDefault();
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      scroll.target += Math.max(-1.2, Math.min(1.2, d * 0.0022));
      settle();
    };
    let ty = 0;
    const onTouchStart = (e: TouchEvent) => (ty = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (panel) return;
      const y = e.touches[0].clientY;
      scroll.target += (ty - y) * 0.008;
      ty = y;
      settle();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null);
      if (panel) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') scroll.target = Math.round(scroll.target) + 1;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') scroll.target = Math.round(scroll.target) - 1;
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [panel]);

  const goTo = (i: number) => {
    const cur = Math.round(scroll.target);
    const base = cur - (((cur % n) + n) % n);
    let next = base + i;
    if (next - cur > n / 2) next -= n;
    if (cur - next > n / 2) next += n;
    scroll.target = next;
  };

  const p = projects[active];
  const ITEM = 186;

  // fade the details when the active project changes
  const details = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (details.current) gsap.fromTo(details.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
  }, [active]);

  return (
    <main className="fixed inset-0 overflow-hidden bg-[#ececec] text-[#111]">
      <Ribbon projects={projects} onActive={setActive} />

      {/* ── left rail: vertical logo + photo ───────────────────── */}
      <div className="absolute left-4 top-5 z-10 flex gap-2 md:left-5">
        <p className="text-[26px] font-semibold leading-none tracking-[-0.03em] [writing-mode:vertical-rl] rotate-180">
          {profile.short}
          <sup className="text-[11px]">©</sup>
        </p>
        <div className="flex gap-1 text-[10px] leading-none [writing-mode:vertical-rl] rotate-180">
          <span>copyright 2026</span>
          <span className="opacity-70">
            {profile.city.toLowerCase()}, {profile.country}
          </span>
          <span className="mt-auto opacity-70">{profile.dial}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt={profile.name} className="ml-1 hidden h-[118px] w-[86px] border border-[#111] object-cover object-[50%_28%] grayscale transition duration-500 hover:grayscale-0 sm:block" />
      </div>

      {/* ── menu ───────────────────────────────────────────────── */}
      <nav className="absolute left-[200px] top-5 z-10 hidden md:block">
        <p className="text-[12px] text-[#555]">Menu</p>
        <ul className="mt-8 text-[22px] font-medium uppercase leading-[0.95] tracking-[-0.02em]">
          {(
            [
              ['work', null],
              ['about', 'about'],
              ['contact', 'contact'],
            ] as const
          ).map(([label, target]) => {
            const on = (panel ?? null) === target;
            return (
              <li key={label}>
                <button type="button" onClick={() => setPanel(target)} className="group flex items-center gap-3 uppercase">
                  <span className={`transition-all duration-300 ${on ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-6 group-hover:opacity-100'} overflow-hidden`}>→</span>
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── top line ───────────────────────────────────────────── */}
      <div className="absolute left-1/2 top-5 z-10 hidden -translate-x-[150%] items-center gap-2 text-[12px] lg:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[#7a3cff]" /> Available for work
      </div>
      <div className="absolute left-1/2 top-5 z-10 hidden text-[12px] leading-tight mix-blend-difference text-white md:block">
        <p>Working globally</p>
        <p className="opacity-70">
          {profile.city}, <Clock />
        </p>
      </div>
      <div className="absolute right-5 top-5 z-10 flex gap-3 text-[12px]">
        <span className="hidden text-[#666] sm:inline">For inquiries</span>
        <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
          {profile.email}
        </a>
      </div>

      {/* ── active project details (left, middle) ─────────────── */}
      <div ref={details} className="absolute left-5 top-[41%] z-10 hidden w-[430px] grid-cols-[52px_1fr_80px_1fr] gap-x-3 gap-y-10 text-[11px] leading-[1.3] lg:grid">
        <span className="text-[#666]">Role</span>
        <span>
          {p.role.map((r) => (
            <span key={r} className="block">
              {r}
            </span>
          ))}
        </span>
        <span className="text-[#666]">Launch</span>
        <span>{p.launch}</span>
        <span />
        <span />
        <span className="text-[#666]">Recognition</span>
        <span>
          {p.recognition.map((r) => (
            <span key={r} className="block">
              {r}
            </span>
          ))}
        </span>
      </div>

      {/* ── project list (right) ───────────────────────────────── */}
      <div className="pointer-events-none absolute right-[8%] top-0 z-10 hidden h-full w-[300px] md:block">
        <ul className="pointer-events-auto transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translateY(calc(50vh - ${(active + 0.5) * ITEM}px))` }}>
          {projects.map((proj, i) => (
            <li key={proj.name} style={{ height: ITEM }} className={`flex flex-col items-center justify-center text-center transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-25'}`}>
              <button type="button" onClick={() => goTo(i)} className="flex flex-col items-center">
                <span className="text-[11px] text-[#666]">{proj.category}</span>
                <span className="mt-1 text-[19px] font-medium uppercase tracking-[-0.01em]">{proj.name}</span>
                <span className="mt-2 h-px w-3 bg-current" />
                <span className="mt-3 max-w-[250px] text-[11px] leading-[1.35]">{proj.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {/* swatches */}
      <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 gap-0.5 md:flex">
        {p.swatches.map((c, i) => (
          <span key={i} className="h-3.5 w-3.5 border border-black/10" style={{ background: c }} />
        ))}
      </div>

      {/* ── counter + footer ──────────────────────────────────── */}
      <div className="absolute bottom-6 left-5 z-10 text-[11px] text-[#666]">Scroll</div>
      <div className="pointer-events-none absolute bottom-4 left-[38%] z-10 flex items-start gap-3 md:left-[200px]">
        <span className="mt-6 hidden text-[11px] text-[#666] md:block">Selected work</span>
        <span className="text-[clamp(6rem,11vw,10rem)] font-medium leading-[0.78] tracking-[-0.06em] text-white mix-blend-difference">{pad(active + 1)}</span>
        <span className="mt-1 text-[12px] text-white mix-blend-difference">/{pad(n)}</span>
      </div>
      <a href={profile.showreel.href || '#'} className="absolute bottom-5 right-5 z-10 flex items-center gap-2 text-[12px] underline underline-offset-2">
        {profile.showreel.label} <span className="no-underline">▶</span>
      </a>
      {p.href && (
        <a href={p.href} className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 rounded-full bg-[#111] px-4 py-2 text-[12px] text-white transition hover:bg-[#7a3cff] md:block">
          View project ↗
        </a>
      )}

      {/* mobile menu */}
      <div className="absolute left-5 top-[150px] z-10 flex gap-4 text-[13px] font-medium uppercase md:hidden">
        <button type="button" onClick={() => setPanel('about')}>About</button>
        <button type="button" onClick={() => setPanel('contact')}>Contact</button>
      </div>

      {/* ── about / contact panels ────────────────────────────── */}
      <div
        className={`absolute inset-0 z-40 transition-[opacity,visibility] duration-500 ${panel ? 'visible opacity-100' : 'invisible opacity-0'}`}
        onClick={() => setPanel(null)}
        role="presentation"
      >
        <div className="absolute inset-0 bg-[#ececec]/70 backdrop-blur-sm" />
        <section
          onClick={(e) => e.stopPropagation()}
          className={`absolute inset-y-0 left-0 flex w-full max-w-[720px] flex-col justify-between bg-[#111] p-8 text-[#ececec] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-12 ${panel ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <button type="button" onClick={() => setPanel(null)} className="self-end text-[12px] uppercase tracking-[0.1em] text-[#999] hover:text-white">
            Close ✕
          </button>
          {panel === 'about' && (
            <div>
              <p className="text-[12px] uppercase text-[#999]">About</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.4rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em]">{about.title}</h2>
              <p className="mt-3 text-[18px] text-[#bbb]">{about.intro}</p>
              <div className="mt-10 max-w-[520px] space-y-4 text-[15px] leading-relaxed">
                {about.body.map((b) => (
                  <p key={b}>{b}</p>
                ))}
              </div>
              <ul className="mt-10 flex flex-wrap gap-2">
                {about.focus.map((f) => (
                  <li key={f} className="rounded-full border border-white/20 px-4 py-1.5 text-[12px] uppercase">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {panel === 'contact' && (
            <div>
              <p className="text-[12px] uppercase text-[#999]">Contact</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.4rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em]">Let&apos;s work together</h2>
              <a href={`mailto:${profile.email}`} className="mt-10 block text-[clamp(1.4rem,3vw,2.4rem)] text-[#b99cff] underline underline-offset-4">
                {profile.email}
              </a>
              <ul className="mt-8 flex gap-6 text-[14px]">
                {profile.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-[#b99cff]">
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-[11px] text-[#777]">
            © 2026 {profile.name} · {profile.city}
          </p>
        </section>
      </div>

      {intro && <Intro onDone={finishIntro} />}
    </main>
  );
}
