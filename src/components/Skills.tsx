import { skills } from "@/data/content";

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  const loop = [...items, ...items];
  return (
    <div
      className={`flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] ${
        reverse ? "marquee-reverse" : ""
      }`}
    >
      <ul className="marquee-track flex shrink-0 items-center" style={{ ["--duration" as string]: duration }}>
        {loop.map((s, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex items-center whitespace-nowrap">
            <span className={`px-6 font-serif text-4xl md:text-5xl ${i % 2 ? "italic text-ink/45" : "text-ink/80"}`}>{s}</span>
            <span className="text-sm text-baby-blue">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section aria-label="Skills and tools" className="space-y-4 py-12">
      <p className="mb-6 text-center text-xs uppercase tracking-[0.35em] text-muted">Tools I work with</p>
      {skills.map((row, i) => (
        <Row key={i} items={row} reverse={i % 2 === 1} duration={i % 2 ? "70s" : "56s"} />
      ))}
    </section>
  );
}
