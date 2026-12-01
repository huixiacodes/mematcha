"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

/** Thin translucent bar, like apple.com's global nav. */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "material border-b border-white/10 text-white" : "bg-transparent text-white"
      }`}
    >
      <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6 text-[13px]">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-80 transition hover:opacity-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resumeUrl}
          className={`hidden rounded-full px-3.5 py-1 text-xs font-medium transition md:inline-block ${
            solid ? "bg-white text-ink hover:bg-white/90" : "bg-white/20 text-white hover:bg-white/30"
          }`}
        >
          Résumé
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className={`h-px w-4 bg-current transition ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-px w-4 bg-current transition ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </nav>
      {open && (
        <div className="mx-auto max-w-5xl px-6 pb-6 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-lg font-semibold">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
