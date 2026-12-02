/** thin line icons, drawn to match the site's quiet style */
export function LineIcon({ name, className = 'h-10 w-10' }: { name: string; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round' as const };
  if (name === 'network')
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden>
        <g {...common}>
          <circle cx="20" cy="20" r="18.5" />
          {[[8, 13], [8, 27], [20, 8], [20, 20], [20, 32], [32, 14], [32, 26]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" />
          ))}
          <path d="M9.4 13.8 18.6 19.2M9.4 26.2 18.6 20.8M9.4 13 18.6 8.6M9.4 27 18.6 31.4M21.4 8.8 30.6 13.4M21.4 19.4 30.6 14.8M21.4 20.6 30.6 25.2M21.4 31.2 30.6 26.6" />
        </g>
      </svg>
    );
  if (name === 'spark')
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden>
        <g {...common}>
          <circle cx="20" cy="20" r="3" />
          <path d="M20 2v15M20 23v15M2 20h15M23 20h15M7.3 7.3l10.6 10.6M22.1 22.1l10.6 10.6M32.7 7.3 22.1 17.9M17.9 22.1 7.3 32.7" />
          <circle cx="20" cy="2" r="1.2" />
          <circle cx="38" cy="20" r="1.2" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <g {...common}>
        <path d="M20 4 36 12 20 20 4 12Z" />
        <path d="M4 19l16 8 16-8" />
        <path d="M4 26l16 8 16-8" />
      </g>
    </svg>
  );
}
