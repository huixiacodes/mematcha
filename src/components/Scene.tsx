// Hand-drawn SVG pieces for the dusk landscape (shared by the hero and the night footer).

/** deterministic pseudo-random so server and client render the same scene */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Glint({ x, y, r = 4, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) {
  return (
    <path
      className="sparkle"
      style={{ animationDelay: `${delay}s`, transformBox: "fill-box", transformOrigin: "center" }}
      d={`M${x} ${y - r} C${x + r * 0.15} ${y - r * 0.15} ${x + r * 0.15} ${y - r * 0.15} ${x + r} ${y} C${x + r * 0.15} ${y + r * 0.15} ${x + r * 0.15} ${y + r * 0.15} ${x} ${y + r} C${x - r * 0.15} ${y + r * 0.15} ${x - r * 0.15} ${y + r * 0.15} ${x - r} ${y} C${x - r * 0.15} ${y - r * 0.15} ${x - r * 0.15} ${y - r * 0.15} ${x} ${y - r}Z`}
      fill="#fffdf6"
    />
  );
}

/** A lone bare tree with little star-lights caught in its branches. */
export function Tree({ x, y, s = 1, color = "#5e5866", lights = true }: { x: number; y: number; s?: number; color?: string; lights?: boolean }) {
  const glints: [number, number, number][] = [
    [-34, -96, 4], [30, -104, 3.5], [-10, -124, 3], [44, -78, 3], [-46, -70, 3.5], [14, -132, 2.6], [-22, -110, 2.4], [52, -96, 2.4],
    [-30, 8, 3], [-8, 14, 3.6], [18, 10, 3], [40, 18, 2.6], [-50, 20, 2.4], [4, 26, 2.2], [60, 6, 2.2],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke={color} strokeLinecap="round" fill="none">
        <path d="M0 0 C-1 -40 2 -80 -1 -128" strokeWidth="4.5" />
        <path d="M0 -40 C-14 -52 -26 -60 -46 -70" strokeWidth="2.4" />
        <path d="M-1 -58 C14 -66 30 -72 44 -78" strokeWidth="2.4" />
        <path d="M-1 -78 C-12 -86 -22 -92 -34 -96" strokeWidth="2" />
        <path d="M0 -84 C10 -92 22 -98 30 -104" strokeWidth="2" />
        <path d="M-1 -100 C-6 -108 -8 -116 -10 -124" strokeWidth="1.6" />
        <path d="M-1 -106 C4 -116 10 -124 14 -132" strokeWidth="1.4" />
        <path d="M-22 -60 C-24 -70 -24 -76 -22 -84" strokeWidth="1.4" />
        <path d="M24 -70 C34 -78 44 -86 52 -96" strokeWidth="1.4" />
        <path d="M-30 -64 C-36 -70 -42 -72 -50 -74" strokeWidth="1.2" />
        <path d="M-14 -88 C-18 -100 -22 -104 -22 -110" strokeWidth="1.2" />
      </g>
      {lights && glints.map(([gx, gy, r], i) => <Glint key={i} x={gx} y={gy} r={r} delay={(i * 0.37) % 3} />)}
    </g>
  );
}

/** Small deer standing in the meadow, looking toward the horizon. */
export function Deer({ x, y, s = 1, color = "#b8744c", belly = "#e8c29f" }: { x: number; y: number; s?: number; color?: string; belly?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs */}
      <g stroke={color} strokeWidth="2.6" strokeLinecap="round">
        <path d="M-14 4 L-16 26" />
        <path d="M-8 5 L-7 27" />
        <path d="M12 4 L13 26" />
        <path d="M17 3 L20 25" />
      </g>
      {/* body */}
      <ellipse cx="2" cy="0" rx="22" ry="9" fill={color} />
      <ellipse cx="2" cy="4" rx="16" ry="4" fill={belly} opacity=".7" />
      <path d="M-21 -3 q-6 -3 -6 2 q2 3 6 2" fill="#f4e4d0" />
      {/* neck + head */}
      <path d="M14 -4 C18 -14 20 -22 22 -28 L28 -26 C27 -18 25 -8 22 0 Z" fill={color} />
      <path d="M20 -30 C24 -34 32 -33 36 -28 C37 -25 34 -23 30 -24 C26 -24 22 -25 20 -30 Z" fill={color} />
      <circle cx="36.5" cy="-27.5" r="1.2" fill="#3b2c26" />
      {/* ears + little antlers */}
      <path d="M21 -31 C16 -36 14 -40 16 -41 C20 -40 23 -36 23 -32 Z" fill={color} />
      <path d="M25 -32 C26 -38 30 -41 32 -40 C32 -37 29 -33 27 -31 Z" fill={color} />
      <g stroke="#7a5640" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M22 -33 C21 -40 20 -44 18 -47 M21 -40 L24 -43" />
        <path d="M26 -33 C27 -40 29 -43 31 -46 M28 -40 L31 -41" />
      </g>
    </g>
  );
}

/** Scattered white meadow flowers (cotton grass), denser and bigger near the viewer. */
export function Flowers({ top, bottom, count = 150, seed = 7 }: { top: number; bottom: number; count?: number; seed?: number }) {
  const r = rng(seed);
  const items = Array.from({ length: count }, () => {
    const t = r();
    const y = top + Math.pow(t, 0.8) * (bottom - top);
    const depth = (y - top) / (bottom - top);
    return { x: r() * 1440, y, rx: 1.2 + depth * 4.5, op: 0.55 + r() * 0.45, stem: 3 + depth * 14, lilac: r() < 0.06 };
  });
  return (
    <g>
      {items.map((f, i) =>
        f.lilac ? (
          <g key={i}>
            <path d={`M${f.x} ${f.y + f.stem} L${f.x} ${f.y - f.rx * 2}`} stroke="#7c86b8" strokeWidth={f.rx * 0.9} strokeLinecap="round" opacity=".75" />
          </g>
        ) : (
          <g key={i} opacity={f.op}>
            <path d={`M${f.x} ${f.y} L${f.x + 0.6} ${f.y + f.stem}`} stroke="#7d8d6a" strokeWidth={Math.max(0.6, f.rx * 0.25)} />
            <ellipse cx={f.x} cy={f.y} rx={f.rx} ry={f.rx * 1.25} fill="#fbfaf4" />
          </g>
        )
      )}
    </g>
  );
}

export const MOUNTAINS =
  "M0 470 L60 440 L110 452 L170 402 L210 420 L262 390 L300 428 L360 410 L420 446 L480 418 L540 436 L600 404 L644 378 L690 410 L732 396 L782 430 L842 398 L884 370 L932 408 L990 426 L1042 400 L1100 438 L1160 412 L1220 430 L1282 404 L1340 438 L1400 422 L1440 444 L1440 600 L0 600 Z";
