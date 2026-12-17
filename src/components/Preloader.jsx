import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "../i18n/LanguageProvider";

const ease = [0.76, 0, 0.24, 1];

/** Film-leader countdown (3·2·1) that opens like a curtain. Shown once per visit. */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(3);
  const [visible, setVisible] = useState(true);
  const { t } = useLang();

  useEffect(() => {
    const seen = sessionStorage.getItem("marota-intro");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setVisible(false);
      onDone?.();
      return undefined;
    }
    const timers = [
      setTimeout(() => setCount(2), 520),
      setTimeout(() => setCount(1), 1040),
      setTimeout(() => {
        sessionStorage.setItem("marota-intro", "1");
        setVisible(false);
        onDone?.();
      }, 1620),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          exit={{ pointerEvents: "none" }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            exit={{ y: "-100%" }}
            transition={{ duration: 1.1, ease }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
            exit={{ y: "100%" }}
            transition={{ duration: 1.1, ease }}
          />

          <motion.div
            className="relative flex flex-col items-center gap-6"
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative grid h-40 w-40 place-items-center rounded-full border border-line-strong">
              <div className="absolute inset-3 rounded-full border border-line" />
              <div className="absolute h-full w-px bg-line" />
              <div className="absolute h-px w-full bg-line" />
              <motion.div
                key={count}
                className="absolute inset-0 rounded-full"
                animate={{
                  background: [
                    "conic-gradient(from 0deg, rgb(227 20 29 / 0.35) 0deg, transparent 0deg)",
                    "conic-gradient(from 0deg, rgb(227 20 29 / 0.35) 360deg, transparent 360deg)",
                  ],
                }}
                transition={{ duration: 0.52, ease: "linear" }}
              />
              <span className="display relative text-6xl text-paper">{count}</span>
            </div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-mute">
              {t.intro}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
