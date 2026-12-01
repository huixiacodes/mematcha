"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Reveal, { SectionLabel } from "./Reveal";
import { about, profile } from "@/data/content";

export default function About() {
  const bioRef = useRef<HTMLParagraphElement>(null);

  // words light up one by one as you scroll (scroll-reveal text)
  useGSAP(() => {
    gsap.fromTo(
      ".bio-word",
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: bioRef.current, start: "top 80%", end: "bottom 45%", scrub: true },
      }
    );
  }, []);

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
      <Reveal className="grid items-center gap-14 md:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-baby-blue via-lilac to-blush opacity-60 blur-3xl" />
          <div className="glass rounded-[2.5rem] p-3" data-cursor="hi!">
            <img
              src={profile.avatar}
              alt={`${profile.name}'s avatar`}
              className="aspect-square w-full rounded-[2rem] object-cover"
            />
            <div className="flex items-center justify-between px-3 pt-4 pb-2">
              <div>
                <p className="font-medium">{profile.name}</p>
                <p className="text-sm text-muted">{profile.location}</p>
              </div>
              <span className="text-xl tracking-widest">🎻🎾🍵</span>
            </div>
          </div>
        </div>

        <div>
          <SectionLabel index="01">About</SectionLabel>
          <h2 className="reveal mb-8 text-4xl font-semibold tracking-tight md:text-5xl">
            {about.heading.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="font-serif font-normal italic text-gradient">{about.heading.split(" ").at(-1)}</span>
          </h2>
          <p ref={bioRef} className="text-xl leading-relaxed md:text-2xl">
            {about.bio.split(" ").map((w, i) => (
              <span key={i} className="bio-word">
                {w}{" "}
              </span>
            ))}
          </p>

          <dl className="reveal mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {about.facts.map((f) => (
              <div key={f.label} className="glass group rounded-2xl px-5 py-4 transition hover:-translate-y-1">
                <span className="mb-2 inline-block text-2xl transition duration-500 group-hover:-rotate-12 group-hover:scale-125">
                  {f.emoji}
                </span>
                <dt className="text-xs uppercase tracking-widest text-muted">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
