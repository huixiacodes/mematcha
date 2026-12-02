import { projects } from '@/data/content';
import Reveal from './Reveal';

export default function Work() {
  const cols = 3;
  const perCol = Math.ceil((projects.length + 1) / cols);
  const rows = [...projects.map((p, i) => ({ n: String(i + 1).padStart(2, '0'), title: p.title, tags: p.tags, id: `p-${i}` })), { n: '(+)', title: 'New project', tags: [] as string[], id: 'contact' }];

  return (
    <Reveal id="work" className="bg-white px-6 pb-28 md:px-10">
      {/* index */}
      <div className="grid gap-x-20 md:grid-cols-3">
        {Array.from({ length: cols }, (_, c) => (
          <ul key={c}>
            {rows.slice(c * perCol, c * perCol + perCol).map((r) => (
              <li key={r.n} className="rv border-b border-line">
                <a href={`#${r.id}`} className={`group flex items-center gap-6 py-3.5 text-[15px] ${r.n === '(+)' ? 'text-mute' : ''}`}>
                  <span className="w-6 text-mute">{r.n}</span>
                  <span className="flex-1 transition-transform duration-300 group-hover:translate-x-1">{r.title}</span>
                  <span className="flex gap-1">
                    {r.tags.map((t, i) => (
                      <span key={i} className="h-2 w-2" style={{ background: t }} />
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* case studies */}
      <div className="mt-28">
        {projects.map((p, i) => (
          <article key={p.title} id={`p-${i}`} className="rv grid gap-8 border-t border-[#cfcfcf] py-6 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col">
              <h3 className="text-[26px] font-normal tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-1 text-[13px] text-mute">{p.years}</p>
              <div className="mt-8 max-w-[480px] space-y-4 text-[15px] leading-relaxed text-[#7a7a7a]">
                {p.description.map((d, k) => (
                  <p key={k}>{d}</p>
                ))}
              </div>
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit rounded-full bg-[#efefef] px-6 py-3 text-[14px] font-medium transition hover:bg-[#e3e3e3]">
                  {p.link.label}
                </a>
              )}
            </div>
            <div className="group relative aspect-[1.6] overflow-hidden rounded-[20px]" style={{ background: p.tone }}>
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-[13px] text-mute">Project image — add in content.ts</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
