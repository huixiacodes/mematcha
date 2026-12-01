"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/content";
import Sparkles, { Star } from "./Sparkles";
import Doodles from "./Doodles";

const HeroGradient = dynamic(() => import("./HeroGradient"), { ssr: false });
const Blob3D = dynamic(() => import("./Blob3D"), { ssr: false });

function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="hero-letter inline-block will-change-transform">
          {c === " " ? " " : c}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-logo", { scale: 0.6, opacity: 0, duration: 1.4 })
        .from(".hero-letter", { yPercent: 110, rotate: 8, opacity: 0, stagger: 0.04, duration: 1.2 }, 0.2)
        .from(".hero-word", { yPercent: 110, opacity: 0, duration: 1.3 }, 0.55)
        .from(".hero-fade", { y: 24, opacity: 0, stagger: 0.1, duration: 1 }, 0.7)
        .from(".hero-blob", { scale: 0.7, opacity: 0, duration: 1.6 }, 0.4);

      // gentle parallax as you scroll away
      gsap.to(".hero-content", {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-baby-blue/40 via-lilac/30 to-blush/40" />
      <HeroGradient />
      {/* soft fade into the page */}
      <Sparkles />
      <Doodles />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="hero-content relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-6 pt-28 pb-16 md:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="hero-logo relative mb-4 h-32 w-32 md:h-40 md:w-40" data-cursor="✿">
            <span className="absolute inset-4 rounded-full bg-white/70 blur-2xl" />
            <img src="/deer.svg" alt="Evelyn's fawn logo" className="fawn relative h-full w-full" />
            <Star size={14} className="sparkle absolute -right-1 top-3 text-white drop-shadow-[0_0_6px_#fff]" />
            <Star size={9} className="sparkle absolute left-2 top-0 text-white drop-shadow-[0_0_6px_#fff] [animation-delay:1.3s]" />
          </div>

          <p className="hero-fade mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-ink/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to internships & collabs
          </p>

          <h1 className="overflow-hidden pb-2 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
            <span className="block overflow-hidden">
              <Letters text={profile.firstName} />
            </span>
            <span className="block overflow-hidden pb-2 pr-4 font-serif font-normal italic">
              <span className="hero-word inline-block text-gradient">{profile.lastName}</span>
            </span>
          </h1>

          <p className="hero-fade mt-6 max-w-md text-lg text-ink/75">
            <strong className="font-medium text-ink">{profile.title}</strong> — {profile.tagline}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-ink px-6 py-3 text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent"
            >
              See my work
            </a>
            <a href="#contact" className="glass rounded-full px-6 py-3 transition hover:-translate-y-0.5">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-blob relative mx-auto aspect-square w-full max-w-[520px]" data-cursor="play">
          <Blob3D />
        </div>
      </div>

      <div className="hero-fade absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-ink/60">
        scroll ↓
      </div>
    </section>
  );
}
