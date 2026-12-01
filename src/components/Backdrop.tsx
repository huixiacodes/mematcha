"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * One fixed scene behind the whole page. It never moves — scrolling only
 * cross-fades the dusk image into the night image (opacity on a composited
 * layer, the cheapest thing a browser can animate).
 * Re-render the images with:  node scripts/render-backdrop.mjs
 */
export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.4 },
      });
      tl.to(".bd-dim", { opacity: 1, duration: 0.2 }, 0)
        .to(".bd-night", { opacity: 1, duration: 0.7 }, 0.15)
        .to(".bd-dim", { opacity: 0.3, duration: 0.3 }, 0.6);
    },
    { scope: root }
  );

  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-0 bg-night">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={profile.heroImage || "/backdrop-dusk.jpg"} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/backdrop-night.jpg"
        alt=""
        loading="eager"
        className="bd-night absolute inset-0 h-full w-full object-cover opacity-0 will-change-[opacity]"
      />
      <div className="bd-dim absolute inset-0 bg-[rgba(10,13,22,0.4)] opacity-0 will-change-[opacity]" />
    </div>
  );
}
