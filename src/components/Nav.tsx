"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`glass glass-liquid flex w-full max-w-3xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ${
          scrolled ? "max-w-2xl" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-2 rounded-full px-3 py-1.5 font-serif text-xl italic">
          <img src="/deer.svg" alt="" className="h-8 w-8" />
          {profile.firstName}
        </a>

        <ul className="hidden items-center gap-1 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-ink/80 transition hover:bg-white/60 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-ink px-5 py-2 text-sm text-white transition hover:bg-accent md:inline-block"
        >
          Say hi ✦
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
        >
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="glass absolute top-16 w-[calc(100%-2rem)] max-w-3xl rounded-3xl p-3 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-lg hover:bg-white/60"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
