"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-in", { y: 24, opacity: 0, duration: 1.4, ease: "power3.out", stagger: 0.12, delay: 0.15 });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // only the words move — the scenery behind stays put
      gsap.to(".hero-copy", {
        y: -80,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: 0.5 },
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative h-[100svh]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(70%_60%_at_50%_30%,rgba(36,46,72,0.38),transparent_75%)]" />
      <div className="hero-copy relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center px-6 pt-[16vh] md:pt-[18vh] text-center will-change-transform">
        <p className="hero-in text-sm font-medium tracking-wide text-white/85 md:text-base">{profile.location}</p>
        <h1 className="hero-in mt-3 text-6xl font-semibold tracking-[-0.035em] drop-shadow-[0_2px_30px_rgba(30,40,70,0.25)] sm:text-7xl md:text-[7.5rem] md:leading-[1]">
          {profile.name}.
        </h1>
        <p className="hero-in mt-5 max-w-3xl text-lg font-medium text-white drop-shadow-[0_1px_12px_rgba(30,40,70,0.35)] md:text-2xl">{profile.title}</p>
        <p className="hero-in mt-2 max-w-xl text-base text-white/80 drop-shadow-[0_1px_12px_rgba(30,40,70,0.35)] md:text-lg">{profile.tagline}</p>
        <div className="hero-in mt-8 flex items-center gap-6">
          <a href="#projects" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/90">
            See my work
          </a>
          <a href="#contact" className="text-sm font-medium text-white drop-shadow-[0_1px_10px_rgba(30,40,70,0.5)] hover:underline">
            Get in touch ›
          </a>
        </div>
      </div>
      <p className="hero-in absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-medium tracking-wide text-white/70">Scroll</p>
    </section>
  );
}
