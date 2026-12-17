import { Link } from "react-router-dom";
import { brand, contact, navLinks, socials } from "../brand/brand";
import Wordmark from "./Wordmark";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2 pt-20">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark size="lg" />
          <p className="mt-6 max-w-sm text-paper/70">{brand.slogan}.</p>
          <p className="mt-1 text-sm text-mute">{brand.sloganAm}</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link to={`/${l.href}`} className="text-paper/80 hover:text-brand">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">Follow</p>
          <ul className="mt-5 space-y-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-brand">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">Admissions</p>
          <ul className="mt-5 space-y-2.5 text-paper/80">
            {contact.phones.map((p) => (
              <li key={p.href}><a href={p.href} className="hover:text-brand">{p.label}</a></li>
            ))}
            <li className="text-mute">{contact.address}</li>
          </ul>
        </div>
      </div>

      <p
        className="display pointer-events-none mt-16 select-none whitespace-nowrap text-center text-[18.5vw] font-black uppercase leading-[0.8] text-outline"
        aria-hidden="true"
      >
        Marota
      </p>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <Link to="/privacy" className="hover:text-paper">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
