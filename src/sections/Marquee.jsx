import { disciplines } from "../content/site";

export default function Marquee() {
  const row = [...disciplines, ...disciplines];
  return (
    <div className="relative border-y border-line bg-ink-2 py-6" aria-label="Disciplines taught at Marota">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track" style={{ "--marquee-duration": "45s" }}>
          {row.map((d, i) => (
            <span key={i} className="display flex items-center gap-8 pr-8 text-3xl sm:text-5xl" aria-hidden={i >= disciplines.length}>
              <span className={i % 2 ? "text-outline" : "text-paper"}>{d}</span>
              <span className="text-brand text-2xl">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
