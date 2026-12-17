/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as site from "../content/site";
import { ui } from "./ui";
import { amContent } from "./am";
import { usePrefersReducedMotion } from "../components/SmoothScroll";

/*
 * English is the source. Amharic only overrides text: arrays of objects merge
 * item by item and objects key by key, so photos and other shared fields stay
 * defined once in content/site.js. Anything not translated falls back to English.
 */
function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    if (base.every((x) => typeof x !== "object")) return over;
    return base.map((b, i) => merge(b, over[i]));
  }
  if (base && typeof base === "object" && typeof over === "object") {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  }
  return over;
}

const LANGS = ["en", "am"];
const STORE = "marota-lang";
const content = { en: { ...site }, am: merge({ ...site }, amContent) };
const dict = { en: ui.en, am: merge(ui.en, ui.am) };

const LanguageContext = createContext({ lang: "en", setLang: () => {}, t: dict.en, c: content.en });

function initialLang() {
  try {
    const saved = localStorage.getItem(STORE);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage blocked: use English */
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const [cut, setCut] = useState(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict[lang].meta.title;
    try {
      localStorage.setItem(STORE, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  // Switching language plays a quick "cut to black" so the text never jumps in view
  const setLang = useCallback(
    (next) => {
      if (next === lang || !LANGS.includes(next)) return;
      if (reduced) {
        setLangState(next);
        return;
      }
      setCut(next);
      setTimeout(() => setLangState(next), 420);
      setTimeout(() => setCut(null), 480);
    },
    [lang, reduced]
  );

  const value = useMemo(() => ({ lang, setLang, t: dict[lang], c: content[lang] }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {cut && (
          <motion.div
            key="cut"
            aria-hidden="true"
            className="fixed inset-0 z-[90] grid place-items-center bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.4em] text-paper/80">
              <span className="h-px w-10 bg-brand" />
              {cut === "am" ? "አማርኛ" : "English"}
              <span className="h-px w-10 bg-brand" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
