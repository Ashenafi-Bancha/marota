import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Scene from "../components/Scene";
import { SplitReveal, FadeUp, ImageReveal, headingClass } from "../components/Reveal";
import { pillars, stats } from "../content/site";
import Counter from "../components/Counter";
import AboutImg from "../assets/about1.jpg";
import AboutImg2 from "../assets/about5.jpg";

export default function About() {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <Scene id="about" index={1} title="The college">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SplitReveal
            className={headingClass}
            lines={["A film school", <>and a <span className="text-brand">code school.</span></>]}
          />
          <FadeUp delay={0.1} className="mt-7 space-y-4 text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
            <p>
              Marota Film and Software College in Wolaita Sodo trains young Ethiopians in two crafts that now
              shape every industry: telling stories with a camera, and building with software.
            </p>
            <p>
              Students learn the way professionals work — shooting, editing, designing and coding real projects
              with instructors who do this work every day — and graduate with a certificate and a portfolio
              they can show.
            </p>
          </FadeUp>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <FadeUp key={p.kicker} delay={0.15 + i * 0.1} className="border-l-2 border-brand pl-5">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-brand">{p.kicker}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{p.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Two frames layered in depth */}
        <div ref={imgRef} className="relative lg:col-span-6 lg:pl-8">
          <ImageReveal src={AboutImg} alt="Marota students on a shoot" className="aspect-[4/5] w-[78%] rounded-xl" />
          <motion.div style={{ y: yBack }} className="absolute bottom-[-8%] right-0 w-[48%]">
            <ImageReveal
              src={AboutImg2}
              alt="Marota students in class"
              className="aspect-square rounded-xl ring-8 ring-ink"
              delay={0.25}
              direction="up"
            />
          </motion.div>
          <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] backdrop-blur">
            Frame 01
          </span>
        </div>
      </div>

      <div className="mt-28 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08} className="bg-ink px-6 py-8">
            <p className="display text-4xl sm:text-5xl">
              <Counter to={s.value} />
              <span className="text-brand">{s.suffix}</span>
            </p>
            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-mute">{s.label}</p>
          </FadeUp>
        ))}
      </div>
    </Scene>
  );
}
