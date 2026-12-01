"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Reveal, { SectionHead } from "./Reveal";
import { timeline } from "@/data/content";

export default function Experience() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    // the line draws itself as you scroll (transform only)
    gsap.fromTo(
      ".timeline-line",
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 75%", end: "bottom 60%", scrub: 0.5 } }
    );
  }, []);

  return (
    <section id="experience" className="relative px-6 py-28 md:py-40">
      <Reveal className="mx-auto max-w-5xl">
        <SectionHead eyebrow="Journey" title="Education & experience." />
        <ol ref={list} className="relative space-y-4 pl-8 md:pl-10">
          <span className="absolute left-[7px] top-3 bottom-3 w-px bg-white/15" />
          <span className="timeline-line absolute left-[7px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-[#b9cbe6] via-[#d3c4ec] to-[#f2c3bd] will-change-transform" />
          {timeline.map((t) => (
            <li key={t.title} className="reveal relative">
              <span
                className={`absolute -left-8 top-8 h-[15px] w-[15px] rounded-full border-2 border-night md:-left-10 ${
                  t.kind === "education" ? "bg-[#b9cbe6]" : "bg-[#f2c3bd]"
                }`}
              />
              <article className="tile p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{t.title}</h3>
                  <span className="text-sm font-medium tabular-nums text-white/55">{t.period}</span>
                </div>
                <p className="mt-1 font-medium text-white/75">{t.place}</p>
                <p className="mt-3 text-white/60">{t.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
