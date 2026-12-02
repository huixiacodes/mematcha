'use client';

import { useRef, useState } from 'react';

/** a big hardware-style knob: drag (or use arrow keys) to turn it; the LED lights up once touched */
export default function Dial({ letter, label, start = 0 }: { letter: string; label: string; start?: number }) {
  const knob = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(start);
  const [touched, setTouched] = useState(false);
  const drag = useRef<{ startAngle: number; base: number } | null>(null);

  const pointerAngle = (e: React.PointerEvent) => {
    const r = knob.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  return (
    <div className="relative flex aspect-square items-center justify-center border-line p-4 [&:not(:last-child)]:border-r">
      <span className={`absolute right-3 top-3 h-2.5 w-2.5 rounded-full border border-black/10 transition-colors duration-500 ${touched ? 'bg-[#1f9d6b] shadow-[0_0_8px_#1f9d6b]' : 'bg-[#e4e4e4]'}`} />
      <div
        ref={knob}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(((angle % 360) + 360) % 360)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setAngle((a) => a + 15); setTouched(true); }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setAngle((a) => a - 15); setTouched(true); }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { startAngle: pointerAngle(e), base: angle };
          setTouched(true);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setAngle(drag.current.base + pointerAngle(e) - drag.current.startAngle);
        }}
        onPointerUp={() => (drag.current = null)}
        className="relative aspect-square w-full cursor-grab touch-none rounded-full border border-[#d4d4d4] bg-[radial-gradient(circle_at_50%_35%,#ededed,#e2e2e2)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.8),0_10px_24px_-14px_rgba(0,0,0,0.25)] outline-none transition-[box-shadow] focus-visible:ring-2 focus-visible:ring-[#1f9d6b]/40 active:cursor-grabbing"
      >
        <div className="absolute inset-0 rounded-full transition-transform duration-150 ease-out" style={{ transform: `rotate(${angle}deg)` }}>
          <span className="absolute left-1/2 top-[3%] h-[12%] w-[3px] -translate-x-1/2 rounded-full bg-white" />
        </div>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[60%] flex -translate-x-[60%] items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[15px] text-mute shadow-sm">{letter}</span>
        <span className="max-w-[90px] text-[14px] leading-tight text-[#6b6b6b]">{label}</span>
      </div>
    </div>
  );
}
