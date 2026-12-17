import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import Scene from "../components/Scene";
import { SplitReveal, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";

function Sprockets() {
  return (
    <div className="flex h-7 items-center gap-[14px] overflow-hidden px-3" aria-hidden="true">
      {Array.from({ length: 140 }).map((_, i) => (
        <span key={i} className="h-3 w-5 shrink-0 rounded-[3px] bg-ink" />
      ))}
    </div>
  );
}

function Frame({ frame, i }) {
  return (
    <figure className="group relative shrink-0">
      <div className="relative h-[52vh] max-h-[460px] min-h-[280px] w-[78vw] max-w-[640px] overflow-hidden rounded-md bg-ink-3 sm:w-[48vw]">
        <img
          src={frame.src}
          alt={frame.caption}
          loading="lazy"
          className="h-full w-full scale-105 object-cover grayscale-[60%] transition-all duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100 group-hover:grayscale-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <figcaption className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
          <span className="display text-lg uppercase sm:text-xl">{frame.caption}</span>
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/60">{String(i + 1).padStart(2, "0")}A</span>
        </figcaption>
      </div>
      <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-brand/80" aria-hidden="true">
        Marota 400 · ▸ {i + 12}
      </p>
    </figure>
  );
}

export default function Campus() {
  const section = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  const { t, c } = useLang();

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(track.current.scrollWidth - window.innerWidth, 0));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);
  // The strip leans with scroll speed, like film pulled through a gate
  const velocity = useVelocity(scrollYProgress);
  const skew = useSpring(useTransform(velocity, [-2, 0, 2], [6, 0, -6], { clamp: true }), { stiffness: 200, damping: 30 });

  return (
    <Scene id="campus" index={3} title={t.titles.campus} full>
    <div ref={section} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-[1280px] items-end justify-between gap-6 px-6 sm:px-10">
          <div>
            <SplitReveal
              className={headingClass}
              lines={[<>{t.campus.hPre}<span className="text-brand">{t.campus.hEm}</span></>]}
            />
          </div>
          <div className="hidden w-48 md:block">
            <p className="mb-3 text-right font-mono text-[0.65rem] uppercase tracking-[0.25em] text-mute">{t.campus.reel}</p>
            <div className="h-px w-full bg-line">
              <motion.div className="h-px bg-brand" style={{ width: bar }} />
            </div>
          </div>
        </div>

        <motion.div ref={track} style={{ x, skewX: skew }} className="w-max bg-paper/[0.06] py-1 will-change-transform">
          <div className="bg-[#111]">
            <Sprockets />
            <div className="flex gap-6 px-6 py-3">
              {c.campusFrames.map((f, i) => (
                <Frame key={i} frame={f} i={i} />
              ))}
            </div>
            <Sprockets />
          </div>
        </motion.div>
      </div>
    </div>
    </Scene>
  );
}
