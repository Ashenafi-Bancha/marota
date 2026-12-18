import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { useLang } from "../i18n/LanguageProvider";
import { useSmoothScroll, usePrefersReducedMotion } from "../components/SmoothScroll";

const ease = [0.22, 1, 0.36, 1];
// One continuous camera move: a slow pull-back with a sideways drift, then back in
const MOVE_S = 22;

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

// The looping camera move, shared by the phone frame and the full-screen picture
const cameraMove = (reduced) =>
  reduced
    ? { scale: 1.04, x: "0%", y: "0%", opacity: 1 }
    : {
        scale: [1.22, 1.04],
        x: ["3%", "-2.5%"],
        y: ["1.5%", "-1%"],
        opacity: 1,
        transition: {
          scale: { duration: MOVE_S, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
          x: { duration: MOVE_S, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
          y: { duration: MOVE_S * 0.8, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
          opacity: { duration: 1.8, ease: "easeOut" },
        },
      };

/** Phones: the photo sits full width above the title, framed like a camera monitor. */
function PhoneShot({ shot, reduced }) {
  return (
    <div className="relative mt-[4.5rem] md:hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-3">
        <motion.img
          src={shot.src}
          alt={shot.alt}
          fetchPriority="high"
          className="h-full w-full object-cover [filter:saturate(.8)_contrast(1.1)_brightness(.85)]"
          style={{ objectPosition: shot.focus }}
          initial={{ scale: 1.22, x: "3%", y: "1.5%", opacity: 0 }}
          animate={cameraMove(reduced)}
        />
        <div className="light-leak pointer-events-none absolute -right-1/3 top-0 h-full w-full mix-blend-screen" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgb(0_0_0/0.6))]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        {/* Thin letterbox and a monitor overlay */}
        <div className="absolute inset-x-0 top-0 h-[6%] bg-black" />
        <div className="pointer-events-none absolute inset-x-3 bottom-[10%] top-[calc(6%+0.75rem)]">
          <span className="vf-corner left-0 top-0 border-l border-t" />
          <span className="vf-corner right-0 top-0 border-r border-t" />
          <span className="vf-corner bottom-0 left-0 border-b border-l" />
          <span className="vf-corner bottom-0 right-0 border-b border-r" />
          <div className="absolute left-3 top-2.5 flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.15em] text-paper/85">
            <span className="flex items-center gap-1.5">
              <span className="rec-dot h-2 w-2 rounded-full bg-brand" /> Rec
            </span>
            <Timecode />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ ready }) {
  const section = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();
  const { t, c, lang } = useLang();
  const h = t.hero;
  const heroShot = c.heroShot;
  const am = lang === "am";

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

  return (
    <section
      ref={section}
      id="top"
      onPointerMove={onMove}
      className="relative overflow-hidden bg-ink [perspective:1200px] md:h-[100svh] md:min-h-[620px]"
    >
      <PhoneShot shot={heroShot} reduced={reduced} />

      {/* Tablet and up: the picture fills the screen behind the title */}
      <div className="hidden md:block">
      <motion.div className="absolute inset-[-3%]" style={{ y: imgY, rotateX: rx, rotateY: ry }}>
        <motion.img
          src={heroShot.src}
          alt={heroShot.alt}
          fetchPriority="high"
          className="h-full w-full object-cover [filter:saturate(.7)_contrast(1.12)_brightness(.62)]"
          style={{ objectPosition: heroShot.focus }}
          initial={{ scale: 1.22, x: "3%", y: "1.5%", opacity: 0 }}
          animate={cameraMove(reduced)}
        />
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
      </div>

      {/* Viewfinder HUD */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-x-5 bottom-[calc(6vh+1rem)] top-[calc(6vh+5rem)] z-10 hidden md:block md:inset-x-10"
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
          <span>{heroShot.alt}</span>
          <span className="text-brand">Sc.01 · Tk.01</span>
        </div>
      </motion.div>

      {/* Title card */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex max-w-[1280px] flex-col px-5 pb-14 pt-6 sm:px-10 md:h-full md:justify-center md:py-0"
      >
        <motion.p className="eyebrow mb-5" variants={appear} initial="hidden" animate={show} custom={0}>
          {h.place}
        </motion.p>

        <h1 className="display max-w-4xl font-black uppercase">
          <span className="sr-only">{t.brandName}</span>
          <span aria-hidden="true" className="block overflow-hidden">
            <motion.span
              className={`block text-[clamp(3.2rem,10vw,8.5rem)] ${am ? "leading-[1.05] tracking-normal" : "leading-[0.85] tracking-[-0.045em]"}`}
              variants={rise}
              initial="hidden"
              animate={show}
              custom={0}
            >
              {h.title1}
            </motion.span>
          </span>
          <span aria-hidden="true" className="mt-2 block overflow-hidden">
            <motion.span className="block text-[clamp(1.05rem,2.6vw,2.3rem)] leading-tight tracking-[-0.01em]" variants={rise} initial="hidden" animate={show} custom={1}>
              <span className="text-brand">{h.film}</span> {h.and}{" "}
              <span className="text-outline [-webkit-text-stroke:1px_var(--color-paper)]">{h.software}</span> {h.college}
            </motion.span>
          </span>
        </h1>

        {/* The motto, from ማሮታ፦ የፈጠራ እና የቴክኖሎጂ መፍለቂያ: creativity set like a film
            title, technology typed like code */}
        <motion.p
          className="mt-7 max-w-2xl text-[clamp(1.25rem,2.4vw,1.9rem)] leading-snug"
          variants={appear}
          initial="hidden"
          animate={show}
          custom={1}
        >
          {h.motto.pre && <span className="text-paper/85">{h.motto.pre}</span>}
          <span className={`text-paper ${am ? "font-semibold" : "italic-serif text-[1.12em]"}`}>{h.motto.a}</span>
          <span className="text-paper/85">{h.motto.mid}</span>
          <span className={`whitespace-nowrap text-brand ${am ? "font-semibold" : "font-mono text-[0.82em] tracking-tight"}`}>
            {h.motto.b}<span className="caret ml-1 inline-block h-[0.95em] w-[0.45em] translate-y-[0.12em] bg-brand" aria-hidden="true" />
          </span>
          <span className="text-paper/85">{h.motto.post}</span>
        </motion.p>
        {h.mottoSub && (
          <motion.p className="mt-2 text-sm text-paper/60" variants={appear} initial="hidden" animate={show} custom={2}>
            {h.mottoSub}
          </motion.p>
        )}

        <motion.p
          className="mt-6 max-w-lg text-base leading-relaxed text-paper/75"
          variants={appear}
          initial="hidden"
          animate={show}
          custom={2}
        >
          {h.intro}
        </motion.p>

        <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" variants={appear} initial="hidden" animate={show} custom={3}>
          <a href="#programs" onClick={(e) => { e.preventDefault(); scrollTo("#programs"); }} className="btn btn-primary group justify-center">
            {h.cta1}
            <ArrowDownRight size={17} className="transition-transform duration-500 group-hover:-rotate-45" />
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} className="btn btn-ghost justify-center">
            {h.cta2}
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}
