import Scene from "../components/Scene";
import TiltCard from "../components/TiltCard";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";

export default function Mentors() {
  const { t, c } = useLang();
  return (
    <Scene id="mentors" index={6} title={t.titles.mentors}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SplitReveal
              className={headingClass}
              lines={[t.mentors.h1, <span key="e" className="text-brand">{t.mentors.h2}</span>]}
            />
          </div>
          <p className="max-w-sm text-paper/70">
            {t.mentors.sub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-y-10 sm:mt-16 sm:grid-cols-2 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {c.instructors.map((p, i) => (
            <FadeUp key={p.name} delay={(i % 4) * 0.07}>
              <figure className="group">
                <TiltCard className="!rounded-xl !border-0" max={6}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-3 max-sm:aspect-square">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-3 top-3 h-2 w-2 rounded-full bg-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                </TiltCard>
                <figcaption className="mt-4">
                  <p className="display text-base uppercase sm:text-lg">{p.name}</p>
                  <p className="mt-1 text-sm text-mute">{p.role}</p>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
    </Scene>
  );
}
