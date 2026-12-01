"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Reveal, { SectionLabel } from "./Reveal";
import { timeline } from "@/data/content";

export default function Experience() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    // the timeline line "draws" itself as you scroll
    gsap.fromTo(
      ".timeline-line",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: list.current, start: "top 75%", end: "bottom 60%", scrub: true },
      }
    );
  }, []);

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-28 md:py-40">
      <Reveal>
        <SectionLabel index="03">Experience & education</SectionLabel>
        <h2 className="reveal mb-16 text-4xl font-semibold tracking-tight md:text-6xl">
          My <span className="font-serif font-normal italic text-gradient">journey</span> so far
        </h2>

        <ol ref={list} className="relative space-y-10 pl-10">
          <span className="absolute left-[11px] top-2 bottom-2 w-0.5 rounded-full bg-ink/10" />
          <span className="timeline-line absolute left-[11px] top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-baby-blue via-lilac to-blush" />
          {timeline.map((t) => (
            <li key={t.title} className="reveal relative">
              <span
                className={`absolute -left-10 top-6 flex h-6 w-6 items-center justify-center rounded-full text-xs text-ink/70 ring-4 ring-bg ${
                  t.kind === "education" ? "bg-baby-blue" : "bg-blush"
                }`}
              >
                ♪
              </span>
              <div className="glass rounded-3xl p-6 transition hover:-translate-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold">{t.title}</h3>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    {t.period}
                  </span>
                </div>
                <p className="mt-1 font-serif text-lg italic text-muted">
                  {t.kind === "education" ? "🎓 " : "💼 "}
                  {t.place}
                </p>
                <p className="mt-3 text-ink/70">{t.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
