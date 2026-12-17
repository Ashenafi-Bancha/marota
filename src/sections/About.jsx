import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionLabel, FadeUp } from "../components/Reveal";
import { pillars, stats } from "../content/site";
import Counter from "../components/Counter";
import AboutImg from "../assets/about1.jpg";
import AboutImg2 from "../assets/about4.jpg";

const manifesto =
  "We believe the next great stories from Ethiopia will be shot, edited and coded by the people who live them. Marota puts the camera and the keyboard in their hands.";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

export default function About() {
  const textRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.45"] });
  const words = manifesto.split(" ");

  const imgRef = useRef(null);
  const { scrollYProgress: imgProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const y1 = useTransform(imgProgress, [0, 1], ["-12%", "12%"]);
  const y2 = useTransform(imgProgress, [0, 1], ["18%", "-18%"]);

  return (
    <section id="about" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-40">
      <SectionLabel index={1}>The college</SectionLabel>

      <p ref={textRef} className="display mt-10 max-w-6xl text-[clamp(1.9rem,4.6vw,4.4rem)] !leading-[1.04]">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w === "shot," || w === "coded" ? <span className="serif-accent">{w}</span> : w}
          </Word>
        ))}
      </p>

      <div ref={imgRef} className="mt-24 grid items-end gap-10 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:col-span-5">
          <motion.img style={{ y: y1 }} src={AboutImg} alt="Students learning at Marota" className="absolute inset-0 h-[124%] w-full -top-[12%] object-cover" loading="lazy" />
          <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] backdrop-blur">Frame 01</span>
        </div>

        <div className="space-y-10 md:col-span-4 md:col-start-7">
          {pillars.map((p, i) => (
            <FadeUp key={p.kicker} delay={i * 0.1}>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand">{p.kicker}</p>
              <p className="mt-3 text-lg leading-relaxed text-paper/80">{p.text}</p>
            </FadeUp>
          ))}
        </div>

        <div className="relative hidden aspect-[3/4] overflow-hidden rounded-2xl md:col-span-2 md:block">
          <motion.img style={{ y: y2 }} src={AboutImg2} alt="" className="absolute inset-0 h-[136%] w-full -top-[18%] object-cover" loading="lazy" />
        </div>
      </div>

      <div className="mt-28 grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08} className={`border-line py-10 pr-6 ${i % 2 ? "pl-6 border-l" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}>
            <p className="display text-6xl sm:text-7xl">
              <Counter to={s.value} />
              <span className="text-brand">{s.suffix}</span>
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-mute">{s.label}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
