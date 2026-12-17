import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { brand } from "../brand/brand";
import { heroSlides } from "../content/site";
import { useSmoothScroll, usePrefersReducedMotion } from "../components/SmoothScroll";

const ease = [0.22, 1, 0.36, 1];
const SLIDE_MS = 6500;

function Timecode() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 1), 1000 / 24);
    return () => clearInterval(id);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <span className="tabular-nums">
      00:{pad(Math.floor(t / 1440) % 60)}:{pad(Math.floor(t / 24) % 60)}:{pad(t % 24)}
    </span>
  );
}

export default function Hero({ ready }) {
  const section = useRef(null);
  const [index, setIndex] = useState(0);
  const { scrollTo } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();

  // Slideshow: a slow push-in on each frame, then a cross-dissolve to the next
  useEffect(() => {
    if (reduced) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, reduced]);

  // Scroll: letterbox bars close in and the picture drifts like a camera tilt
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const bars = useTransform(scrollYProgress, [0, 1], ["6vh", "22vh"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer: a gentle 3D parallax on the frame
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-1, 1], [2.5, -2.5]), { stiffness: 60, damping: 20 });
  const ry = useSpring(useTransform(px, [-1, 1], [-3.5, 3.5]), { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    px.set((e.clientX / window.innerWidth) * 2 - 1);
    py.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const show = ready ? "show" : "hidden";
  const rise = {
    hidden: { y: "110%" },
    show: (i) => ({ y: "0%", transition: { duration: 1.2, ease, delay: 0.3 + i * 0.1 } }),
  };
  const appear = {
    hidden: { opacity: 0, y: 14 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.7 + i * 0.1 } }),
  };
  const slide = heroSlides[index];

  return (
    <section
      ref={section}
      id="top"
      onPointerMove={onMove}
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink [perspective:1200px]"
    >
      {/* The picture */}
      <motion.div className="absolute inset-[-3%]" style={{ y: imgY, rotateX: rx, rotateY: ry }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover [filter:saturate(.7)_contrast(1.12)_brightness(.62)]"
              style={{ objectPosition: slide.focus || "center" }}
              initial={{ scale: 1.16, x: slide.pan === "left" ? "2%" : "-2%" }}
              animate={{ scale: 1.02, x: "0%" }}
              transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Colour grade: crushed blacks, red light leak, vignette, anamorphic flare */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      <div className="light-leak pointer-events-none absolute -right-1/4 top-0 h-full w-3/4 mix-blend-screen" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_45%,transparent_50%,rgb(0_0_0/0.75))]" />
      <div className="flare pointer-events-none absolute inset-x-0 top-[38%] h-px" />

      {/* Letterbox bars */}
      <motion.div className="absolute inset-x-0 top-0 z-20 bg-black" style={{ height: bars }} />
      <motion.div className="absolute inset-x-0 bottom-0 z-20 bg-black" style={{ height: bars }} />

      {/* Viewfinder HUD */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-x-5 bottom-[calc(6vh+1rem)] top-[calc(6vh+5rem)] z-10 hidden sm:block md:inset-x-10"
      >
        <span className="vf-corner left-0 top-0 border-l border-t" />
        <span className="vf-corner right-0 top-0 border-r border-t" />
        <span className="vf-corner bottom-0 left-0 border-b border-l" />
        <span className="vf-corner bottom-0 right-0 border-b border-r" />
        <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-x-1/2 -translate-y-1/2 bg-paper/40" />
        <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 bg-paper/40" />
        <div className="absolute right-5 top-4 flex items-center gap-5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-paper/75">
          <span className="flex items-center gap-2">
            <span className="rec-dot h-2 w-2 rounded-full bg-brand" /> Rec
          </span>
          <Timecode />
          <span className="hidden md:inline">4K · 24fps · ISO 800</span>
        </div>
        <div className="absolute bottom-4 right-14 flex items-center gap-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-paper/75">
          <AnimatePresence mode="wait">
            <motion.span key={slide.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {slide.alt}
            </motion.span>
          </AnimatePresence>
          <span className="text-brand">
            {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* Title card */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-6 pb-[calc(6vh+4.5rem)] sm:px-10 md:justify-center md:pb-0"
      >
        <motion.p className="eyebrow mb-5" variants={appear} initial="hidden" animate={show} custom={0}>
          {brand.city}, {brand.country}
        </motion.p>

        <h1 className="display max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] font-black uppercase">
          <span className="block overflow-hidden">
            <motion.span className="block" variants={rise} initial="hidden" animate={show} custom={0}>
              Where <span className="text-brand">film</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span className="block" variants={rise} initial="hidden" animate={show} custom={1}>
              meets <span className="text-outline [-webkit-text-stroke:1.5px_var(--color-paper)]">code.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="mt-6 max-w-lg text-base leading-relaxed text-paper/80 sm:text-[1.05rem]"
          variants={appear}
          initial="hidden"
          animate={show}
          custom={1}
        >
          Diploma and short-course training in cinematography, editing, design, web development and
          networking — taught hands-on, on set and at the keyboard.
        </motion.p>

        <motion.div className="mt-8 flex flex-wrap gap-3" variants={appear} initial="hidden" animate={show} custom={2}>
          <a href="#programs" onClick={(e) => { e.preventDefault(); scrollTo("#programs"); }} className="btn btn-primary group">
            Explore programs
            <ArrowDownRight size={17} className="transition-transform duration-500 group-hover:-rotate-45" />
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} className="btn btn-ghost">
            Visit the campus
          </a>
        </motion.div>
      </motion.div>

      {/* Slide progress — like a scrubber on a monitor */}
      <div className="absolute bottom-[calc(6vh+1.25rem)] left-6 z-30 flex gap-2 sm:left-10 md:bottom-auto md:left-auto md:right-10 md:top-1/2 md:-translate-y-1/2 md:flex-col">
        {heroSlides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}: ${s.alt}`}
            className="relative h-[3px] w-8 overflow-hidden bg-paper/25 md:h-8 md:w-[3px]"
          >
            {i === index && !reduced && (
              <motion.span
                key={index}
                className="absolute inset-0 origin-top-left bg-brand"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
              />
            )}
            {i < index && <span className="absolute inset-0 bg-paper/60" />}
          </button>
        ))}
      </div>
    </section>
  );
}
