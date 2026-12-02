'use client';
/* eslint-disable react-hooks/immutability -- `scroll` is a shared mutable store read every frame by the ribbon */

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { experience, profile, projects } from '@/data/content';
import { scroll } from './scroll';
import Clock from './Clock';
import Intro from './Intro';
import AboutScreen from './AboutScreen';
import RailCard from './RailCard';

const Ribbon = dynamic(() => import('./Ribbon'), { ssr: false });

type Panel = 'contact' | 'experience' | null;
type View = 'about' | 'work';
const pad = (v: number) => String(v).padStart(2, '0');

export default function Experience() {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(true);
  const [introRun, setIntroRun] = useState(0);
  const replayIntro = () => {
    setPanel(null);
    setView('about');
    setIntroRun((n) => n + 1);
    setIntro(true);
  };
  const [panel, setPanel] = useState<Panel>(null);
  const [view, setView] = useState<View>('about');
  const spun = useRef(false);
  const showWork = useCallback(() => {
    setView('work');
    if (!spun.current) {
      spun.current = true;
      scroll.target = 0; // the ribbon spins in to 01 the first time
    }
  }, []);
  const navigate = (to: 'work' | 'about' | 'experience' | 'contact') => {
    if (to === 'contact' || to === 'experience') return setPanel(to);
    setPanel(null);
    if (to === 'work') showWork();
    else setView('about');
  };
  // audio: a small playlist (shuffled start, auto-advances, "next" button)
  const tracks = profile.playlist;
  const [audioOn, setAudioOn] = useState(false);
  const [track, setTrack] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const play = (i: number) => {
    if (!tracks.length) return;
    const a = (audio.current ??= Object.assign(new Audio(), { volume: 0.6 }));
    a.onended = () => play((i + 1) % tracks.length);
    a.src = tracks[i].src;
    a.play().catch(() => {});
    setTrack(i);
  };
  const spotifyEmbed = profile.spotify
    ? profile.spotify.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0] + '?utm_source=generator&theme=0'
    : '';
  // Spotify: once opened the player stays mounted (so music keeps playing); the label only shows/hides it
  const [playerOpen, setPlayerOpen] = useState(false);
  const toggleAudio = () => {
    if (spotifyEmbed) {
      if (!audioOn) {
        setAudioOn(true);
        setPlayerOpen(true);
      } else setPlayerOpen((v) => !v);
      return;
    }
    if (audioOn) audio.current?.pause();
    else if (tracks.length) {
      if (audio.current?.src) audio.current.play().catch(() => {});
      else play(Math.floor(Math.random() * tracks.length));
    }
    setAudioOn((v) => !v);
  };
  const nextTrack = () => tracks.length && play((track + 1) % tracks.length);
  useEffect(() => () => audio.current?.pause(), []);
  const idle = useRef<number | undefined>(undefined);

  // the ribbon spins in from the last project down to 01 when the intro ends
  useEffect(() => {
    scroll.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroll.current = scroll.target = n * 2 - 1;
  }, [n]);
  const finishIntro = useCallback(() => setIntro(false), []);

  // wheel / touch / keys drive the ribbon; it settles on the nearest card
  useEffect(() => {
    const settle = () => {
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => (scroll.target = Math.round(scroll.target)), 160);
    };
    const onWheel = (e: WheelEvent) => {
      if (panel) return;
      if ((e.target as Element | null)?.closest?.('[data-own-scroll]')) return; // let story cards scroll
      e.preventDefault();
      if (view === 'about') {
        if (e.deltaY > 30) showWork();
        return;
      }
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      scroll.target += Math.max(-1.2, Math.min(1.2, d * 0.0022));
      settle();
    };
    let ty = 0;
    const onTouchStart = (e: TouchEvent) => (ty = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (panel) return;
      const y = e.touches[0].clientY;
      if (view === 'about') {
        if (ty - y > 40) showWork();
        return;
      }
      scroll.target += (ty - y) * 0.008;
      ty = y;
      settle();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null);
      if (panel) return;
      if (view === 'about') {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') showWork();
        return;
      }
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
  }, [panel, view, showWork]);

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

      {/* ── left rail: vertical logo + sketched card (turns while scrolling) */}
      <RailCard />

      {/* ── menu ───────────────────────────────────────────────── */}
      <nav className="absolute left-[200px] top-5 z-30 hidden md:block">
        <button type="button" onClick={replayIntro} title="Replay intro" className="text-[12px] text-[#555] hover:text-[#111]">
          Menu
        </button>
        <ul className="mt-8 text-[22px] font-medium uppercase leading-[0.95] tracking-[-0.02em]">
          {(
            [
              'work',
              'about',
              'experience',
              'contact',
            ] as const
          ).map((label) => {
            const on = panel ? label === panel : label === view;
            return (
              <li key={label}>
                <button type="button" onClick={() => navigate(label)} className="group flex items-center gap-3 uppercase">
                  <span className={`transition-all duration-300 ${on ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-6 group-hover:opacity-100'} overflow-hidden`}>→</span>
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── top line ───────────────────────────────────────────── */}
      <div className="absolute left-[39%] top-5 z-30 hidden items-center gap-1.5 text-[12px] md:flex">
        <button type="button" onClick={toggleAudio} className="flex items-center gap-1.5">
          <span className="text-[#666]">Audio</span>
          <span className="font-medium">{audioOn ? 'On' : 'Off'}</span>
          {audioOn ? (
            <span className="flex h-3 items-end gap-[2px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="eq w-[2px] bg-[#111]" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
          ) : (
            <span>—</span>
          )}
        </button>
        {audioOn && spotifyEmbed && (
          <>
            <button type="button" onClick={() => setPlayerOpen((v) => !v)} className="text-[#666] hover:text-[#111]">
              {playerOpen ? 'Hide ▴' : 'Show ▾'}
            </button>
            <div
              className={`absolute left-0 top-7 w-[320px] transition-[opacity,transform] duration-300 ${
                playerOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              }`}
              aria-hidden={!playerOpen}
            >
              <div className="overflow-hidden rounded-[12px] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)]">
                <iframe
                  title="Evelyn's Spotify playlist"
                  src={spotifyEmbed}
                  width="100%"
                  height="152"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  className="block border-0"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setAudioOn(false);
                  setPlayerOpen(false);
                }}
                className="mt-1.5 text-[11px] text-[#666] hover:text-[#111]"
              >
                Turn audio off ✕
              </button>
            </div>
          </>
        )}
        {audioOn && !spotifyEmbed && tracks.length > 0 && (
          <span className="flex max-w-[150px] items-center gap-1.5 text-[#666]">
            <span className="truncate">{tracks[track].title}</span>
            {tracks.length > 1 && (
              <button type="button" onClick={nextTrack} aria-label="Next song" className="text-[#111] hover:opacity-60">
                ›
              </button>
            )}
          </span>
        )}
      </div>
      <div className="absolute left-1/2 top-5 z-30 hidden text-[12px] leading-tight md:block">
        <p>Working globally</p>
        <p className="opacity-70">
          {profile.city}, <Clock />
        </p>
      </div>
      <div className="absolute right-5 top-5 z-30 flex items-center gap-3 rounded-full bg-[#ececec]/80 pl-2 text-[12px]">
        <span className="hidden items-center gap-1.5 lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7a3cff]" /> Available for work ·
        </span>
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
        <span className={p.launch ? 'text-[#666]' : 'invisible'}>Launch</span>
        <span>{p.launch}</span>
        <span />
        <span />
        <span className={p.recognition.length ? 'text-[#666]' : 'invisible'}>Recognition</span>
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
      <div className="absolute right-5 top-14 z-30 flex gap-4 text-[13px] font-medium uppercase md:hidden">
        <button type="button" onClick={() => (view === 'about' ? showWork() : setView('about'))}>{view === 'about' ? 'Work' : 'About'}</button>
        <button type="button" onClick={() => setPanel('experience')}>Experience</button>
        <button type="button" onClick={() => setPanel('contact')}>Contact</button>
      </div>

      {/* ── about / contact panels ────────────────────────────── */}
      <div
        className={`absolute inset-0 z-[45] transition-[opacity,visibility] duration-500 ${panel ? 'visible opacity-100' : 'invisible opacity-0'}`}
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
          {panel === 'experience' && (
            <div data-own-scroll className="-mr-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-4">
              <p className="text-[12px] uppercase text-[#999]">Experience</p>
              <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.4rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em]">What I&apos;ve been up to</h2>

              <ol className="mt-10 border-t border-white/15">
                {experience.timeline.map((e) => (
                  <li key={e.title} className="grid gap-x-8 gap-y-1 border-b border-white/15 py-5 md:grid-cols-[150px_1fr]">
                    <span className="text-[12px] uppercase text-[#999]">{e.when}</span>
                    <div>
                      <p className="text-[19px] font-medium leading-tight">{e.title}</p>
                      <p className="mt-1 text-[13px] text-[#b99cff]">{e.org}</p>
                      {e.text && <p className="mt-3 max-w-[460px] text-[13px] leading-relaxed text-[#bbb]">{e.text}</p>}
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-10 text-[12px] uppercase text-[#999]">Awards</p>
              <ul className="mt-3 border-t border-white/15">
                {experience.awards.map((a) => (
                  <li key={a.title} className="grid gap-x-8 border-b border-white/15 py-4 md:grid-cols-[150px_1fr]">
                    <span className="text-[12px] uppercase text-[#999]">{a.when}</span>
                    <p className="text-[15px]">
                      <span className="font-medium">{a.title}</span> <span className="text-[#999]">· {a.org}</span>
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-[12px] uppercase text-[#999]">Skills</p>
              <div className="mt-3 space-y-4">
                {experience.skills.map((g) => (
                  <div key={g.group} className="grid gap-x-8 gap-y-2 md:grid-cols-[150px_1fr]">
                    <span className="pt-1 text-[12px] uppercase text-[#999]">{g.group}</span>
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <li key={it} className="rounded-full border border-white/20 px-3 py-1 text-[12px]">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {experience.cv && (
                <a href={experience.cv} target="_blank" rel="noreferrer" className="mt-10 inline-block rounded-full bg-[#ececec] px-5 py-2.5 text-[13px] font-medium text-[#111] hover:bg-[#b99cff]">
                  Download CV ↓
                </a>
              )}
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

      <AboutScreen visible={view === 'about'} ready={!intro} />

      {intro && <Intro key={introRun} onDone={finishIntro} />}
    </main>
  );
}
