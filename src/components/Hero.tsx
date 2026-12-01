"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/content";
import { Deer, Flowers, Glint, MOUNTAINS, Tree } from "./Scene";
import Motes from "./Motes";

const svgProps = {
  viewBox: "0 0 1440 900",
  preserveAspectRatio: "xMidYMax slice",
  className: "absolute inset-0 h-full w-full",
  "aria-hidden": true,
} as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".l-sky", { opacity: 0, duration: 2 })
        .from(".l-moon", { y: 60, opacity: 0, duration: 2.4 }, 0.2)
        .from(".l-far", { y: 80, opacity: 0, duration: 2.2 }, 0.3)
        .from(".l-mid", { y: 60, opacity: 0, duration: 2 }, 0.45)
        .from(".l-near", { y: 50, duration: 2 }, 0.55)
        .from(".hero-line", { y: 30, opacity: 0, filter: "blur(8px)", stagger: 0.12, duration: 1.6 }, 0.8);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // layered parallax: the further away, the slower it moves
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".l-moon", { yPercent: 22, ease: "none", scrollTrigger: st });
      gsap.to(".l-far", { yPercent: 12, ease: "none", scrollTrigger: st });
      gsap.to(".l-mid", { yPercent: 6, ease: "none", scrollTrigger: st });
      gsap.to(".hero-copy", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: st });

      // gentle sideways drift following the mouse
      const layers = [
        [".l-moon", 6],
        [".l-far", 10],
        [".l-mid", 18],
        [".l-near", 28],
      ] as const;
      const movers = layers.map(([sel, d]) => ({ q: gsap.quickTo(sel, "x", { duration: 1.6, ease: "power3" }), d }));
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        movers.forEach((m) => m.q(-nx * m.d));
      };
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="grain relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* sky */}
      <div className="l-sky absolute inset-0 bg-[linear-gradient(180deg,#8fadd0_0%,#a9c1dc_28%,#c9d5e6_46%,#efdccf_60%,#f4cbc6_68%,#e7c3c9_76%)]" />

      {/* moon + first stars */}
      <svg {...svgProps} className={`${svgProps.className} l-moon`}>
        <defs>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#fffaf0" stopOpacity=".85" />
            <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="1010" cy="200" r="110" fill="url(#moonGlow)" />
        <circle cx="1010" cy="200" r="28" fill="#f8f2df" />
        <circle cx="1002" cy="194" r="6" fill="#efe6cc" opacity=".6" />
        <Glint x={260} y={120} r={4} delay={0.3} />
        <Glint x={560} y={80} r={3} delay={1.4} />
        <Glint x={1240} y={130} r={3.5} delay={2.2} />
        <Glint x={820} y={160} r={2.6} delay={0.9} />
        <Glint x={1360} y={260} r={2.4} delay={1.8} />
      </svg>

      {/* distant mountains in alpenglow */}
      <svg {...svgProps} className={`${svgProps.className} l-far`}>
        <defs>
          <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7d3cf" />
            <stop offset=".35" stopColor="#dcc3cf" />
            <stop offset="1" stopColor="#b2c0d8" />
          </linearGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e6ecf4" stopOpacity="0" />
            <stop offset=".5" stopColor="#e6ecf4" stopOpacity=".85" />
            <stop offset="1" stopColor="#d6dfec" stopOpacity=".2" />
          </linearGradient>
        </defs>
        <path d={MOUNTAINS} fill="url(#mtn)" />
        <rect x="0" y="430" width="1440" height="170" fill="url(#mist)" />
      </svg>

      {/* misty mid hills + the lone tree */}
      <svg {...svgProps} className={`${svgProps.className} l-mid`}>
        <defs>
          <linearGradient id="slope" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9c4b4" />
            <stop offset="1" stopColor="#c4b5c4" />
          </linearGradient>
          <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9c6dc" />
            <stop offset="1" stopColor="#a5b5cf" />
          </linearGradient>
        </defs>
        <path d="M0 600 C120 556 230 538 340 558 C440 578 530 620 640 664 L0 720 Z" fill="url(#slope)" opacity=".75" />
        <path d="M0 568 C220 528 420 508 600 534 C740 554 820 518 900 515 C1010 512 1180 530 1440 546 L1440 900 L0 900 Z" fill="url(#hill)" />
        <Tree x={900} y={518} s={1} />
      </svg>

      {/* meadow, flowers and the deer */}
      <svg {...svgProps} className={`${svgProps.className} l-near`}>
        <defs>
          <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9c3a0" />
            <stop offset=".5" stopColor="#9aab86" />
            <stop offset="1" stopColor="#7e8f6e" />
          </linearGradient>
        </defs>
        <path d="M-40 692 C240 650 500 646 720 664 C960 684 1200 660 1480 638 L1480 940 L-40 940 Z" fill="url(#meadow)" />
        <Deer x={612} y={642} s={1.05} />
        <g stroke="#8a9a76" strokeWidth="1.4" strokeLinecap="round" opacity=".9">
          <path d="M590 672 l-3 -12 M597 672 l1 -14 M606 671 l-2 -10 M618 671 l2 -13 M628 671 l-1 -11 M640 671 l3 -12" />
        </g>
        <Flowers top={664} bottom={900} count={170} />
      </svg>

      <Motes />

      {/* soft fade into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-bg" />

      {/* copy */}
      <div className="hero-copy relative z-20 mx-auto flex h-full max-w-6xl flex-col justify-start px-6 pt-[15vh] md:pt-[22vh]">
        <p className="hero-line mb-4 text-[10px] uppercase tracking-[0.35em] text-white/90 md:text-xs md:tracking-[0.4em]">Portfolio · {profile.location.split(",")[0]}</p>
        <h1 className="hero-line font-serif text-6xl leading-[0.9] text-white drop-shadow-[0_2px_24px_rgba(60,80,120,0.35)] sm:text-8xl md:text-[9rem]">
          {profile.name}
        </h1>
        <p className="hero-line mt-3 font-serif text-xl italic text-white/95 drop-shadow-[0_1px_12px_rgba(60,80,120,0.4)] md:text-3xl">
          {profile.motto}
        </p>
        <p className="hero-line mt-5 max-w-[17rem] text-sm text-ink/80 sm:max-w-md md:mt-6 md:text-lg">
          {profile.title} — {profile.tagline}
        </p>
        <div className="hero-line mt-6 flex flex-wrap gap-3 md:mt-8">
          <a href="#projects" className="rounded-full bg-ink/85 px-6 py-3 text-sm text-white backdrop-blur transition hover:bg-ink">
            See my work
          </a>
          <a href="#contact" className="glass rounded-full px-6 py-3 text-sm transition hover:bg-white/60">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
