import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clapperboard, Code2, Database, Laptop, MapPin, Monitor, Network, Palette, PenTool, Plus } from "lucide-react";
import Scene from "../components/Scene";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import { useLang } from "../i18n/LanguageProvider";

const icons = {
  network: Network,
  video: Clapperboard,
  code: Code2,
  database: Database,
  laptop: Laptop,
  paint: Palette,
  pen: PenTool,
};
const ease = [0.22, 1, 0.36, 1];

function FieldCard({ course, index }) {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const Icon = icons[course.iconName] || Code2;
  const shown = open ? course.tools : course.tools.slice(0, 5);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease, delay: index * 0.08 }}
      className="glass flex flex-col rounded-2xl p-6 sm:p-7"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
          <Icon size={22} strokeWidth={1.6} />
        </span>
        <span className="font-mono text-xs text-dim">0{index + 1}</span>
      </div>
      <h4 className="display mt-5 text-xl !leading-tight">{course.title}</h4>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">{course.description}</p>
      <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-paper/80">
        {shown.map((unit) => (
          <li key={unit} className="flex gap-3">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
            {unit}
          </li>
        ))}
      </ul>
      {course.tools.length > 5 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-5 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.18em] text-brand"
        >
          <Plus size={14} className={`transition-transform duration-500 ${open ? "rotate-45" : ""}`} />
          {open ? t.programs.showLess : t.programs.allUnits(course.tools.length)}
        </button>
      )}
    </motion.article>
  );
}

function Diploma() {
  const [level, setLevel] = useState(0);
  const { t, c } = useLang();
  const diplomaLevels = c.diplomaLevels;
  const current = diplomaLevels[level];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-3">
        <p className="flex items-center gap-2 text-sm text-mute">
          <MapPin size={15} className="text-brand" /> {t.programs.inPerson}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-paper/70">
          {t.programs.blurb(diplomaLevels.length)}
        </p>
        <div role="tablist" aria-label={t.programs.levelLabel} className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {diplomaLevels.map((l, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === level}
              onClick={() => setLevel(i)}
              className={`group relative flex shrink-0 items-center gap-4 rounded-full border px-5 py-3 text-left transition-all duration-500 lg:rounded-xl lg:px-5 lg:py-4 ${
                i === level ? "border-brand/60 bg-brand/10" : "border-line hover:border-line-strong"
              }`}
            >
              <span className={`display text-xl lg:text-3xl ${i === level ? "text-brand" : "text-paper/40 group-hover:text-paper/70"}`}>
                {i + 1}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-paper/70">{l.level}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-9">
        <AnimatePresence mode="wait">
          <motion.div key={level} className="grid gap-5 md:grid-cols-3">
            {current.courses.map((c, i) => (
              <FieldCard key={i} course={c} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ShortCourses() {
  const { t, c } = useLang();
  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-mute">
        <Monitor size={15} className="text-brand" /> {t.programs.shortMode}
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.shortCourses.map((c, i) => {
          const Icon = icons[c.iconName] || Code2;
          return (
            <FadeUp key={i} delay={(i % 3) * 0.08}>
              <TiltCard className="h-full p-6">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className="display text-4xl text-outline transition-colors duration-500 group-hover:text-brand/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="display mt-6 text-xl !leading-tight">{c.title}</h4>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-paper/70">{c.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {c.tools.slice(0, 4).map((tool) => (
                    <span key={tool} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-paper/70">
                      {tool}
                    </span>
                  ))}
                  {c.tools.length > 4 && (
                    <span className="rounded-full px-2 py-1 font-mono text-[0.68rem] text-brand">+{c.tools.length - 4}</span>
                  )}
                </div>
              </TiltCard>
            </FadeUp>
          );
        })}
      </div>
    </div>
  );
}

export default function Programs() {
  const [tab, setTab] = useState("diploma");
  const { t, c } = useLang();
  const pr = t.programs;
  const tabs = [
    { id: "diploma", label: pr.diploma, meta: pr.levelsMeta(c.diplomaLevels.length) },
    { id: "short", label: pr.short, meta: pr.shortMeta(c.shortCourses.length) },
  ];
  return (
    <Scene id="programs" index={2} title={t.titles.programs} tone="ink-2">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <SplitReveal
            className={headingClass}
            lines={[pr.h1, <>{pr.h2pre}<span className="text-brand">{pr.h2em}</span></>]}
          />
          <p className="mt-5 max-w-lg text-paper/70">
            {pr.sub}
          </p>
        </div>

        <div role="tablist" aria-label={pr.typeLabel} className="glass relative flex shrink-0 self-start rounded-full p-1.5 md:self-end">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className="relative z-10 rounded-full px-5 py-2.5 text-left sm:px-6"
            >
              {tab === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 -z-10 rounded-full bg-brand" transition={{ duration: 0.6, ease }} />
              )}
              <span className="block text-sm font-semibold text-paper">{t.label}</span>
              <span className={`block font-mono text-[0.6rem] uppercase tracking-[0.18em] ${tab === t.id ? "text-paper/80" : "text-mute"}`}>
                {t.meta}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.45 }}
          >
            {tab === "diploma" ? <Diploma /> : <ShortCourses />}
          </motion.div>
        </AnimatePresence>
      </div>
    </Scene>
  );
}
