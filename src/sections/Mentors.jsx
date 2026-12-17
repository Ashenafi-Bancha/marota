import { SectionLabel, SplitReveal, FadeUp } from "../components/Reveal";
import { instructors } from "../content/site";

export default function Mentors() {
  return (
    <section id="mentors" className="relative bg-ink-2 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index={5}>The crew</SectionLabel>
            <SplitReveal
              className="display mt-8 text-[clamp(2.4rem,5.5vw,5rem)] font-black uppercase"
              lines={["Taught by people", <><span className="text-brand">who do the work.</span></>]}
            />
          </div>
          <p className="max-w-sm text-paper/70">
            Filmmakers, editors, designers and engineers who bring real projects into the classroom.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {instructors.map((p, i) => (
            <FadeUp key={p.name} delay={(i % 4) * 0.07}>
              <figure className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-3">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-3 top-3 h-2 w-2 rounded-full bg-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <figcaption className="mt-4">
                  <p className="display text-lg uppercase sm:text-xl">{p.name}</p>
                  <p className="mt-1 text-sm text-mute">{p.role}</p>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
