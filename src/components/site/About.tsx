import { siFigma, siHuggingface, siPython, siPytorch, siStreamlit } from 'simple-icons';
import { about } from '@/data/content';
import Dial from './Dial';
import Reveal from './Reveal';
import Wave from './Wave';

type Icon = { path: string; title: string };
// only icons listed here are bundled — add more from simple-icons when you need them
const ICONS: Record<string, Icon> = { siFigma, siHuggingface, siPython, siPytorch, siStreamlit };

function Tile({ name }: { name: string }) {
  const icon = ICONS[name];
  return (
    <span title={icon?.title} className="flex h-14 w-14 items-center justify-center rounded-[12px] border border-[#d6d6d6] bg-[#e6e6e6] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
      {icon && (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#a8a8a8]" aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
    </span>
  );
}

export default function About() {
  return (
    <Reveal id="about" className="bg-white px-6 pb-24 pt-28 md:px-10 md:pt-40">
      <p className="rv text-[14px] text-mute">{about.label}</p>
      <h2 className="rv mt-4 max-w-[720px] text-[clamp(2rem,3.6vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.02em]">{about.statement}</h2>
      <p className="rv mt-10 max-w-[520px] text-[14px] leading-relaxed">{about.body}</p>

      {/* control panel */}
      <div className="rv mt-20 rounded-[28px] border border-[#dedede] bg-[#e9e9e9] p-3 md:mt-28">
        <div className="overflow-hidden rounded-[20px] border border-[#dcdcdc] bg-[#f2f2f2]">
          <div className="grid grid-cols-2 border-b border-line md:grid-cols-4">
            {about.dials.map((d, i) => (
              <Dial key={d.key} letter={d.key} label={d.label} start={i * 7 - 10} />
            ))}
          </div>
          <div className="grid md:grid-cols-2">
            <div className="border-b border-line p-4 md:border-b-0 md:border-r">
              <Wave fields={about.fields} />
            </div>
            <div className="grid grid-cols-2 gap-6 p-6">
              <div>
                <p className="text-[13px] text-mute">Weapons of choice:</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {about.tools.map((t) => (
                    <Tile key={t} name={t} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[13px] text-mute">Projects being built:</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {about.building.map((t) => (
                    <Tile key={t} name={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
