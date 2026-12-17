/** Marota wordmark — film-strip mark + MAROTA | FILM & SOFTWARE COLLEGE, after the official poster. */
export function FilmStripMark({ className = "" }) {
  return (
    <svg viewBox="0 0 14 40" className={className} aria-hidden="true">
      <rect width="14" height="40" rx="1.5" fill="currentColor" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <rect x="1.6" y={2.2 + i * 6.4} width="2.6" height="3.4" rx="0.6" fill="var(--color-ink)" />
          <rect x="9.8" y={2.2 + i * 6.4} width="2.6" height="3.4" rx="0.6" fill="var(--color-ink)" />
        </g>
      ))}
      <rect x="5.4" y="2" width="3.2" height="36" fill="var(--color-brand)" />
    </svg>
  );
}

export default function Wordmark({ size = "md" }) {
  const big = size === "lg";
  return (
    <span className="flex items-center gap-2.5">
      <FilmStripMark className={`${big ? "h-14" : "h-9"} w-auto text-paper`} />
      <span className={`display ${big ? "text-5xl" : "text-[1.6rem]"} font-black uppercase leading-none tracking-[-0.04em]`}>
        Marota
      </span>
      <span className={`${big ? "h-12" : "h-8"} w-px bg-line-strong`} />
      <span className={`display ${big ? "text-base" : "text-[0.62rem]"} font-extrabold uppercase leading-[1.05] tracking-[0.02em]`}>
        <span className="block text-brand">Film &amp; Software</span>
        <span className="block">College</span>
      </span>
    </span>
  );
}
