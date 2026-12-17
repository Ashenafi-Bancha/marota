import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useLang } from "../i18n/LanguageProvider";

const ease = [0.22, 1, 0.36, 1];

/** Clapperboard: the striped arm snaps shut when the scene scrolls into view. */
function Clapper({ clap }) {
  const stripes = "repeating-linear-gradient(-45deg, var(--color-paper) 0 9px, var(--color-ink) 9px 18px)";
  return (
    <span className="relative block h-7 w-12 shrink-0" aria-hidden="true">
      <motion.span
        className="absolute inset-x-0 top-0 block h-2.5 origin-bottom-left rounded-[2px]"
        style={{ background: stripes }}
        initial={{ rotate: -28 }}
        animate={clap ? { rotate: [-28, 0, -6, 0] } : { rotate: -28 }}
        transition={{ duration: 0.7, ease: "easeOut", times: [0, 0.45, 0.7, 1] }}
      />
      <span
        className="absolute inset-x-0 top-3 block h-2.5 rounded-[2px]"
        style={{ background: stripes.replace("-45deg", "45deg") }}
      />
      <span className="absolute inset-x-0 bottom-0 top-[1.4rem] block rounded-b-[2px] bg-paper/90" />
    </span>
  );
}

/**
 * A page section presented as a film "scene": a slate bar on top
 * (clapper, scene number, title, take) and generous, consistent spacing.
 */
export default function Scene({ id, index, title, tone = "ink", children, className = "", full = false }) {
  const ref = useRef(null);
  const { t } = useLang();
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const bg = tone === "ink-2" ? "bg-ink-2" : "bg-ink";

  return (
    <section id={id} ref={ref} className={`relative ${bg} ${className}`}>
      <div className="border-y border-line">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-3 sm:gap-4 sm:px-10">
          <Clapper clap={inView} />
          <span className="shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-brand sm:tracking-[0.25em]">
            {t.scene.scene} {String(index).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-line-strong" />
          <motion.span
            className="truncate font-mono text-[0.72rem] uppercase tracking-[0.2em] text-paper/80 sm:tracking-[0.25em]"
            initial={{ opacity: 0, x: -8 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
          >
            {title}
          </motion.span>
          <span className="ml-auto hidden font-mono text-[0.62rem] uppercase tracking-[0.25em] text-dim sm:block">
            {t.scene.take}
          </span>
        </div>
      </div>
      {full ? children : <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-10 sm:py-20 md:py-28">{children}</div>}
    </section>
  );
}
