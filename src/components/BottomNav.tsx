'use client';

import { useEffect, useState } from 'react';
import GooeyNav from './rb/GooeyNav';

const items = [
  { label: 'HOME', href: '#home' },
  { label: 'WORKS', href: '#works' },
  { label: 'ABOUT', href: '#about' },
];

/** floating pill nav at the bottom (React Bits Gooey Nav), following the section in view */
export default function BottomNav() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const ids = ['home', 'works', 'about'];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.indexOf(e.target.id));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const on = () => setSmall(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap [&_ul]:flex-nowrap">
      <GooeyNav items={items} activeIndex={active} onChange={(i) => setActive(i)} theme="light" size={small ? 'sm' : 'md'} color="#9fd4ff" activeTextColor="#121212" colors={['#9fd4ff', '#6cbcff', '#d6eeff', '#3ba3f5']} />
    </div>
  );
}
