"use client";

import { useState } from "react";
import Reveal, { SectionLabel } from "./Reveal";
import { profile } from "@/data/content";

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
    "w-full rounded-2xl border border-white/80 bg-white/60 px-5 py-4 outline-none transition placeholder:text-muted/70 focus:border-lilac focus:bg-white focus:ring-4 focus:ring-lilac/30";

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-baby-blue/50 via-lilac/50 to-blush/50 blur-[120px]" />

      <Reveal className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <SectionLabel index="04">Contact</SectionLabel>
          <h2 className="reveal text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
            Let&apos;s make something <span className="font-serif font-normal italic text-gradient">lovely</span>
            <span className="ml-3 inline-block align-middle text-4xl md:text-5xl">🍵</span>
          </h2>
          <p className="reveal mt-6 max-w-md text-lg text-ink/70">
            Internship, collab, a tennis hit, or a violin duet? Let&apos;s grab a matcha (and a croissant) and chat. 🍵🥐
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="reveal mt-8 inline-block text-xl font-medium underline decoration-lilac decoration-2 underline-offset-8 hover:text-accent"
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
                  className="glass inline-block rounded-full px-5 py-2.5 transition hover:-translate-y-0.5"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="reveal glass space-y-4 rounded-[2rem] p-6 md:p-8">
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
            className="w-full rounded-2xl bg-ink py-4 font-medium text-white transition hover:bg-accent disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : status === "sent" ? "Sent — thank you! 💌" : "Send message ♪"}
          </button>
          <p role="status" className="min-h-5 text-center text-sm text-muted">
            {status === "error" && "Something went wrong — please email me directly instead."}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
