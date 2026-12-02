'use client';

import { useEffect, useRef } from 'react';

/**
 * Original line-art portrait head of Evelyn (bold outline, halftone hair shine,
 * blunt bangs, long black hair). The pupils follow the cursor.
 */
export default function Head({ className = '' }: { className?: string }) {
  const eyes = useRef<SVGGElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const g = eyes.current;
      if (!g) return;
      const r = g.ownerSVGElement!.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height * 0.55)) / window.innerHeight;
      g.setAttribute('transform', `translate(${(dx * 14).toFixed(1)} ${(dy * 10).toFixed(1)})`);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const ink = '#111';
  return (
    <svg viewBox="0 0 400 440" className={className} aria-hidden>
      <defs>
        <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2.1" fill="#fff" />
        </pattern>
        <clipPath id="hairClip">
          <path d="M70 230 C52 120 120 40 205 42 C292 44 352 120 334 236 C330 300 344 360 360 420 L44 420 C60 360 72 300 70 230 Z" />
        </clipPath>
      </defs>
      <g stroke={ink} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
        {/* long hair, behind the face */}
        <path d="M70 230 C52 120 120 40 205 42 C292 44 352 120 334 236 C330 300 344 360 360 420 L44 420 C60 360 72 300 70 230 Z" fill={ink} />
        {/* halftone shine on the hair */}
        <g clipPath="url(#hairClip)" stroke="none">
          <ellipse cx="150" cy="95" rx="80" ry="40" fill="url(#dots)" opacity=".55" transform="rotate(-18 150 95)" />
        </g>
        {/* neck */}
        <path d="M168 340 L168 400 L236 400 L236 340" fill="#fff" />
        {/* face */}
        <path d="M108 190 C104 290 150 352 202 352 C256 352 298 290 294 190 C294 160 250 140 202 140 C152 140 108 160 108 190 Z" fill="#fff" />
        {/* blunt bangs */}
        <path d="M100 210 C96 130 150 86 204 86 C262 86 310 128 304 212 C290 196 284 178 282 160 C270 178 250 186 230 188 C232 176 230 166 226 158 C206 176 176 186 146 186 C148 176 150 166 152 158 C132 176 118 196 100 210 Z" fill={ink} />
        {/* ears + little hoop earrings */}
        <path d="M108 236 C88 230 86 268 110 270" fill="#fff" />
        <path d="M294 236 C314 230 316 268 292 270" fill="#fff" />
        <circle cx="104" cy="282" r="9" fill="none" strokeWidth="5" />
        <circle cx="298" cy="282" r="9" fill="none" strokeWidth="5" />
        {/* brows */}
        <path d="M146 214 C158 206 172 206 182 212" strokeWidth="7" />
        <path d="M222 212 C232 206 246 206 258 214" strokeWidth="7" />
        {/* eyes */}
        <path d="M144 246 C152 230 176 230 184 246" fill="#fff" strokeWidth="7" />
        <path d="M220 246 C228 230 252 230 260 246" fill="#fff" strokeWidth="7" />
        <g ref={eyes}>
          <circle cx="164" cy="246" r="11" fill={ink} stroke="none" />
          <circle cx="240" cy="246" r="11" fill={ink} stroke="none" />
          <circle cx="168" cy="242" r="3.5" fill="#fff" stroke="none" />
          <circle cx="244" cy="242" r="3.5" fill="#fff" stroke="none" />
        </g>
        {/* lashes */}
        <path d="M144 246 l-8 -6 M260 246 l8 -6" strokeWidth="6" />
        {/* nose, smile, blush, beauty mark */}
        <path d="M204 262 C200 276 198 286 208 288" fill="none" strokeWidth="6" />
        <path d="M178 310 C192 322 214 322 228 310" fill="none" strokeWidth="7" />
        <ellipse cx="146" cy="290" rx="16" ry="8" fill="#ffb3c4" stroke="none" opacity=".8" />
        <ellipse cx="260" cy="290" rx="16" ry="8" fill="#ffb3c4" stroke="none" opacity=".8" />
        <circle cx="236" cy="370" r="4" fill={ink} stroke="none" />
      </g>
    </svg>
  );
}
