"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "@/data/content";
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
    <section id="contact" className="relative text-white">
      <div className="px-6 pt-28 pb-32 md:pt-40">
      <Reveal className="mx-auto grid max-w-5xl gap-14 md:grid-cols-2">
        <div>
          <p className="reveal mb-2 text-sm font-semibold text-[#f0c3bd]">Contact</p>
          <h2 className="reveal text-5xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-7xl">
            Let&apos;s build something <span className="text-gradient">together.</span>
          </h2>
          <p className="reveal mt-6 max-w-md text-lg text-white/75">
            Open to internships, research and data / AI projects. My inbox is always open.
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

        <form onSubmit={onSubmit} className="reveal tile space-y-4 self-start p-6 md:p-8">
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
            className="w-full rounded-2xl bg-white py-4 font-medium text-ink transition hover:bg-white/90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : status === "sent" ? "Sent — thank you" : "Send message"}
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
