'use client';

import { useRef } from 'react';
import { experiments } from '@/data/content';
import Reveal from './Reveal';

/** a polaroid you can drag around the board */
function Polaroid({ src, rotate, style }: { src: string; rotate: number; style: React.CSSProperties }) {
  const el = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  return (
    <div
      ref={el}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, y: e.clientY, ox: pos.current.x, oy: pos.current.y };
        el.current!.style.zIndex = String(Date.now() % 100000);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        pos.current = { x: drag.current.ox + e.clientX - drag.current.x, y: drag.current.oy + e.clientY - drag.current.y };
        el.current!.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) rotate(${rotate}deg) scale(1.03)`;
      }}
      onPointerUp={() => {
        drag.current = null;
        el.current!.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) rotate(${rotate}deg)`;
      }}
      className="absolute cursor-grab touch-none rounded-[14px] bg-white p-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] transition-transform duration-200 ease-out active:cursor-grabbing"
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <div className="h-full w-full overflow-hidden rounded-[9px] bg-[linear-gradient(160deg,#dcdcdc,#c9c9c9)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src && <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />}
      </div>
    </div>
  );
}

export default function Experiments() {
  return (
    <Reveal id="experiments" className="bg-paper px-4 py-24 md:px-6">
      <div className="rounded-[28px] border border-[#dcdcdc] bg-[#e6e6e6] p-6">
        <p className="rv text-[14px] text-mute">{experiments.label}</p>
        <p className="rv mt-4 max-w-[560px] text-[clamp(1.4rem,2.2vw,1.8rem)] leading-snug tracking-[-0.01em]">{experiments.intro}</p>
        <div className="rv grid-board relative mt-10 h-[70vh] min-h-[460px] overflow-hidden rounded-[6px] border border-[#d6d6d6]">
          <Polaroid src={experiments.polaroids[0]} rotate={-4} style={{ left: '8%', top: '12%', width: 210, height: 250 }} />
          <Polaroid src={experiments.polaroids[1]} rotate={5} style={{ left: '46%', top: '8%', width: 230, height: 180 }} />
          <Polaroid src={experiments.polaroids[2]} rotate={-2} style={{ left: '62%', top: '48%', width: 190, height: 260 }} />
          <p className="absolute bottom-3 left-4 text-[12px] text-mute">Drag the cards around ↗</p>
        </div>
        <p className="rv mt-4 max-w-[520px] text-[13px] text-mute">{experiments.outro}</p>
      </div>
    </Reveal>
  );
}
