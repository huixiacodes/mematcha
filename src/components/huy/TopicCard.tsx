'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import type { HeadTopic } from '@/data/content';

/**
 * The polaroid-style story card. Motion matches the reference:
 * pops in next to the head already tilted, then wobbles like a spring
 * (tilt one way, then the other, smaller each time) and settles at a slight tilt.
 */
export default function TopicCard({ topic, fallbackImage, onClose }: { topic: HeadTopic | null; fallbackImage?: string; onClose: () => void }) {
  const card = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<{ t: HeadTopic; img?: string } | null>(null);

  // open / swap / close
  useEffect(() => {
    const el = card.current;
    if (topic) {
      setShown({ t: topic, img: topic.image || fallbackImage }); // eslint-disable-line react-hooks/set-state-in-effect
      return;
    }
    if (el && shown) {
      gsap.to(el, {
        rotate: 9,
        y: 60,
        x: 40,
        scale: 0.9,
        autoAlpha: 0,
        duration: 0.32,
        ease: 'power2.in',
        onComplete: () => setShown(null),
      });
    }
  }, [topic, fallbackImage]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = card.current;
    if (!el || !shown || !topic) return;
    gsap.killTweensOf(el);
    const tl = gsap.timeline();
    tl.fromTo(el, { x: 70, y: 18, scale: 0.94, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.18, ease: 'power2.out' }, 0)
      // springy wobble that settles at -3°
      .fromTo(el, { rotate: 10 }, { rotate: -3, duration: 1.1, ease: 'elastic.out(1.15, 0.28)' }, 0);
    return () => {
      tl.kill();
    };
  }, [shown, topic]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (typeof document === 'undefined' || !shown) return null;
  const { t, img } = shown;

  return createPortal(
    <div
      ref={card}
      role="dialog"
      aria-label={t.title}
      title="Click to close"
      onClick={onClose}
      data-own-scroll className="invisible fixed cursor-pointer left-[4vw] top-[10vh] z-[60] flex max-h-[84vh] w-[min(440px,88vw)] flex-col origin-[60%_70%] bg-white p-4 pb-5 opacity-0 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] md:left-[10.5vw] md:top-[8vh] md:w-[min(440px,31vw)]"
    >
      <div className="relative flex aspect-[4/3] shrink-0 items-center justify-center overflow-hidden bg-[#f7f5f2]">
        {img && <img src={img} alt="" className={t.image ? 'h-full w-full object-cover' : 'h-[72%] w-auto object-contain'} draggable={false} />}
        {t.credit && <span className="absolute bottom-1.5 right-2 bg-white/80 px-1.5 py-0.5 text-[10px] text-[#444]">{t.credit}</span>}
      </div>
      <h3 className="font-display mt-6 shrink-0 px-3 text-[clamp(2rem,3.4vw,3rem)] font-medium uppercase leading-none tracking-[-0.01em] text-[#111]">
        {t.title} <span className="text-[0.8em]">{t.emoji}</span>
      </h3>
      <div className="mt-5 min-h-0 space-y-3 overflow-y-auto overscroll-contain px-3 text-[13px] leading-[1.45] text-[#222]">
        {t.text.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {t.signature && <p className="pt-1">{t.signature}</p>}
      </div>
      <button type="button" onClick={(e) => { e.stopPropagation(); onClose(); }} className="ml-auto mt-4 flex shrink-0 items-center gap-1.5 px-3 text-[13px] text-[#111] hover:opacity-60">
        Close <span className="text-[16px] leading-none">✕</span>
      </button>
    </div>,
    document.body
  );
}
