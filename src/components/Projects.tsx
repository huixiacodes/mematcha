'use client';

import { useEffect, useRef, useState } from 'react';
import CardSwap, { Card, type CardSwapHandle } from './rb/CardSwap';
import BorderGlow from './rb/BorderGlow';
import { projects } from '@/data/content';

// lets the folders in About jump to a card
export function focusProject(i: number) {
  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => window.dispatchEvent(new CustomEvent('focus-project', { detail: i })), 700);
}

export default function Projects() {
  const swap = useRef<CardSwapHandle>(null);
  const [active, setActive] = useState(0);
  const p = projects[active];

  useEffect(() => {
    const onFocus = (e: Event) => {
      const n = projects.length;
      const steps = ((e as CustomEvent<number>).detail - active + n) % n;
      for (let k = 0; k < steps; k++) setTimeout(() => swap.current?.next(), k * 260);
    };
    window.addEventListener('focus-project', onFocus);
    return () => window.removeEventListener('focus-project', onFocus);
  }, [active]);

  return (
    <section id="work" className="relative overflow-hidden bg-[#fafafa] px-6 py-28 md:px-16 md:py-36">
      <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-[0.06em] text-[#737373]">Selected work ({String(projects.length).padStart(2, '0')})</p>
          <h2 className="mt-4 text-[clamp(2.4rem,5vw,4.4rem)] font-normal leading-[1] tracking-[-0.04em]">
            Things I&apos;ve
            <br />
            grown lately.
          </h2>

          <BorderGlow
            className="mt-10 max-w-md"
            borderRadius={20}
            backgroundColor="#ffffff"
            colors={['#ff5c8a', '#8a5cff', '#2f6bff']}
            glowColor="300 90 70"
          >
            <div className="p-6">
              <div className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.06em] text-[#737373]">
                <span>
                  {String(active + 1).padStart(2, '0')} — {p.tag}
                </span>
                <span>{p.year}</span>
              </div>
              <p className="mt-3 text-2xl font-medium tracking-[-0.02em]">{p.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#525252]">{p.description}</p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.06em]">{p.stack.join(' · ')}</p>
              {p.href && (
                <a href={p.href} className="mt-5 inline-block text-[13px] font-medium underline underline-offset-4">
                  View project ↗
                </a>
              )}
            </div>
          </BorderGlow>

          <div className="mt-6 flex gap-2">
            <button onClick={() => swap.current?.prev()} className="rounded-full border border-black/10 px-4 py-2 text-[12px] hover:bg-black hover:text-white" type="button">
              ← Prev
            </button>
            <button onClick={() => swap.current?.next()} className="rounded-full border border-black/10 px-4 py-2 text-[12px] hover:bg-black hover:text-white" type="button">
              Next →
            </button>
          </div>
        </div>

        <div className="relative h-[460px] md:h-[560px]">
          <CardSwap
            ref={swap}
            theme="light"
            width={460}
            height={340}
            cardDistance={56}
            verticalDistance={64}
            delay={4500}
            pauseOnHover
            onChange={setActive}
          >
            {projects.map((proj, i) => (
              <Card key={proj.title}>
                <div className="flex h-full flex-col p-2">
                  <div className="flex items-center justify-between px-2 py-1.5 text-[12px] font-medium">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: proj.color }} />
                      {proj.title}
                    </span>
                    <span className="text-[#a3a3a3]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div
                    className="relative flex-1 overflow-hidden rounded-[12px]"
                    style={{ background: `linear-gradient(135deg, ${proj.gradient[0]}, ${proj.gradient[1]})` }}
                  >
                    {proj.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={proj.image} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                    ) : (
                      <span className="absolute bottom-4 left-5 text-[64px] font-semibold leading-none tracking-[-0.05em]" style={{ color: proj.color }}>
                        {proj.tag}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
