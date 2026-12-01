"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";
import { projects, type Project } from "@/data/content";
import { Star } from "./Sparkles";

gsap.registerPlugin(ScrollTrigger);

const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

/* ── Album cover art: each project is a tiny landscape painting ── */
const HILLS = [
  ["M0 300 C80 250 160 240 240 262 C300 278 360 250 400 236 L400 400 L0 400Z", "M0 340 C120 310 260 318 400 300 L400 400 L0 400Z"],
  ["M0 280 C60 230 120 214 200 240 C280 266 340 250 400 226 L400 400 L0 400Z", "M0 330 C140 300 260 330 400 312 L400 400 L0 400Z"],
  ["M0 260 L60 226 L110 246 L170 200 L230 238 L290 210 L350 240 L400 222 L400 400 L0 400Z", "M0 320 C130 296 270 300 400 330 L400 400 L0 400Z"],
  ["M0 290 C100 260 200 270 280 250 C330 238 370 244 400 250 L400 400 L0 400Z", "M0 336 C120 320 260 312 400 326 L400 400 L0 400Z"],
];

function Cover({ p, i, big = false }: { p: Project; i: number; big?: boolean }) {
  const [sky, glow, hill] = p.colors;
  const [far, near] = HILLS[i % HILLS.length];
  const id = `c${i}${big ? "b" : ""}`;
  return (
    <div className="cover-art absolute inset-0 overflow-hidden rounded-[inherit] bg-[#f3efe9]">
      {p.cover ? (
        <img src={p.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={sky} />
                <stop offset=".62" stopColor={glow} />
                <stop offset="1" stopColor={glow} />
              </linearGradient>
            </defs>
            <rect width="400" height="400" fill={`url(#${id}s)`} />
            <circle cx={i % 2 ? 110 : 290} cy={i === 3 ? 90 : 120} r="70" fill="#fffaf0" opacity=".35" />
            <circle cx={i % 2 ? 110 : 290} cy={i === 3 ? 90 : 120} r="18" fill="#fbf5e4" />
            <path d={far} fill={hill} opacity=".55" />
            <path d={near} fill={hill} />
            {i === 0 && <g fill="#fbfaf4" opacity=".9">{[40, 90, 150, 210, 260, 320, 360, 120, 300].map((x, k) => <circle key={k} cx={x} cy={350 + (k % 3) * 14} r={2 + (k % 3)} />)}</g>}
          </svg>
          <Star size={big ? 14 : 10} className="sparkle absolute left-[16%] top-[14%] text-white drop-shadow-[0_0_6px_#fff]" />
          <Star size={big ? 10 : 8} className="sparkle absolute left-[52%] top-[26%] text-white drop-shadow-[0_0_6px_#fff] [animation-delay:1.2s]" />
          <div className="absolute inset-x-[8%] bottom-[8%] text-white">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/85">
              Vol. {String(i + 1).padStart(2, "0")} — {p.year}
            </p>
            <p className={`mt-1 font-serif italic leading-[0.9] drop-shadow-[0_2px_12px_rgba(40,50,80,0.35)] ${big ? "text-6xl" : "text-5xl"}`}>{p.title}</p>
          </div>
        </>
      )}
      {/* grain + sheen */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.25] mix-blend-multiply [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22><feTurbulence baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.5%22/></svg>')]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.45)_48%,transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
    </div>
  );
}

function Vinyl({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`vinyl-disc absolute aspect-square rounded-full ${className}`}>
      <div
        className="absolute inset-[33%] flex items-center justify-center rounded-full text-2xl"
        style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}
      >
        <span className="absolute h-2 w-2 rounded-full bg-bg" />
      </div>
    </div>
  );
}

