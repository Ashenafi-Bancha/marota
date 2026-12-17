import { Link } from "react-router-dom";
import { contact, navLinks } from "../brand/brand";
import { useLang } from "../i18n/LanguageProvider";
import SocialIcons from "./SocialIcons";
import Wordmark from "./Wordmark";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLang();
  const f = t.footer;
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2 pt-20">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark size="lg" />
          <p className="mt-6 max-w-sm text-paper/80">{f.slogan}</p>
          <p className="mt-1 text-sm text-mute">{f.sloganAlt}</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">{f.explore}</p>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link to={`/${l.href}`} className="text-paper/80 hover:text-brand">{t.nav.links[l.key]}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">{f.follow}</p>
          <SocialIcons className="mt-5" size="sm" />
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">{f.admissions}</p>
          <ul className="mt-5 space-y-2.5 text-paper/80">
            {contact.phones.map((p) => (
              <li key={p.href}><a href={p.href} className="hover:text-brand">{p.label}</a></li>
            ))}
            <li className="text-mute">{t.contact.address}</li>
          </ul>
        </div>
      </div>

      <p
        className="display pointer-events-none mt-16 select-none whitespace-nowrap text-center text-[15vw] font-black uppercase leading-[0.8] text-outline"
        aria-hidden="true"
      >
        {f.giant}
      </p>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{f.rights(year)}</p>
          <Link to="/privacy" className="hover:text-paper">{f.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
