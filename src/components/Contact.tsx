"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "@/data/content";
import { Deer, Glint, Tree } from "./Scene";
import Motes from "./Motes";
import Footer from "./Footer";

// Create a free form at https://formspree.io, then put its ID in .env.local:
//   NEXT_PUBLIC_FORMSPREE_ID=xxxxxxx
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORM_ID) {
      // no form service configured yet → open the visitor's email app instead
      const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white outline-none transition placeholder:text-white/45 focus:border-white/50 focus:bg-white/15 focus:ring-4 focus:ring-white/10";

  return (
    <section id="contact" className="grain relative overflow-hidden text-white">
      {/* dusk → night */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,#f1d9d3_7%,#c9bfd6_16%,#8f9fc2_28%,#4c5a80_44%,#2a3557_62%,#1d2541_100%)]" />
      <svg viewBox="0 0 1440 1200" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="nightMoon">
            <stop offset="0" stopColor="#fff8e6" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff8e6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 60 }, (_, k) => (
          <circle key={k} cx={(k * 397) % 1440} cy={420 + ((k * 211) % 560)} r={0.6 + (k % 4) * 0.45} fill="#fffdf4" opacity={0.35 + (k % 5) * 0.12} />
        ))}
        <Glint x={180} y={520} r={5} delay={0.2} />
        <Glint x={1260} y={470} r={4} delay={1.6} />
        <Glint x={760} y={600} r={3} delay={0.9} />
        <circle cx="1180" cy="560" r="130" fill="url(#nightMoon)" />
        <circle cx="1180" cy="560" r="32" fill="#f7f0dc" />
        <path d="M0 1080 C240 1040 420 1028 640 1050 C860 1072 1100 1036 1440 1046 L1440 1200 L0 1200Z" fill="#151b31" />
        <Tree x={1040} y={1050} s={0.8} color="#151b31" lights />
        <Deer x={360} y={1012} s={1} color="#151b31" belly="#151b31" />
      </svg>
      <Motes count={50} />

      <div className="relative z-10 px-6 pt-56 pb-40 md:pt-72">
      <Reveal className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <p className="reveal mb-4 text-xs uppercase tracking-[0.35em] text-white/60">04 — Contact</p>
          <h2 className="reveal font-serif text-6xl leading-[0.95] md:text-8xl">
            Let&apos;s make something <span className="italic text-[#f4cfc9]">gentle</span>
          </h2>
          <p className="reveal mt-6 max-w-md text-lg text-white/75">
            Internships, collaborations, or a quiet chat over matcha — my inbox is always open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="reveal mt-8 inline-block text-xl font-medium underline decoration-white/40 decoration-1 underline-offset-8 hover:text-[#f4cfc9]"
          >
            {profile.email}
          </a>
          <ul className="reveal mt-8 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full border border-white/25 bg-white/10 px-5 py-2.5 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="reveal space-y-4 self-start rounded-[2rem] border border-white/20 bg-white/[0.07] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Name</span>
              <input name="name" required placeholder="Your name" className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input name="email" type="email" required placeholder="you@email.com" className={field} />
            </label>
          </div>
          <label className="block">
            <span className="sr-only">Message</span>
            <textarea name="message" required rows={6} placeholder="Tell me about your idea…" className={`${field} resize-none`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-2xl bg-[#f7f0dc] py-4 font-medium text-night transition hover:bg-white disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : status === "sent" ? "Sent — thank you ✦" : "Send message"}
          </button>
          <p role="status" className="min-h-5 text-center text-sm text-white/60">
            {status === "error" && "Something went wrong — please email me directly instead."}
          </p>
        </form>
      </Reveal>
      </div>
      <Footer />
    </section>
  );
}
