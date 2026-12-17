import Scene from "../components/Scene";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import { journey } from "../content/site";

export default function Journey() {
  return (
    <Scene index={4} title="How you learn" tone="ink-2">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitReveal
            className={headingClass}
            lines={["From first frame", <><span className="text-brand">to final cut.</span></>]}
          />
        </div>
        <ol className="lg:col-span-7">
          {journey.map((step, i) => (
            <FadeUp as="li" key={step.title} delay={i * 0.08} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-8 last:border-b">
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
