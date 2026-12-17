import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { brand } from "../brand/brand";
import { useSmoothScroll, usePrefersReducedMotion } from "../components/SmoothScroll";

const HeroScene = lazy(() => import("../three/HeroScene.jsx"));
const ease = [0.22, 1, 0.36, 1];

function Timecode() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 1), 1000 / 24);
    return () => clearInterval(id);
  }, []);
  const f = t % 24;
  const s = Math.floor(t / 24) % 60;
  const m = Math.floor(t / 1440) % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return <span className="tabular-nums">00:{pad(m)}:{pad(s)}:{pad(f)}</span>;
}

export default function Hero({ ready }) {
  const section = useRef(null);
  const progress = useRef(0);
  const [inView, setInView] = useState(true);
  const { scrollTo } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = section.current;
    const onScroll = () => {
      const h = el.offsetHeight || window.innerHeight;
      progress.current = Math.min(Math.max(window.scrollY / h, 0), 1);
    };
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const show = ready ? "show" : "hidden";
  const rise = {
    hidden: { y: "110%" },
    show: (i) => ({ y: "0%", transition: { duration: 1.3, ease, delay: 0.25 + i * 0.1 } }),
  };
  const fade = {
    hidden: { opacity: 0, y: 16 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 1, ease, delay: 0.7 + i * 0.1 } }),
  };

  return (
    <section ref={section} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* warm light behind the lens */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_68%_45%,rgb(227_20_29/0.16),transparent_70%)] max-md:bg-[radial-gradient(80%_45%_at_50%_35%,rgb(227_20_29/0.16),transparent_70%)]" />

      <div className="absolute inset-0">
        {!reduced && (
          <Suspense fallback={null}>
            <HeroScene progress={progress} active={inView} />
          </Suspense>
        )}
      </div>

      {/* scrim so the headline always reads over the 3D scene */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ink/85 via-ink/45 to-transparent md:block" />
      {/* cinematic vignette + bottom fade into page */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgb(7_6_10/0.85))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      {/* Viewfinder HUD */}
      <div className="pointer-events-none absolute inset-4 hidden sm:block md:inset-8">
        <span className="vf-corner left-0 top-0 border-l border-t" />
        <span className="vf-corner right-0 top-0 border-r border-t" />
        <span className="vf-corner bottom-0 left-0 border-b border-l" />
        <span className="vf-corner bottom-0 right-0 border-b border-r" />
        <motion.div
          className="absolute right-8 top-20 flex items-center gap-5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper/70"
          variants={fade}
          initial="hidden"
          animate={show}
          custom={3}
        >
          <span className="flex items-center gap-2">
            <span className="rec-dot h-2 w-2 rounded-full bg-red-500" /> Rec
          </span>
          <Timecode />
          <span className="hidden md:inline">4K · 24fps · f/1.4</span>
        </motion.div>
      </div>

      {/* Headline */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-14 sm:px-8 md:justify-center md:pb-0">
        <motion.p className="eyebrow mb-6" variants={fade} initial="hidden" animate={show} custom={0}>
          {brand.city}, {brand.country} · Est. {brand.founded}
        </motion.p>

        <h1 className="display text-[clamp(3rem,9.5vw,9.5rem)] font-black uppercase">
          <span className="block overflow-hidden">
            <motion.span className="block" variants={rise} initial="hidden" animate={show} custom={0}>
              Where <span className="text-brand">film</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span className="block" variants={rise} initial="hidden" animate={show} custom={1}>
              meets <span className="text-outline [-webkit-text-stroke:2px_var(--color-paper)]">code.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg"
          variants={fade}
          initial="hidden"
          animate={show}
          custom={1}
        >
          {brand.name} trains the next generation of Ethiopian filmmakers, designers and software engineers —
          hands-on, on set and at the keyboard.
        </motion.p>

        <motion.div className="mt-9 flex flex-wrap gap-3" variants={fade} initial="hidden" animate={show} custom={2}>
          <a href="#programs" onClick={(e) => { e.preventDefault(); scrollTo("#programs"); }} className="btn btn-primary group">
            Explore programs
            <ArrowDownRight size={18} className="transition-transform duration-500 group-hover:rotate-[-45deg]" />
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} className="btn btn-ghost">
            Visit the campus
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        variants={fade}
        initial="hidden"
        animate={show}
        custom={4}
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.35em] text-mute">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-brand"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
