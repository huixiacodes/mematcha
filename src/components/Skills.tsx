import { skills } from "@/data/content";

const pastel = ["bg-baby-blue/40", "bg-lilac/40", "bg-blush/50"];

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  const loop = [...items, ...items];
  return (
    <div
      className={`flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] ${
        reverse ? "marquee-reverse" : ""
      }`}
    >
      <ul className="marquee-track flex shrink-0 gap-4 pr-4" style={{ ["--duration" as string]: duration }}>
        {loop.map((s, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className={`whitespace-nowrap rounded-full border border-white/80 px-6 py-3 text-lg ${pastel[i % 3]}`}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section aria-label="Skills and tools" className="space-y-4 py-10">
      <p className="mb-6 text-center text-sm uppercase tracking-[0.25em] text-muted">Tools & things I love</p>
      {skills.map((row, i) => (
        <Row key={i} items={row} reverse={i % 2 === 1} duration={i % 2 ? "48s" : "38s"} />
      ))}
    </section>
  );
}
