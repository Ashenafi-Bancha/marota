import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionLabel, SplitReveal } from "../components/Reveal";
import { faqs } from "../content/site";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-28 sm:px-8 md:py-36 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionLabel index={7}>Questions</SectionLabel>
        <SplitReveal className="display mt-8 text-[clamp(2.4rem,4.6vw,4.2rem)] font-black uppercase" lines={["Good", <span key="q" className="text-brand">questions.</span>]} />
      </div>
      <div className="lg:col-span-8">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-t border-line last:border-b">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="display text-xl sm:text-2xl">{f.q}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-brand bg-brand text-paper" : "border-line-strong"}`}>
                  <Plus size={18} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 text-paper/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
