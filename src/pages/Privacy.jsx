import { useEffect } from "react";
import { contact } from "../brand/brand";
import { useLang } from "../i18n/LanguageProvider";

export default function Privacy() {
  const { t } = useLang();
  const pv = t.privacy;

  useEffect(() => {
    document.title = `${pv.title} · ${t.brandName}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = t.meta.title;
    };
  }, [pv.title, t]);

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
      <p className="eyebrow">{pv.legal}</p>
      <h1 className="display mt-6 text-5xl font-black uppercase sm:text-6xl">{pv.title}</h1>
      <div className="mt-12 space-y-8 leading-relaxed text-paper/75">
        {pv.sections.map((s) => (
          <section key={s.h}>
            <h2 className="display mb-2 text-xl text-paper">{s.h}</h2>
            <p>{s.p}</p>
          </section>
        ))}
        <section>
          <h2 className="display mb-2 text-xl text-paper">{pv.contactH}</h2>
          <p>
            {pv.contactP(contact.phones[0].label)}
            <a className="text-brand" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
