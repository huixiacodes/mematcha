import BorderGlow from './rb/BorderGlow';
import Clock from './Clock';
import { profile } from '@/data/content';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#fafafa] px-6 pb-8 pt-20 md:px-16">
      <BorderGlow borderRadius={28} backgroundColor="#0a0a0a" colors={['#ff5c8a', '#8a5cff', '#ffc4d6']} glowColor="330 90 75">
        <div className="flex flex-col gap-10 p-8 text-white md:flex-row md:items-end md:justify-between md:p-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.06em] text-white/50">Contact</p>
            <h2 className="mt-4 text-[clamp(2.4rem,6vw,5rem)] font-normal leading-[1] tracking-[-0.04em]">
              Let&apos;s grow
              <br />
              something together.
            </h2>
          </div>
          <div className="text-[13px]">
            <a href={`mailto:${profile.email}`} className="block text-lg underline underline-offset-4">
              {profile.email}
            </a>
            <p className="mt-3 flex gap-4 text-white/70">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                  {s.name} ↗
                </a>
              ))}
            </p>
          </div>
        </div>
      </BorderGlow>
      <div className="mt-8 flex justify-between text-[11px] uppercase tracking-[0.04em] text-[#737373]">
        <span>© 2026 {profile.name}</span>
        <span>
          {profile.location} · <Clock />
        </span>
      </div>
    </section>
  );
}
