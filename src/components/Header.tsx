'use client';

import StaggeredMenu from './rb/StaggeredMenu';
import { profile } from '@/data/content';

const items = [
  { label: 'Home', ariaLabel: 'Go to home', link: '#home' },
  { label: 'About', ariaLabel: 'Go to about', link: '#about' },
  { label: 'Works', ariaLabel: 'Go to works', link: '#works' },
  { label: 'Contact', ariaLabel: 'Go to contact', link: '#contact' },
];

/** name (left) + Staggered Menu (right) + a Contact pill */
export default function Header() {
  return (
    <>
      <div className="sm-site pointer-events-none fixed inset-0 z-50">
        <StaggeredMenu
          isFixed
          position="right"
          logo={
            <a href="#home" className="rounded-full bg-white/85 px-5 py-2.5 text-[17px] font-medium tracking-[-0.03em] text-ink backdrop-blur-[10px]">
              {profile.name}
            </a>
          }
          items={items}
          socialItems={profile.links.map((l) => ({ label: l.label, link: l.href }))}
          colors={['#9fd4ff', '#17231d']}
          accentColor="#6cbcff"
          menuButtonColor="#121212"
          openMenuButtonColor="#121212"
          displaySocials
          displayItemNumbering
        />
      </div>
      <a
        href="#contact"
        className="group fixed right-[8.5rem] top-[1.45rem] z-[55] hidden items-center gap-3 rounded-full bg-lilac-300 py-2.5 pl-5 pr-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-violet md:flex"
      >
        Contact
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/70 transition-transform duration-300 group-hover:rotate-[-45deg]">→</span>
      </a>
      {/* menu toggle readable on light and dark sections */}
      <style>{`
        .sm-site .sm-toggle { background: rgba(255,255,255,0.85); padding: 0.85em 1.2em; border-radius: 999px; backdrop-filter: blur(10px); color: #121212 !important; }
        .sm-site .staggered-menu-header { padding: 1.4rem 1.5rem; }
      `}</style>
    </>
  );
}
