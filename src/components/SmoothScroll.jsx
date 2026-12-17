/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";

const ScrollContext = createContext({ scrollTo: () => {} });

export const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

export function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback((target) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el && target !== 0) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el ?? 0, { offset: 0, duration: 1.6 });
    } else if (el) {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [reduced]);

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export const useSmoothScroll = () => useContext(ScrollContext);
