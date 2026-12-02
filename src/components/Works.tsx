'use client';

import ScrollStack, { ScrollStackItem } from './rb/ScrollStack';
import { works } from '@/data/content';

/** Recent works — React Bits Scroll Stack (cards pin and stack as you scroll) */
export default function Works() {
  return (
    <section id="works" className="relative z-10 bg-plum pb-24 text-white">
      <div className="flex items-end justify-between px-6 md:px-10">
        <h2 className="text-[clamp(2.6rem,6vw,5.4rem)] font-medium leading-none tracking-[-0.05em]">Recent works</h2>
        <span className="hidden text-[15px] text-white/50 md:block">({String(works.length).padStart(2, '0')})</span>
      </div>
      <ScrollStack useWindowScroll smoothScroll={false} itemDistance={120} itemStackDistance={28} stackPosition="16%" baseScale={0.86} itemScale={0.03} dimAmount={0.18} className="mt-10">
        {works.map((w, i) => (
          <ScrollStackItem key={w.title} itemClassName="!h-[min(70vh,560px)] !p-0 overflow-hidden" style={{ background: w.tone, color: '#121212' }}>
            <a href={w.href ?? '#'} className="group grid h-full md:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-between p-8 md:p-10">
                <div className="flex items-center justify-between text-[14px] text-plum/60">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>{w.year}</span>
                </div>
                <div>
                  <h3 className="text-[clamp(2.2rem,4.4vw,4rem)] font-medium leading-[0.95] tracking-[-0.05em]">{w.title}</h3>
                  <p className="mt-4 max-w-[380px] text-[16px] leading-snug text-plum/70">{w.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <span key={t} className="rounded-full border border-plum/15 px-3.5 py-1.5 text-[13px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-plum text-white transition-transform duration-300 group-hover:-rotate-45">→</span>
              </div>
              <div className="relative m-3 hidden overflow-hidden rounded-[22px] bg-white/40 md:block">
                {w.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={w.image} alt={w.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-[14px] text-plum/40">Project image</span>
                )}
              </div>
            </a>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}
