import Scene from "../components/Scene";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";

export default function Journey() {
  const { t, c } = useLang();
  return (
    <Scene index={5} title={t.titles.journey} tone="ink-2">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitReveal
            className={headingClass}
            lines={[t.journey.h1, <span key="e" className="text-brand">{t.journey.h2}</span>]}
          />
        </div>
        <ol className="lg:col-span-7">
          {c.journey.map((step, i) => (
            <FadeUp as="li" key={i} delay={i * 0.08} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-8 last:border-b">
              <span className="font-mono text-sm text-brand">SC.{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-xl uppercase transition-transform duration-700 group-hover:translate-x-2 sm:text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-lg text-paper/70">{step.detail}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </Scene>
  );
}
