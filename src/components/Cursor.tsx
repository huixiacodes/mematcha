"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Soft pastel blob cursor that grows over links, buttons and cards. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-custom-cursor");
    const d = dot.current!;
    const r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });
    let shown = false;

    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest("a, button, input, textarea, [data-cursor]");
      const label = t?.getAttribute("data-cursor");
      gsap.to(r, { scale: t ? (label ? 2.6 : 1.8) : 1, duration: 0.35, ease: "power3" });
      r.dataset.label = label ?? "";
      gsap.to(d, { scale: t ? 0 : 1, duration: 0.2 });
    };
    const leave = () => gsap.to([d, r], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([d, r], { opacity: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full opacity-0 border border-white/80
          bg-[radial-gradient(circle,rgba(255,252,240,0.55),rgba(169,196,223,0.35))] backdrop-blur-[2px]
          shadow-[0_0_18px_rgba(255,250,235,0.7)]
          after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-[6px]
          after:font-semibold after:uppercase after:tracking-wider after:text-ink after:content-[attr(data-label)]"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full bg-accent opacity-0"
      />
    </>
  );
}
