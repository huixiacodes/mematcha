'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/** fades `.rv` children up as they scroll into view */
export default function Reveal({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const els = gsap.utils.toArray<HTMLElement>('.rv');
      gsap.set(els, { y: 30, opacity: 0 });
      ScrollTrigger.batch(els, {
        start: 'top 92%',
        once: true,
        onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.07 }),
      });
    },
    { scope: ref }
  );
  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
