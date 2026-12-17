import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clapperboard, Code2, Database, Laptop, MapPin, Monitor, Network, Palette, PenTool, Plus } from "lucide-react";
import { SectionLabel, SplitReveal, FadeUp } from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import { diplomaLevels, shortCourses } from "../content/site";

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
      <h4 className="display mt-6 text-2xl !leading-tight">{course.title}</h4>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">{course.description}</p>
      <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-paper/80">
        {shown.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
            {t}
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
          {open ? "Show less" : `All ${course.tools.length} units`}
        </button>
      )}
    </motion.article>
  );
}

function Diploma() {
  const [level, setLevel] = useState(0);
  const current = diplomaLevels[level];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-3">
        <p className="flex items-center gap-2 text-sm text-mute">
          <MapPin size={15} className="text-brand" /> In person, on campus
        </p>
        <p className="mt-3 text-sm leading-relaxed text-paper/70">
          A five-level diploma pathway in three fields. Start at Level 1 and progress to professional mastery.
        </p>
        <div role="tablist" aria-label="Diploma level" className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {diplomaLevels.map((l, i) => (
            <button
              key={l.level}
              role="tab"
              aria-selected={i === level}
              onClick={() => setLevel(i)}
              className={`group relative flex shrink-0 items-center gap-4 rounded-full border px-5 py-3 text-left transition-all duration-500 lg:rounded-xl lg:px-5 lg:py-4 ${
                i === level ? "border-brand/60 bg-brand/10" : "border-line hover:border-line-strong"
              }`}
            >
              <span className={`display text-2xl lg:text-4xl ${i === level ? "text-brand" : "text-paper/40 group-hover:text-paper/70"}`}>
                {i + 1}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-paper/70">{l.level}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-9">
        <AnimatePresence mode="wait">
          <motion.div key={current.level} className="grid gap-5 md:grid-cols-3">
            {current.courses.map((c, i) => (
              <FieldCard key={c.title} course={c} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ShortCourses() {
  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-mute">
        <Monitor size={15} className="text-brand" /> Online and in person · flexible schedules
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shortCourses.map((c, i) => {
          const Icon = icons[c.iconName] || Code2;
          return (
            <FadeUp key={c.title} delay={(i % 3) * 0.08}>
              <TiltCard className="h-full p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className="display text-5xl text-outline transition-colors duration-500 group-hover:text-brand/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="display mt-8 text-2xl !leading-tight">{c.title}</h4>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-paper/70">{c.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {c.tools.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-paper/70">
                      {t}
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

const tabs = [
  { id: "diploma", label: "Diploma", meta: `Levels 1–${diplomaLevels.length}` },
  { id: "short", label: "Short courses", meta: `${shortCourses.length} programs` },
];

export default function Programs() {
  const [tab, setTab] = useState("diploma");
  return (
    <section id="programs" className="relative bg-ink-2 py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <SectionLabel index={2}>Programs</SectionLabel>
            <SplitReveal
              className="display mt-8 text-[clamp(2.4rem,5.6vw,5.4rem)] font-black uppercase"
              lines={[
                "Two ways to learn.",
                <>One standard: <span className="serif-accent">professional.</span></>,
              ]}
            />
          </div>

          <div role="tablist" aria-label="Program type" className="glass relative flex shrink-0 rounded-full p-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className="relative z-10 rounded-full px-5 py-3 text-left sm:px-7"
              >
                {tab === t.id && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 -z-10 rounded-full bg-brand" transition={{ duration: 0.6, ease }} />
                )}
                <span className={`block text-sm font-semibold ${tab === t.id ? "text-ink" : "text-paper"}`}>{t.label}</span>
                <span className={`block font-mono text-[0.62rem] uppercase tracking-[0.18em] ${tab === t.id ? "text-ink/70" : "text-mute"}`}>
                  {t.meta}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {tab === "diploma" ? <Diploma /> : <ShortCourses />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
