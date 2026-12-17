import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import Scene from "../components/Scene";
import { SplitReveal, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const { t, c } = useLang();
  return (
    <Scene id="faq" index={8} title={t.titles.faq}>
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SplitReveal className={headingClass} lines={[t.faq.h1, <span key="q" className="text-brand">{t.faq.h2}</span>]} />
      </div>
      <div className="lg:col-span-8">
        {c.faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-t border-line last:border-b">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="display text-base sm:text-lg">{f.q}</span>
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
    </div>
    </Scene>
  );
}
