"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

/** Fades + lifts `.reveal` elements as they enter, batched for performance. */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const els = gsap.utils.toArray<HTMLElement>(".reveal");
      gsap.set(els, { y: 40, opacity: 0 });
      ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.08 }),
      });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <p className="reveal text-sm font-semibold text-[#f0c3bd]">{eyebrow}</p>
      <h2 className="reveal mt-2 max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_20px_rgba(10,14,24,0.3)] md:text-6xl">{title}</h2>
      {sub && <p className="reveal mt-4 max-w-xl text-lg text-white/70">{sub}</p>}
    </div>
  );
}
