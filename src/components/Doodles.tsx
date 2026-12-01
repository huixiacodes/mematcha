"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// [emoji, left%, top%, size(rem), depth, rotate, label]
const ITEMS: [string, number, number, number, number, number, string][] = [
  ["🍵", 44, 18, 3.2, 40, -12, "matcha"],
  ["🎾", 90, 70, 2.6, 60, 0, "tennis"],
  ["🥐", 50, 78, 3, 30, 14, "pastry"],
  ["🎻", 88, 20, 3.4, 50, 18, "violin"],
  ["🎵", 60, 12, 2, 70, -8, "music"],
  ["🎶", 38, 64, 1.8, 80, 10, "music"],
  ["🦋", 72, 86, 2, 45, -16, "butterfly"],
  ["🍓", 30, 90, 1.8, 65, 8, "strawberry"],
];

/** Floating stickers of Evelyn's favourite things; drift and react to the mouse. */
export default function Doodles() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>(".doodle");
      gsap.from(els, { scale: 0, opacity: 0, stagger: 0.08, delay: 1, duration: 1.2, ease: "elastic.out(1,0.6)" });
      els.forEach((el, i) =>
        gsap.to(el.firstElementChild, {
          y: i % 2 ? 14 : -14,
          rotate: `+=${i % 2 ? 8 : -8}`,
          duration: 3 + (i % 3),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        })
      );
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const movers = els.map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" }),
        depth: Number(el.dataset.depth),
      }));
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        movers.forEach((m) => {
          m.x(-nx * m.depth);
          m.y(-ny * m.depth);
        });
      };
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
    },
    { scope: root }
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 z-[5] hidden md:block">
      {ITEMS.map(([emoji, x, y, size, depth, rot, label]) => (
        <span
          key={label + x}
          data-depth={depth}
          className="doodle absolute"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <span
            className="block drop-shadow-[0_10px_18px_rgba(205,180,255,0.55)]"
            style={{ fontSize: `${size}rem`, transform: `rotate(${rot}deg)` }}
          >
            {emoji}
          </span>
        </span>
      ))}
    </div>
  );
}
