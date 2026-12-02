'use client';

import { useEffect, useRef } from 'react';

/** interlacing sine waves with tagged points, gently drifting */
export default function Wave({ fields }: { fields: { label: string; color: string }[] }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const paths = ref.current!.querySelectorAll<SVGPathElement>('path[data-k]');
    const tick = (t: number) => {
      paths.forEach((p) => {
        const k = Number(p.dataset.k);
        let d = '';
        for (let x = 0; x <= 640; x += 8) {
          const y = 40 + Math.sin(x / 42 + t / 1400 + k * 1.3) * (14 + k * 3);
          d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)} `;
        }
        p.setAttribute('d', d);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const n = fields.length;
  return (
    <div className="relative h-full min-h-[120px] w-full">
      <svg ref={ref} viewBox="0 0 640 80" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-20 w-full -translate-y-1/2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden>
        {[0, 1, 2, 3].map((k) => (
          <path key={k} data-k={k} fill="none" stroke="#cfcfcf" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {fields.map((f, i) => {
        const left = 10 + (i * 80) / Math.max(1, n - 1);
        const up = i % 2 === 1;
        return (
          <div key={f.label} className="absolute flex -translate-x-1/2 flex-col items-center gap-1.5" style={{ left: `${left}%`, top: up ? '14%' : undefined, bottom: up ? undefined : '10%' }}>
            {up && <span className="text-[11px] text-mute">{f.label}</span>}
            <span className="h-2 w-2" style={{ background: f.color }} />
            {!up && <span className="text-[11px] text-mute">{f.label}</span>}
          </div>
        );
      })}
    </div>
  );
}
