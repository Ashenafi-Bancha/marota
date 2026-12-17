import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { brand, contact, navLinks, socials } from "../brand/brand";
import { useSmoothScroll } from "./SmoothScroll";
import Wordmark from "./Wordmark";

const ease = [0.22, 1, 0.36, 1];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // A red timeline along the top edge shows how far through the film you are
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== "/") {
      navigate("/" + href);
      return;
    }
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ink/70 backdrop-blur-xl border-b border-line" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-5 py-3 sm:px-8">
          <Link to="/" onClick={() => pathname === "/" && scrollTo(0)} className="flex items-center gap-3" aria-label={`${brand.shortName} home`}>
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group relative text-sm text-paper/80 transition hover:text-paper"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href="#contact" onClick={go("#contact")} className="btn btn-primary hidden !py-2.5 sm:inline-flex">
              Apply now
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line-strong lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className={`absolute h-px w-5 bg-paper transition duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-paper transition duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand shadow-[0_0_12px_rgba(227,20,29,0.8)]"
          style={{ scaleX: progress }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <ul className="space-y-2">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={go(l.href)}
                    className="display flex items-baseline gap-4 text-5xl"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
                  >
                    <span className="font-mono text-xs text-brand">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="space-y-4 text-sm text-mute">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="block text-paper">{p.label}</a>
              ))}
              <div className="flex flex-wrap gap-4">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-brand">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
