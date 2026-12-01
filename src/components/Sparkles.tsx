/** Twinkling 4-point stars, like the sparkles around the fawn. Positions are fixed (no hydration mismatch). */
const STARS = [
  [6, 18, 10, 0], [14, 72, 7, 1.2], [22, 38, 5, 2.1], [31, 86, 9, 0.6], [38, 12, 6, 1.7],
  [47, 64, 4, 2.6], [55, 26, 8, 0.3], [63, 82, 6, 1.4], [71, 14, 9, 2.2], [78, 52, 5, 0.9],
  [86, 30, 7, 1.9], [92, 76, 10, 0.2], [96, 8, 5, 2.8], [3, 52, 6, 2.4], [44, 92, 7, 1.1],
  [68, 44, 4, 0.5], [26, 6, 5, 1.6], [88, 92, 6, 2.0],
] as const;

export function Star({ size = 10, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  );
}

export default function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {STARS.map(([x, y, s, d], i) => (
        <span
          key={i}
          className="sparkle absolute text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }}
        >
          <Star size={s * 1.6} />
        </span>
      ))}
    </div>
  );
}
