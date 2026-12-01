"use client";

import { useEffect } from "react";

/**
 * SVG displacement filter that gives `.glass-liquid` elements a subtle
 * refraction (inspired by liquid-glass-js). Chromium is the only engine that
 * supports SVG filters in backdrop-filter, so other browsers keep plain frosted glass.
 */
export default function LiquidGlassFilter() {
  useEffect(() => {
    const chromium = /Chrome\//.test(navigator.userAgent);
    if (chromium && CSS.supports("backdrop-filter", "blur(1px)")) {
      document.documentElement.classList.add("supports-liquid");
    }
  }, []);

  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="liquid-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="38" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
