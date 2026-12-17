import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { contact, navLinks } from "../brand/brand";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import SocialIcons from "./SocialIcons";
import { navIcons } from "./navIcons";
import { useLang } from "../i18n/LanguageProvider";
import { useSmoothScroll } from "./SmoothScroll";
import Wordmark from "./Wordmark";

const ease = [0.22, 1, 0.36, 1];

/** EN | አማ switch: a sliding red pill marks the current language. */
function LangSwitch({ className = "" }) {
  const { lang, setLang, t } = useLang();
  const options = [
    { id: "en", label: "EN", name: "English" },
    { id: "am", label: "አማ", name: "አማርኛ" },
  ];
  return (
    <div role="group" aria-label={t.nav.language} className={`relative flex rounded-full border border-line-strong p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          lang={o.id}
          onClick={() => setLang(o.id)}
          aria-pressed={lang === o.id}
          title={o.name}
          className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-500 ${
            lang === o.id ? "text-paper" : "text-paper/60 hover:text-paper"
          }`}
        >
          {lang === o.id && (
            <motion.span layoutId={`lang-pill-${className.includes("menu") ? "m" : "d"}`} className="absolute inset-0 -z-10 rounded-full bg-brand" transition={{ duration: 0.5, ease }} />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();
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
        <nav className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-2 px-4 py-3 sm:px-8">
          <Link to="/" onClick={() => pathname === "/" && scrollTo(0)} className="flex items-center gap-3" aria-label={t.nav.home}>
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group relative text-sm text-paper/80 transition hover:text-paper"
                >
                  {t.nav.links[l.key]}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <LangSwitch className="hidden sm:flex" />
            <a href="#contact" onClick={go("#contact")} className="btn btn-primary hidden !py-2.5 sm:inline-flex lg:hidden xl:inline-flex">
              {t.nav.apply}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`relative grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500 lg:hidden ${
                open ? "border-brand bg-brand" : "border-line-strong bg-ink/40"
              }`}
              aria-label={open ? t.nav.close : t.nav.open}
              aria-expanded={open}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  className="grid place-items-center"
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.3 }}
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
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
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col gap-8 overflow-y-auto bg-ink px-5 pb-8 pt-24 sm:px-8 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <ul className="border-t border-line">
              {navLinks.map((l, i) => {
                const Icon = navIcons[l.key];
                return (
                  <li key={l.href} className="overflow-hidden border-b border-line">
                    <motion.a
                      href={l.href}
                      onClick={go(l.href)}
                      className="group flex items-center gap-4 py-3.5"
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.7, ease, delay: 0.12 + i * 0.05 }}
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand/40 bg-brand/10 text-brand transition-colors duration-300 group-active:bg-brand group-active:text-paper">
                        {Icon && <Icon size={18} strokeWidth={1.8} />}
                      </span>
                      <span className="display flex-1 text-xl">{t.nav.links[l.key]}</span>
                      <ArrowRight size={18} className="text-paper/40 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.a>
                  </li>
                );
              })}
            </ul>

            <motion.div
              className="mt-auto space-y-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.5 }}
            >
              <a href="#contact" onClick={go("#contact")} className="btn btn-primary w-full justify-center">
                {t.nav.apply} <ArrowRight size={17} />
              </a>
              <div className="grid gap-2">
                {contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-paper">
                    <Phone size={17} className="text-brand" /> {p.label}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <SocialIcons size="sm" />
                <LangSwitch className="menu sm:hidden" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
