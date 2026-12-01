import {
  siApachespark, siDocker, siFastapi, siFigma, siGit, siHuggingface, siJupyter, siLangchain, siMysql,
  siNextdotjs, siNumpy, siPandas, siPlotly, siPostgresql, siPython, siPytorch, siR, siReact,
  siScikitlearn, siStreamlit, siTypescript,
} from "simple-icons";
import Reveal, { SectionHead } from "./Reveal";
import { toolGroups } from "@/data/content";

type Icon = { path: string; hex: string; title: string };
// Only icons listed here are bundled. Add more from simple-icons as you need them.
const ICONS: Record<string, Icon> = {
  siApachespark, siDocker, siFastapi, siFigma, siGit, siHuggingface, siJupyter, siLangchain, siMysql,
  siNextdotjs, siNumpy, siPandas, siPlotly, siPostgresql, siPython, siPytorch, siR, siReact,
  siScikitlearn, siStreamlit, siTypescript,
};

export default function Skills() {
  return (
    <section id="toolkit" className="relative px-6 pb-28 md:pb-40">
      <Reveal className="mx-auto max-w-5xl">
        <SectionHead eyebrow="Toolkit" title="The tools I reach for." sub="From notebook to production — the stack behind my work." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolGroups.map((g) => (
            <article key={g.title} className="reveal tile p-7">
              <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>
              <p className="mt-1 text-sm text-white/55">{g.caption}</p>
              <ul className="mt-6 space-y-1">
                {g.tools.map((t) => {
                  const icon = t.icon ? ICONS[t.icon] : undefined;
                  return (
                    <li key={t.name} className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-white/5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.07] transition-colors group-hover:bg-white/90">
                        {icon ? (
                          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white/75 transition-[fill] duration-300" style={{ ["--brand" as string]: `#${icon.hex}` }} aria-hidden>
                            <path d={icon.path} className="group-hover:fill-[var(--brand)]" />
                          </svg>
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                        )}
                      </span>
                      <span className="text-[15px] font-medium text-white/90">{t.name}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
