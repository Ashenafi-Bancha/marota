import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Eye, Play, X } from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import Scene from "../components/Scene";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";

const ease = [0.22, 1, 0.36, 1];
const still = (f) => f.still || `https://i.ytimg.com/vi/${f.id}/${f.hd ? "maxresdefault" : "hqdefault"}.jpg`;

/** The cinema: letterbox bars slide in, then the film plays from YouTube. */
function Player({ film, onClose }) {
  const { t } = useLang();
  const p = t.projects;
  const title = film.titleAm ? `${film.titleAm} · ${film.title}` : film.title;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={p.player(title)}
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      onClick={onClose}
    >
      <motion.div className="h-16 shrink-0 bg-black" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease }}>
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-10">
          <p className="flex min-w-0 items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-paper/80">
            <span className="rec-dot h-2 w-2 shrink-0 rounded-full bg-brand" />
            <span className="truncate">{title}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-paper transition hover:border-brand hover:bg-brand"
            aria-label={p.close}
          >
            <X size={18} />
          </button>
        </div>
      </motion.div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-3 sm:px-10">
        <motion.div
          className="aspect-video w-full max-w-[min(1280px,calc((100svh-9rem)*16/9))] overflow-hidden rounded-md bg-ink shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
          initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          onClick={(e) => e.stopPropagation()}
        >
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </motion.div>
      </div>

      <motion.div className="h-12 shrink-0 bg-black" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease }}>
        <p className="mx-auto flex h-full max-w-[1280px] items-center justify-end px-5 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-mute sm:px-10">
          {p.esc}
        </p>
      </motion.div>
    </motion.div>
  );
}

function Feature({ film, channel, onPlay }) {
  const { t } = useLang();
  const p = t.projects;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <FadeUp className="lg:col-span-7">
        <button
          type="button"
          onClick={onPlay}
          className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-ink-3 text-left outline-offset-4"
          aria-label={p.play(`${film.titleAm} · ${film.title}`)}
        >
          <img
            src={still(film)}
            alt=""
            loading="lazy"
            className="h-full w-full scale-[1.04] object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />
          <span className="light-leak pointer-events-none absolute -right-1/3 top-0 h-full w-full opacity-60 mix-blend-screen" />
          <span className="pointer-events-none absolute inset-3 sm:inset-4">
            <span className="vf-corner left-0 top-0 border-l border-t" />
            <span className="vf-corner right-0 top-0 border-r border-t" />
            <span className="vf-corner bottom-0 left-0 border-b border-l" />
            <span className="vf-corner bottom-0 right-0 border-b border-r" />
          </span>
          <span className="absolute left-5 top-4 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-paper sm:left-7 sm:top-6">
            <span className="rec-dot h-2 w-2 rounded-full bg-brand" /> {p.now}
          </span>
          {/* Play button with a pulsing ring */}
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center sm:h-20 sm:w-20">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 [animation-duration:2.2s]" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-brand text-paper shadow-[0_10px_40px_rgba(227,20,29,0.5)] transition-transform duration-500 group-hover:scale-110">
              <Play size={26} className="ml-1" fill="currentColor" />
            </span>
          </span>
          <span className="absolute bottom-4 right-5 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1 font-mono text-[0.68rem] tracking-[0.15em] text-paper backdrop-blur sm:bottom-6 sm:right-7">
            <Clock size={12} /> {film.runtime}
          </span>
        </button>
      </FadeUp>

      <FadeUp className="lg:col-span-5" delay={0.12}>
        <p className="eyebrow">{p.feature} · {film.kind}</p>
        <h3 className="display mt-4 text-[clamp(2.4rem,5vw,3.6rem)] font-black leading-[1.15]">
          {film.titleAm}
        </h3>
        <p className="italic-serif mt-1 text-2xl text-brand-soft sm:text-3xl">{film.title}</p>
        <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-mute">
          <span>{film.year}</span>
          <span className="text-brand">/</span>
          <span>{film.runtime}</span>
          <span className="text-brand">/</span>
          <span>{film.language}</span>
        </p>
        <p className="mt-5 leading-relaxed text-paper/80">{film.synopsis}</p>
        <p className="mt-4 flex items-center gap-2 text-sm text-mute">
          <Eye size={15} className="text-brand" /> {p.views(film.views)}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={onPlay} className="btn btn-primary group justify-center">
            <Play size={16} fill="currentColor" /> {p.watch}
          </button>
          <a href={channel.url} target="_blank" rel="noreferrer" className="btn btn-ghost justify-center">
            <FaYoutube size={18} className="text-brand" /> {p.channel}
          </a>
        </div>
      </FadeUp>
    </div>
  );
}

function ExtraCard({ film, n, onPlay }) {
  const { t } = useLang();
  return (
    <button type="button" onClick={onPlay} className="group block w-full text-left outline-offset-4" aria-label={t.projects.play(film.title)}>
      <span className="relative block aspect-video overflow-hidden rounded-lg bg-ink-3">
        <img
          src={still(film)}
          alt=""
          loading="lazy"
          className="h-full w-full scale-[1.06] object-cover grayscale-[40%] transition-all duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100 group-hover:grayscale-0"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="absolute left-3 top-2.5 font-mono text-[0.7rem] tracking-[0.2em] text-paper/80">{String(n).padStart(2, "0")}B</span>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/50 bg-ink/50 text-paper backdrop-blur transition-all duration-500 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand">
          <Play size={18} className="ml-0.5" fill="currentColor" />
        </span>
        <span className="absolute bottom-2.5 right-3 rounded-full bg-ink/75 px-2.5 py-0.5 font-mono text-[0.68rem] tracking-[0.12em] text-paper">
          {film.runtime}
        </span>
      </span>
      <span className="mt-3 block font-mono text-[0.68rem] uppercase tracking-[0.2em] text-brand">{film.kind}</span>
      <span className="display mt-1 block text-base uppercase transition-colors group-hover:text-brand-soft">{film.title}</span>
    </button>
  );
}

export default function Projects() {
  const { t, c } = useLang();
  const p = t.projects;
  const { feature, extras, channel } = c.films;
  const [playing, setPlaying] = useState(null);
  const close = useCallback(() => setPlaying(null), []);

  return (
    <Scene id="projects" index={4} title={t.titles.projects}>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SplitReveal className={headingClass} lines={[p.h1, <span key="e" className="text-brand">{p.h2}</span>]} />
        <p className="max-w-sm text-paper/70">{p.sub}</p>
      </div>

      <div className="mt-12 sm:mt-16">
        <Feature film={feature} channel={channel} onPlay={() => setPlaying(feature)} />
      </div>

      <div className="mt-16 border-t border-line pt-10 sm:mt-20">
        <p className="eyebrow">{p.more}</p>
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {extras.map((f, i) => (
            <FadeUp key={f.id} delay={(i % 4) * 0.07}>
              <ExtraCard film={f} n={i + 1} onPlay={() => setPlaying(f)} />
            </FadeUp>
          ))}
        </div>
      </div>

      <AnimatePresence>{playing && <Player film={playing} onClose={close} />}</AnimatePresence>
    </Scene>
  );
}
