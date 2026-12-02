'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { aboutScreen, headTopics } from '@/data/content';
import TopicCard from './TopicCard';
import { HEAD_ITEMS, HEAD_OPEN } from './headItems';
// (HEAD_OPEN.y marks where objects emerge in the original drawing's coordinates)

/**
 * Evelyn's illustrated head.
 * - idle: the head leans gently toward the cursor
 * - hover: the speech bubble pops up
 * - click the face: the head pops open and everything inside bursts out and floats
 * - click an item: it does a little jump-spin
 * - click again: everything tumbles back in
 */
export default function HeadStage({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const closed = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<'center' | 'left' | 'right'>('center');
  const [blink, setBlink] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [topicKey, setTopicKey] = useState<string | null>(null);
  const floats = useRef<gsap.core.Tween[]>([]);

  // eyes follow the cursor (separate drawings), plus a blink every few seconds
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = closed.current?.getBoundingClientRect();
      if (!r) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      // face-left.webp looks toward the viewer's right, face-right.webp toward the viewer's left
      setLook(dx > 0.08 ? 'left' : dx < -0.08 ? 'right' : 'center');
    };
    window.addEventListener('pointermove', move);
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 2400 + Math.random() * 2600);
    };
    loop();
    return () => {
      window.removeEventListener('pointermove', move);
      window.clearTimeout(t);
    };
  }, []);
  const face = hover ? 'hover' : blink ? 'blink' : look;

  // lean toward the cursor
  useEffect(() => {
    const el = root.current?.querySelector('.hs-lean');
    if (!el) return;
    const rx = gsap.quickTo(el, 'rotate', { duration: 0.8, ease: 'power3' });
    const tx = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' });
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      rx(nx * 6);
      tx(nx * 14);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  // reset when leaving the About screen
  useEffect(() => {
    if (!active && open) setOpen(false); // eslint-disable-line react-hooks/set-state-in-effect
    if (!open) setTopicKey(null);
  }, [active, open]);

  // open / close choreography
  useEffect(() => {
    const q = gsap.utils.selector(root);
    floats.current.forEach((t) => t.kill());
    floats.current = [];
    const items = q('.hs-item');
    // items start inside the rim of the head
    const origin = (el: Element) => {
      const h = el as HTMLElement;
      const it = HEAD_ITEMS[Number(h.dataset.i)];
      const sw = root.current!.offsetWidth;
      const sh = root.current!.offsetHeight;
      return {
        x: ((50 - (it.x + it.w / 2)) / 100) * sw,
        y: ((HEAD_OPEN.y + 4 - it.y) / 100) * sh - h.offsetHeight / 2,
      };
    };
    const op1 = q('.op-1'), op2 = q('.op-2'), body = q('.op-body'), lid = q('.op-lid');
    if (open) {
      const tl = gsap.timeline();
      // squash (bracing) → lid lifting → lid pops off while everything bursts out
      tl.set(q('.hs-open'), { autoAlpha: 1 })
        .set(closed.current, { autoAlpha: 0 })
        .set([op2, body, lid], { autoAlpha: 0 })
        .fromTo(op1, { autoAlpha: 1, scaleY: 0.9, scaleX: 1.06 }, { scaleY: 1, scaleX: 1, duration: 0.16, ease: 'power2.out' })
        .set(op1, { autoAlpha: 0 })
        .set(op2, { autoAlpha: 1 })
        .set(op2, { autoAlpha: 0 }, '+=0.13')
        .set([body, lid], { autoAlpha: 1, x: 0, y: 0, rotate: 0 })
        .fromTo(body, { scaleY: 1.06, scaleX: 0.96 }, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1,0.5)' })
        .to(lid, { y: -140, x: -70, rotate: -40, autoAlpha: 0, duration: 0.75, ease: 'power2.out' }, '<')
        .fromTo(
          items,
          {
            x: (_, el) => origin(el).x,
            y: (_, el) => origin(el).y,
            scale: 0.1,
            rotate: () => gsap.utils.random(-120, 120),
            autoAlpha: 0,
          },
          { x: 0, y: 0, scale: 1, rotate: 0, autoAlpha: 1, duration: 0.95, ease: 'back.out(1.5)', stagger: { each: 0.03, from: 'end' } },
          '<0.02'
        )
        .add(() => {
          floats.current = items.map((el, i) =>
            gsap.to(el, {
              y: i % 2 ? -7 : 7,
              rotate: i % 3 === 0 ? 3 : -3,
              duration: 1.8 + (i % 5) * 0.3,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            })
          );
        });
      return () => {
        tl.kill();
      };
    }
    const tl = gsap.timeline();
    tl.to(items, {
      x: (_, el) => origin(el).x,
      y: (_, el) => origin(el).y,
      scale: 0.1,
      rotate: () => gsap.utils.random(-90, 90),
      autoAlpha: 0,
      duration: 0.5,
      ease: 'power3.in',
      stagger: { each: 0.015 },
    })
      // lid drops back on, then the head closes up
      .to(lid, { y: 0, x: 0, rotate: 0, autoAlpha: 1, duration: 0.3, ease: 'power2.in' }, '-=0.15')
      .set([body, lid], { autoAlpha: 0 })
      .set(op2, { autoAlpha: 1 })
      .set(op2, { autoAlpha: 0 }, '+=0.1')
      .set(op1, { autoAlpha: 1 })
      .set(op1, { autoAlpha: 0 }, '+=0.1')
      .set(q('.hs-open'), { autoAlpha: 0 })
      .fromTo(closed.current, { autoAlpha: 1, scaleY: 0.9, scaleX: 1.06 }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1,0.5)' });
    return () => {
      tl.kill();
    };
  }, [open]);

  const jump = (el: HTMLElement) => {
    gsap.timeline()
      .to(el, { y: '-=28', rotate: '+=360', scale: 1.15, duration: 0.45, ease: 'power2.out' })
      .to(el, { y: '+=28', scale: 1, duration: 0.6, ease: 'bounce.out' });
  };

  return (
    <div ref={root} className="absolute bottom-0 left-1/2 aspect-[1024/1536] h-[min(56vh,130vw)] -translate-x-1/2 md:left-[35%] md:h-[min(80vh,960px)] lg:left-[41%] lg:h-[min(88vh,960px)]">
      <div className="hs-lean absolute inset-0 origin-bottom">
        {/* closed head */}
        <button
          type="button"
          aria-label="Open my head"
          onClick={() => setOpen(true)}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          className={`absolute left-[14%] top-[42%] w-[72%] origin-bottom cursor-pointer ${open ? 'pointer-events-none' : ''}`}
        >
          <div ref={closed} className="relative aspect-[800/840] w-full origin-bottom">
            {(['center', 'left', 'right', 'blink', 'hover'] as const).map((f) => (
              <img
                key={f}
                src={`/art/face-${f}.webp`}
                alt={f === 'center' ? 'Evelyn' : ''}
                className={`absolute inset-0 h-full w-full select-none ${face === f ? 'visible' : 'invisible'}`}
                draggable={false}
              />
            ))}
          </div>
        </button>

        {/* opening frames (aligned to the closed head; extra room above for the lid) */}
        <button
          type="button"
          aria-label="Close my head"
          onClick={() => setOpen(false)}
          className="hs-open invisible absolute left-[14%] top-[21.6%] aspect-[800/1180] w-[72%] cursor-pointer opacity-0"
        >
          {['op-1', 'op-2', 'op-body', 'op-lid'].map((c) => (
            <img
              key={c}
              src={`/art/${c === 'op-1' ? 'open-1' : c === 'op-2' ? 'open-2' : c === 'op-body' ? 'open-body' : 'open-lid'}.webp`}
              alt=""
              className={`${c} invisible absolute inset-0 h-full w-full origin-bottom select-none opacity-0`}
              draggable={false}
            />
          ))}
        </button>
        {/* objects sit 4.5% higher than in the original drawing so they rise out of the new rim */}
        <div className="pointer-events-none absolute inset-0 -translate-y-[4.5%] [&>*]:pointer-events-auto">
        {HEAD_ITEMS.map((it, i) => {
          const key = it.src.split('/').pop()!.replace('.webp', '');
          const topic = headTopics[key];
          return (
          <img
            key={it.src}
            data-i={i}
            src={it.src}
            alt={topic ? topic.title : ''}
            title={topic ? topic.title : undefined}
            draggable={false}
            onClick={(e) => {
              jump(e.currentTarget);
              if (topic) setTopicKey(key);
            }}
            className={`hs-item invisible absolute cursor-pointer select-none opacity-0 ${topic ? 'hover:drop-shadow-[0_6px_10px_rgba(122,60,255,0.35)]' : ''}`}
            style={{ left: `${it.x}%`, top: `${it.y}%`, width: `${it.w}%` }}
          />
          );
        })}
        </div>
      </div>

      {/* speech bubble on hover */}
      <div
        className={`pointer-events-none absolute right-[86%] top-[36%] hidden origin-right bg-[#111] px-6 py-5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:block ${
          hover && !open ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        <p className="font-display w-max max-w-[300px] text-[clamp(1.3rem,2.1vw,2rem)] uppercase leading-[1.08] text-[#ececec]">{aboutScreen.bubble}</p>
        <span className="absolute -right-3 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[12px] border-l-[14px] border-y-transparent border-l-[#111]" />
      </div>
      <TopicCard topic={topicKey ? headTopics[topicKey] : null} fallbackImage={topicKey ? `/art/${topicKey}.webp` : undefined} onClose={() => setTopicKey(null)} />
      <p className={`absolute left-1/2 top-[30%] -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.12em] text-[#777] transition-opacity duration-500 ${open ? 'opacity-0' : 'opacity-100'}`}>
        Click my head
      </p>
    </div>
  );
}