/* ── One record in the crate ─────────────────────────────────── */
function Record({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const root = useRef<HTMLButtonElement>(null);

  const { contextSafe } = useGSAP({ scope: root });

  const enter = contextSafe(() => {
    gsap.to(".disc-wrap", { xPercent: 42, duration: 0.8, ease: "expo.out" });
    gsap.to(".vinyl-disc", { rotate: "+=200", duration: 1.6, ease: "power2.out" });
  });
  const leave = contextSafe(() => {
    gsap.to(".disc-wrap", { xPercent: 0, duration: 0.7, ease: "expo.inOut" });
    gsap.to(".sleeve", { rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1,0.5)" });
  });
  const move = contextSafe((e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(".sleeve", { rotateY: x * 14, rotateX: -y * 14, duration: 0.5, ease: "power3" });
  });

  return (
    <button
      ref={root}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={move}
      onFocus={enter}
      onBlur={leave}
      onClick={onOpen}
      data-cursor="play ▶"
      aria-label={`Open ${p.title}`}
      className="record group relative w-[72vw] shrink-0 snap-center text-left sm:w-[46vw] md:w-[30vw] lg:w-[26vw]"
      style={{ perspective: "1000px" }}
    >
      <div className="relative aspect-square">
        <div className="disc-wrap absolute inset-[4%]">
          <Vinyl p={p} className="inset-0" />
        </div>
        <div className="sleeve relative h-full w-full rounded-2xl shadow-[0_30px_60px_-20px_rgba(38,49,74,0.4)] [transform-style:preserve-3d]">
          <Cover p={p} i={i} />
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-3 pr-2">
        <div>
          <p className="text-lg font-semibold">{p.title}</p>
          <p className="mt-1 text-sm text-muted">{p.tags.join(" · ")}</p>
        </div>
        <span className="mt-1 rounded-full bg-white/80 px-3 py-1 text-xs font-medium shadow-sm transition group-hover:bg-ink group-hover:text-white">
          ▶ play
        </span>
      </div>
    </button>
  );
}

/* ── Liner notes modal ───────────────────────────────────────── */
function LinerNotes({ p, i, onClose }: { p: Project; i: number; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".ln-backdrop", { opacity: 0, duration: 0.4 });
      gsap.from(".ln-panel", { y: 80, scale: 0.92, opacity: 0, duration: 0.9, ease: "expo.out" });
      gsap.from(".ln-disc", { xPercent: -60, rotate: -180, opacity: 0, duration: 1.4, ease: "expo.out", delay: 0.15 });
      gsap.from(".ln-item", { y: 20, opacity: 0, stagger: 0.07, duration: 0.7, ease: "expo.out", delay: 0.3 });
    },
    { scope: root }
  );

  useEffect(() => {
    lenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div ref={root} role="dialog" aria-modal aria-label={`${p.title} details`} className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="ln-backdrop absolute inset-0 bg-white/40 backdrop-blur-md" onClick={onClose} />
      <div className="ln-panel glass glass-liquid relative grid max-h-[90vh] w-full max-w-4xl gap-8 overflow-y-auto rounded-[2rem] p-5 md:grid-cols-[1fr_1.1fr] md:p-8" data-lenis-prevent>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-lg hover:bg-ink hover:text-white"
        >
          ✕
        </button>

        <div className="relative aspect-square">
          <div className="ln-disc absolute inset-[6%] translate-x-[9%]">
            <Vinyl p={p} className="spin-slow inset-0" />
          </div>
          <div className="relative h-full w-full rounded-2xl shadow-[0_30px_60px_-20px_rgba(38,49,74,0.4)]">
            <Cover p={p} i={i} big />
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:pl-4">
          <p className="ln-item text-xs uppercase tracking-[0.3em] text-muted">Liner notes · Vol. {String(i + 1).padStart(2, "0")}</p>
          <h3 className="ln-item mt-2 font-serif text-5xl">{p.title}</h3>
          <p className="ln-item mt-4 text-ink/75">{p.description}</p>

          <p className="ln-item mt-6 text-xs uppercase tracking-[0.3em] text-muted">Tracklist</p>
          <ol className="mt-2 divide-y divide-ink/10">
            {p.features.map((f, k) => (
              <li key={f} className="ln-item flex items-center gap-4 py-2.5">
                <span className="w-6 font-serif text-lg italic text-accent">{k + 1}</span>
                <span className="flex-1">{f}</span>
                <span className="text-xs text-muted">♪</span>
              </li>
            ))}
          </ol>

          <ul className="ln-item mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                {t}
              </li>
            ))}
          </ul>

          <div className="ln-item mt-auto flex gap-3 pt-6">
            {p.href && (
              <a href={p.href} className="rounded-full bg-ink px-5 py-2.5 text-sm text-white hover:bg-accent">
                Live site ↗
              </a>
            )}
            {p.repo && (
              <a href={p.repo} className="rounded-full bg-white/80 px-5 py-2.5 text-sm hover:bg-white">
                Source code ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────── */
export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.from(".record", {
        y: 80,
        opacity: 0,
        rotate: (k) => (k % 2 ? 4 : -4),
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: section.current, start: "top 70%" },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const distance = () => t.scrollWidth - window.innerWidth;
        const skew = gsap.quickTo(".record", "skewX", { duration: 0.5, ease: "power3" });
        gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.3}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(progress.current, { scaleX: self.progress });
              skew(gsap.utils.clamp(-8, 8, self.getVelocity() / -300));
            },
            onScrubComplete: () => skew(0),
          },
        });
        gsap.to(".bg-word", {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section id="projects" ref={section} className="relative overflow-hidden py-24 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <p
        aria-hidden
        className="bg-word pointer-events-none absolute left-0 top-1/2 -z-0 -translate-y-1/2 whitespace-nowrap font-serif text-[22vw] italic leading-none text-transparent [-webkit-text-stroke:1.2px_rgba(169,196,223,0.6)]"
      >
        selected work · selected work
      </p>

      <div className="relative mx-auto mb-12 flex w-full max-w-6xl items-end justify-between gap-6 px-6">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-muted">
            <span className="font-serif text-base italic normal-case tracking-normal text-accent">02</span>
            <span className="h-px w-10 bg-ink/20" />
            The record crate
          </p>
          <h2 className="font-serif text-5xl md:text-7xl">
            Things I&apos;ve <span className="italic text-gradient">made</span>
          </h2>
        </div>
        <p className="hidden max-w-xs text-muted md:block">Hover a record to pull it out, click to read the liner notes ♪</p>
      </div>

      <div
        ref={track}
        className="relative flex snap-x snap-mandatory gap-[6vw] overflow-x-auto px-6 pt-2 pb-8 [scrollbar-width:none] md:snap-none md:overflow-visible md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-[14vw]"
      >
        {projects.map((p, i) => (
          <Record key={p.title} p={p} i={i} onOpen={() => setOpen(i)} />
        ))}
      </div>

      <div className="relative mx-auto mt-4 hidden w-full max-w-6xl items-center gap-4 px-6 md:flex">
        <span className="text-xs text-muted">A-side</span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
          <div ref={progress} className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-baby-blue via-lilac to-blush" />
        </div>
        <span className="text-xs text-muted">B-side</span>
      </div>

      {open !== null && <LinerNotes p={projects[open]} i={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
