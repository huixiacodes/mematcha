'use client';

import StaggeredMenu from './rb/StaggeredMenu';
import GooeyNav from './rb/GooeyNav';
import { profile } from '@/data/content';

const items = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  return (
    <>
      {/* StaggeredMenu: wordmark left, "Menu" toggle right, full staggered panel */}
      <div className="pointer-events-none fixed inset-0 z-50">
        <StaggeredMenu
          isFixed
          position="right"
          logo={
            <a href="#top" className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#2a1d3a]">
              {profile.firstName}.
            </a>
          }
          items={items.map((i) => ({ label: i.label, ariaLabel: `Go to ${i.label}`, link: i.href }))}
          socialItems={profile.socials.map((s) => ({ label: s.name, link: s.href }))}
          colors={['#e6ddf1', '#ffc4d6']}
          accentColor="#ff5c8a"
          menuButtonColor="#2a1d3a"
          openMenuButtonColor="#2a1d3a"
          displaySocials
          displayItemNumbering
        />
      </div>
      {/* GooeyNav: quick jump links, top centre (desktop) */}
      <div className="fixed left-1/2 top-[1.35rem] z-[60] hidden -translate-x-1/2 md:block">
        <GooeyNav items={items} theme="light" size="sm" colors={['#ff5c8a', '#8a5cff', '#2f6bff', '#ffc4d6']} />
      </div>
    </>
  );
}
