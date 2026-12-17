import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

/** Headline that rises line-by-line out of a mask, like a title card. */
export function SplitReveal({ lines, as = "h2", className = "", delay = 0, lineClassName = "" }) {
  // The visibility check sits on the heading itself: the masked lines start
  // clipped out of view, so they could never trigger it on their own.
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-10% 0px" }}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Generic fade-and-rise for blocks of content. */
export function FadeUp({ children, delay = 0, className = "", as = "div", y = 28 }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Comp>
  );
}

export function SectionLabel({ index, children }) {
  return (
    <p className="eyebrow">
      <span className="text-brand">{String(index).padStart(2, "0")}</span>
      <span>/ {children}</span>
    </p>
  );
}
