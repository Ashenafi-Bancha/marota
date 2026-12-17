import { SectionLabel, SplitReveal, FadeUp } from "../components/Reveal";
import { journey } from "../content/site";

export default function Journey() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index={4}>How you learn</SectionLabel>
          <SplitReveal
            className="display mt-8 text-[clamp(2.4rem,5vw,4.6rem)] font-black uppercase"
            lines={["From first frame", <><span className="text-brand">to final cut.</span></>]}
          />
        </div>
        <ol className="lg:col-span-7">
          {journey.map((step, i) => (
            <FadeUp as="li" key={step.title} delay={i * 0.08} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-line py-8 last:border-b">
              <span className="font-mono text-sm text-brand">SC.{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-2xl uppercase transition-transform duration-700 group-hover:translate-x-2 sm:text-3xl">{step.title}</h3>
                <p className="mt-2 max-w-lg text-paper/70">{step.detail}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
