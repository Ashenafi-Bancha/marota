import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Images } from "lucide-react";
import { useSmoothScroll } from "../components/SmoothScroll";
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

/** Phones: the strip turns upright, a vertical reel with sprocket holes down both edges. */
function MobileReel({ frames, t }) {
  const { scrollTo } = useSmoothScroll();
  const holes = (
    <div className="flex w-6 shrink-0 flex-col items-center gap-3 overflow-hidden py-3" aria-hidden="true">
      {Array.from({ length: 60 }).map((_, i) => (
        <span key={i} className="h-4 w-3 shrink-0 rounded-[3px] bg-ink" />
      ))}
    </div>
  );
  return (
    <div className="px-5 pb-16 pt-14 sm:px-8">
      <SplitReveal className={headingClass} lines={[<>{t.campus.hPre}<span className="text-brand">{t.campus.hEm}</span></>]} />
      <div className="mt-8 flex overflow-hidden rounded-md bg-[#111]">
        {holes}
        <div className="flex min-w-0 flex-1 flex-col gap-4 py-4">
          {frames.map((f, i) => (
            <motion.figure
              key={i}
              className="relative overflow-hidden rounded-sm bg-ink-3"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={f.src} alt={f.caption} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                <span className="display text-base uppercase">{f.caption}</span>
                <span className="font-mono text-[0.7rem] tracking-[0.15em] text-paper/70">{String(i + 1).padStart(2, "0")}A</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        {holes}
      </div>
      <a
        href="#gallery"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("#gallery");
        }}
        className="btn btn-ghost mt-6 w-full justify-center"
      >
        <Images size={18} className="text-brand" /> {t.campus.more}
      </a>
    </div>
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
    <div className="md:hidden">
      <MobileReel frames={c.campusFrames.slice(0, 5)} t={t} />
    </div>
    <div ref={section} className="relative hidden md:block" style={{ height: `calc(100vh + ${distance}px)` }}>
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
