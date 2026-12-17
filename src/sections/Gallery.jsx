import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Scene from "../components/Scene";
import { SplitReveal, headingClass } from "../components/Reveal";
import { galleryCategories } from "../content/site";
import { useLang } from "../i18n/LanguageProvider";

const ease = [0.22, 1, 0.36, 1];
// Mosaic shapes apply from tablet up; on phones every photo gets its own full-width row
const span = {
  big: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  normal: "",
};
const pad = (n) => String(n).padStart(2, "0");

/**
 * The projector: a full-screen viewer with letterbox bars, frame counter,
 * arrows, keyboard (← → Esc) and swipe.
 */
function Projector({ photos, index, onClose, onStep }) {
  const photo = photos[index];
  const [dir, setDir] = useState(0);
  const { t } = useLang();
  const g = t.gallery;

  const step = useCallback(
    (d) => {
      setDir(d);
      onStep(d);
    },
    [onStep]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, step]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={g.dialog(index + 1, photos.length, photo.caption)}
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      onClick={onClose}
    >
      {/* Letterbox bars slide in like the screen masking in a cinema */}
      <motion.div className="h-16 shrink-0 bg-black" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease }}>
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-paper/70 sm:px-10">
          <span>
            <span className="text-brand">{g.frame} {pad(index + 1)}</span> / {pad(photos.length)}
          </span>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-paper transition hover:border-brand hover:bg-brand" aria-label={g.close}>
            <X size={18} />
          </button>
        </div>
      </motion.div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.caption}
            custom={dir}
            className="max-h-full max-w-full cursor-grab select-none rounded-md object-contain shadow-[0_40px_120px_rgba(0,0,0,0.8)] active:cursor-grabbing"
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 80, scale: 0.94, filter: "blur(10px)" }),
              center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
              exit: (d) => ({ opacity: 0, x: d * -80, scale: 0.96, filter: "blur(10px)" }),
            }}
            initial={dir === 0 ? { opacity: 0, scale: 0.9, filter: "blur(10px)" } : "enter"}
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) step(1);
              else if (info.offset.x > 70) step(-1);
            }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); step(-1); }}
          className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-ink/60 text-paper transition hover:border-brand hover:bg-brand sm:grid"
          aria-label={g.prev}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); step(1); }}
          className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-ink/60 text-paper transition hover:border-brand hover:bg-brand sm:grid"
          aria-label={g.next}
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <motion.div className="shrink-0 bg-black" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease }}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-5 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.p
              key={photo.caption}
              className="display text-sm uppercase sm:text-base"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {photo.caption}
              <span className="ml-3 font-mono text-[0.68rem] tracking-[0.2em] text-brand">{g.cats[photo.category]}</span>
            </motion.p>
          </AnimatePresence>
          <p className="hidden font-mono text-[0.6rem] uppercase tracking-[0.25em] text-mute sm:block">{g.keys}</p>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mute sm:hidden">{g.swipe}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Tile({ photo, n, onOpen }) {
  const { t } = useLang();
  return (
    <motion.button
      layout
      type="button"
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-lg bg-ink-3 text-left outline-offset-4 ${span[photo.size]}`}
      initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease, layout: { duration: 0.7, ease } }}
      aria-label={`${t.gallery.open}: ${photo.caption}`}
    >
      <img
        src={photo.src}
        alt={photo.caption}
        loading="lazy"
        className="h-full w-full scale-[1.06] object-cover grayscale-[45%] transition-all duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100 group-hover:grayscale-0"
        style={{ objectPosition: photo.focus || "center" }}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
      {/* Viewfinder corners close in on hover */}
      <span className="pointer-events-none absolute inset-3 opacity-0 transition-all duration-700 group-hover:inset-2 group-hover:opacity-100">
        <span className="vf-corner left-0 top-0 border-l border-t !border-brand" />
        <span className="vf-corner right-0 top-0 border-r border-t !border-brand" />
        <span className="vf-corner bottom-0 left-0 border-b border-l !border-brand" />
        <span className="vf-corner bottom-0 right-0 border-b border-r !border-brand" />
      </span>
      <span className="absolute left-4 top-3 font-mono text-[0.7rem] tracking-[0.2em] text-paper/75">{pad(n)}A</span>
      <span className="absolute right-4 top-3 grid h-8 w-8 translate-y-2 place-items-center rounded-full bg-brand text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <Maximize2 size={14} />
      </span>
      <span className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
        <span className="display text-sm uppercase">{photo.caption}</span>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-brand">{t.gallery.cats[photo.category]}</span>
      </span>
    </motion.button>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(-1);
  const { t, c } = useLang();
  const g = t.gallery;
  const galleryPhotos = c.galleryPhotos;
  const shown = filter === "All" ? galleryPhotos : galleryPhotos.filter((p) => p.category === filter);

  const close = useCallback(() => setOpen(-1), []);
  const stepBy = useCallback((d) => setOpen((i) => (i + d + shown.length) % shown.length), [shown.length]);

  return (
    <Scene id="gallery" index={9} title={t.titles.gallery} tone="ink-2">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
        <div>
          <SplitReveal className={headingClass} lines={[g.h1, <span key="s" className="text-brand">{g.h2}</span>]} />
          <p className="mt-5 max-w-md text-paper/70">
            {g.sub}
          </p>
        </div>

        <div role="tablist" aria-label={g.filter} className="flex flex-wrap gap-2">
          {galleryCategories.map((cat) => {
            const count = cat === "All" ? galleryPhotos.length : galleryPhotos.filter((p) => p.category === cat).length;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full border px-4 py-2 text-sm transition-colors duration-500 ${
                  active ? "border-brand text-paper" : "border-line-strong text-paper/70 hover:text-paper"
                }`}
              >
                {active && (
                  <motion.span layoutId="gallery-chip" className="absolute inset-0 -z-0 rounded-full bg-brand" transition={{ duration: 0.5, ease }} />
                )}
                <span className="relative">
                  {g.cats[cat]} <span className="font-mono text-[0.65rem] opacity-70">{pad(count)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <LayoutGroup>
        <motion.div layout className="grid grid-flow-dense auto-rows-[230px] grid-cols-1 gap-4 sm:auto-rows-[300px] md:auto-rows-[190px] md:grid-cols-4 lg:auto-rows-[220px]">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <Tile key={p.src} photo={p} n={galleryPhotos.indexOf(p) + 1} onOpen={() => setOpen(i)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <AnimatePresence>
        {open >= 0 && shown[open] && <Projector photos={shown} index={open} onClose={close} onStep={stepBy} />}
      </AnimatePresence>
    </Scene>
  );
}
