'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { createAvatar } from './avatar/createAvatar';
import { about, avatar, badge, profile, projects } from '@/data/content';
import Clock from './Clock';
import Folder from './Folder';
import { focusProject } from './Projects';

const ModelViewer = dynamic(() => import('./rb/ModelViewer'), { ssr: false });
const Lanyard = dynamic(() => import('./rb/Lanyard'), { ssr: false });

/** bguillaume.info-style index: micro-type columns, folders, the walking avatar and a hanging badge. */
export default function About() {
  // built-in stylised avatar, unless a model file is set in content.ts
  const built = useMemo(() => (typeof window === 'undefined' || avatar.url ? null : createAvatar()), []);
  return (
    <section id="about" className="relative flex min-h-[100svh] flex-col bg-[#fafafa] px-6 pb-6 pt-24 text-[11px] uppercase leading-[1.45] tracking-[0.03em] text-[#0a0a0a] md:px-16">
      {/* top: four columns of micro type */}
      <div className="relative z-10 grid grid-cols-2 gap-6 md:grid-cols-4">
        <div>
          <p>{profile.name}.</p>
          <p className="text-[#737373]">{profile.role}.</p>
          <p>⟶ {profile.school}</p>
          <a href={`mailto:${profile.email}`} className="hover:underline">
            {profile.email}
          </a>
        </div>
        <p className="max-w-[260px]">{about.bio}</p>
        <div>
          <p className="mb-1 text-[#737373]">Working on</p>
          {about.workingOn.map((w) => (
            <p key={w.label} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: w.dot }} />
              {w.label}
            </p>
          ))}
        </div>
        <div className="md:text-right">
          <p>
            {profile.socials.map((s, i) => (
              <span key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:underline">
                  {s.label}
                </a>
                {i < profile.socials.length - 1 && ' | '}
              </span>
            ))}
          </p>
          <p className="mt-3 text-[#737373]">Stack</p>
          <p>{about.stack}</p>
          <p className="mt-3 text-[#737373]">Offline</p>
          <p>{about.offline}</p>
        </div>
      </div>

      {/* folders → jump to a project in the card stack */}
      <div className="relative z-10 mt-14 flex flex-wrap gap-3">
        {projects.map((p, i) => (
          <Folder key={p.title} label={p.tag} color={p.color} onClick={() => focusProject(i)} />
        ))}
        <Folder label="CV" color="#0a0a0a" onClick={() => window.open(profile.resumeUrl, '_blank')} />
      </div>

      {/* stage: hanging badge + walking avatar */}
      <div className="relative mt-4 flex flex-1 items-stretch">
        <div className="absolute inset-y-0 left-[-1.5rem] w-[55%] md:left-0 md:w-[40%]">
          <Lanyard
            frontImage={badge.front}
            backImage={badge.back}
            finish="glossy"
            metal="silver"
            strapColor="#2a1d3a"
            size={0.62}
            strapLength={0.42}
            breeze={0.6}
          />
        </div>
        <div className="relative mx-auto h-[62vh] min-h-[420px] w-full max-w-[560px]">
          <ModelViewer
            url={avatar.url || undefined}
            animation={avatar.animation || undefined}
            object={built?.root}
            onFrame={built ? (t) => built.update(t) : undefined}
            width="100%"
            height="100%"
            environment="none"
            autoRotate={false}
            startAngle={35}
            tilt={4}
            float={0}
            hoverTilt={0.05}
            fit={0.95}
            intro="rise"
            shadowOpacity={0.3}
          />
          <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-[#a3a3a3]">Drag to turn</p>
        </div>
      </div>

      {/* bottom line */}
      <div className="relative z-10 flex items-end justify-between pt-4">
        <span className="flex gap-5">
          <span className="hidden sm:inline">{profile.coords}</span>
          <span>{profile.location}</span>
          <Clock />
        </span>
        <span className="text-[#737373]">Updated {profile.updated}</span>
      </div>
    </section>
  );
}
