"use client";

import { useEffect, useState } from "react";
import Reveal, { SectionHead } from "./Reveal";
import { about, profile } from "@/data/content";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

function MatchaCup() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="matcha" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#b9cc8c" />
          <stop offset=".6" stopColor="#93ad62" />
          <stop offset="1" stopColor="#6f8a45" />
        </radialGradient>
        <radialGradient id="cup" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e7e4dd" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="106" r="88" fill="rgba(0,0,0,0.25)" />
      <circle cx="100" cy="100" r="88" fill="url(#cup)" />
      <circle cx="100" cy="100" r="70" fill="url(#matcha)" />
      <g className="matcha-swirl" style={{ transformOrigin: "100px 100px" }}>
        <path
          d="M100 52 C134 54 150 84 138 110 C126 136 92 140 78 122 C66 106 76 84 96 84 C112 84 118 100 106 108"
          fill="none"
          stroke="#f3f1e4"
          strokeWidth="7"
          strokeLinecap="round"
          opacity=".85"
        />
      </g>
    </svg>
  );
}

function TennisBall() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="ball" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#eef58a" />
          <stop offset=".55" stopColor="#d4e249" />
          <stop offset="1" stopColor="#a8b52a" />
        </radialGradient>
      </defs>
      <ellipse cx="104" cy="186" rx="60" ry="8" fill="rgba(0,0,0,0.3)" />
      <g className="tennis-ball" style={{ transformOrigin: "100px 96px" }}>
        <circle cx="100" cy="96" r="80" fill="url(#ball)" />
        <g fill="none" stroke="#fbfbf3" strokeWidth="6" strokeLinecap="round">
          <path d="M36 50 C76 74 76 120 36 144" />
          <path d="M164 48 C124 72 124 120 164 144" />
        </g>
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:py-40">
      <Reveal className="mx-auto max-w-5xl">
        <SectionHead eyebrow="About" title={<>Hi, I&apos;m {profile.firstName}.</>} sub="A data-minded builder who likes clean models, clear charts and calm interfaces." />

        <div className="grid gap-4 md:grid-cols-6">
          {/* Education */}
          <article className="reveal tile relative overflow-hidden p-8 md:col-span-4 md:p-10">
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(159,182,211,0.35),transparent_70%)]" />
            <p className="relative text-sm font-semibold text-white/60">{about.study.status}</p>
            <h3 className="relative mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{about.study.degree}</h3>
            <p className="relative mt-2 text-xl text-white/60 md:text-2xl">
              Majoring in <span className="text-gradient font-semibold">{about.study.major}</span>
            </p>
            <p className="relative mt-8 text-sm font-medium">{about.study.school}</p>
          </article>

          {/* Scholarship */}
          <article className="reveal tile flex flex-col justify-between p-8 md:col-span-2" style={{ background: "linear-gradient(160deg, rgba(62,95,138,0.55), rgba(16,20,30,0.6))" }}>
            <p className="text-sm font-semibold text-white/60">Scholarship</p>
            <div>
              <p className="text-6xl font-semibold tracking-tight md:text-7xl">{about.scholarship.year}</p>
              <p className="mt-2 text-lg font-medium text-white/90">{about.scholarship.name}</p>
            </div>
          </article>

          {/* Location */}
          <article
            className="reveal tile flex flex-col justify-between p-8 md:col-span-2"
            style={{ background: "linear-gradient(160deg, rgba(169,185,212,0.35), rgba(230,201,204,0.22))" }}
          >
            <p className="text-sm font-semibold text-white/60">Based in</p>
            <div>
              <p className="text-2xl font-semibold tracking-tight">{profile.location}</p>
              <p className="mt-1 text-4xl font-semibold tracking-tight text-white/90">
                <LocalTime /> <span className="text-base font-medium text-white/50">GMT+8</span>
              </p>
            </div>
          </article>

          {/* Focus */}
          <article className="reveal tile p-8 md:col-span-4 md:p-10">
            <p className="text-sm font-semibold text-white/60">Where I&apos;m heading</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Data science, <span className="text-white/60">growing into</span> AI engineering.
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {about.focus.map((f) => (
                <li key={f} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
                  {f}
                </li>
              ))}
            </ul>
          </article>

          {/* Matcha */}
          <article className="reveal tile flex items-center gap-6 overflow-hidden p-8 md:col-span-3" style={{ background: "linear-gradient(160deg, rgba(127,154,91,0.32), rgba(16,20,30,0.55))" }}>
            <div className="h-28 w-28 shrink-0 md:h-36 md:w-36">
              <MatchaCup />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#b9cc8c]">Matcha</p>
              <p className="mt-1 text-lg font-medium leading-snug">{about.matcha}</p>
            </div>
          </article>

          {/* Tennis */}
          <article className="reveal tile flex items-center gap-6 overflow-hidden p-8 md:col-span-3" style={{ background: "linear-gradient(160deg, rgba(212,226,73,0.18), rgba(16,20,30,0.55))" }}>
            <div className="h-28 w-28 shrink-0 md:h-36 md:w-36">
              <TennisBall />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#dbe673]">Tennis</p>
              <p className="mt-1 text-lg font-medium leading-snug">{about.tennis}</p>
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
