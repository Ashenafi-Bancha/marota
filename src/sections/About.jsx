import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Scene from "../components/Scene";
import { SplitReveal, FadeUp, ImageReveal, headingClass } from "../components/Reveal";
import { useLang } from "../i18n/LanguageProvider";
import Counter from "../components/Counter";
import AboutImg from "../assets/about1.jpg";
import AboutImg2 from "../assets/about5.jpg";

export default function About() {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const { t, c } = useLang();
  const a = t.about;

  return (
    <Scene id="about" index={1} title={t.titles.about}>
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SplitReveal
            className={headingClass}
            lines={[a.h1, <>{a.h2pre}<span className="text-brand">{a.h2em}</span></>]}
          />
          <FadeUp delay={0.1} className="mt-7 space-y-4 text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </FadeUp>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {c.pillars.map((p, i) => (
              <FadeUp key={i} delay={0.15 + i * 0.1} className="border-l-2 border-brand pl-5">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-brand">{p.kicker}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{p.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Two frames layered in depth */}
        <div ref={imgRef} className="relative lg:col-span-6 lg:pl-8">
          <ImageReveal src={AboutImg} alt={a.alt1} className="aspect-[4/5] w-[78%] rounded-xl" />
          <motion.div style={{ y: yBack }} className="absolute bottom-[-8%] right-0 w-[48%]">
            <ImageReveal
              src={AboutImg2}
              alt={a.alt2}
              className="aspect-square rounded-xl ring-8 ring-ink"
              delay={0.25}
              direction="up"
            />
          </motion.div>
          <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] backdrop-blur">
            {a.frame}
          </span>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 md:mt-28 md:grid-cols-4">
        {c.stats.map((s, i) => (
          <FadeUp key={i} delay={i * 0.08} className="flex items-center justify-between gap-4 bg-ink px-5 py-5 sm:block sm:px-6 sm:py-8">
            <p className="display text-3xl sm:text-5xl">
              <Counter to={s.value} />
              <span className="text-brand">{s.suffix}</span>
            </p>
            <p className="text-right font-mono text-xs uppercase tracking-[0.18em] text-mute sm:mt-2 sm:text-left sm:text-[0.7rem] sm:tracking-[0.22em]">{s.label}</p>
          </FadeUp>
        ))}
      </div>
    </Scene>
  );
}
