import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionLabel } from "../components/Reveal";
import { testimonials } from "../content/site";

const ease = [0.22, 1, 0.36, 1];

export default function Voices() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused]);

  const t = testimonials[i];

  return (
    <section
      className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SectionLabel index={6}>Graduates</SectionLabel>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <span className="display block text-[7rem] leading-[0.6] text-brand sm:text-[10rem]" aria-hidden="true">“</span>
          <div className="relative min-h-[15rem] sm:min-h-[13rem]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.8, ease }}
              >
                <p className="italic-serif text-[clamp(1.7rem,3.4vw,3.2rem)] leading-[1.15] text-paper">{t.quote}</p>
                <footer className="mt-8 flex items-center gap-4">
                  <img src={t.img} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-brand" />
                  <div>
                    <p className="display text-lg uppercase">{t.name}</p>
                    <p className="text-sm text-mute">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex gap-3 self-end lg:col-span-3 lg:flex-col" role="tablist" aria-label="Choose a testimonial">
          {testimonials.map((x, idx) => (
            <button
              key={x.name}
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`group relative flex items-center gap-3 overflow-hidden rounded-full border p-1.5 pr-4 text-left transition-colors duration-500 lg:rounded-xl ${
                idx === i ? "border-brand/60" : "border-line hover:border-line-strong"
              }`}
            >
              <img src={x.img} alt="" className="h-9 w-9 rounded-full object-cover" />
              <span className="hidden text-sm lg:block">{x.name}</span>
              {idx === i && !paused && (
                <motion.span
                  className="absolute bottom-0 left-0 h-[2px] bg-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 7, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
