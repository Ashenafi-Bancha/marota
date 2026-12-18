import { useState } from "react";
import { ArrowUpRight, Check, Loader2, Mail, MapPin, Phone } from "lucide-react";
import SocialIcons from "../components/SocialIcons";
import Scene from "../components/Scene";
import { SplitReveal, FadeUp, headingClass } from "../components/Reveal";
import { contact } from "../brand/brand";
import * as en from "../content/site";
import { useLang } from "../i18n/LanguageProvider";
import { ui } from "../i18n/ui";

// Program choices: the label is in the visitor's language, the value sent to
// admissions is always English so enquiries read the same in the inbox.
function programOptions(c, t) {
  const fields = (levels) => [...new Set(levels.flatMap((l) => l.courses.map((x) => x.title)))];
  const enFields = fields(en.diplomaLevels);
  const e = ui.en.contact;
  return [
    ...fields(c.diplomaLevels).map((f, i) => ({ value: `${e.diplomaPrefix} — ${enFields[i]}`, label: `${t.contact.diplomaPrefix} — ${f}` })),
    ...c.shortCourses.map((x, i) => ({ value: `${e.shortPrefix} — ${en.shortCourses[i].title}`, label: `${t.contact.shortPrefix} — ${x.title}` })),
    { value: e.notSure, label: t.contact.notSure },
  ];
}

const field =
  "w-full rounded-xl border border-line bg-transparent px-4 py-3.5 text-paper placeholder:text-dim outline-none transition focus:border-brand";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const { t, c, lang } = useLang();
  const k = t.contact;
  const programs = programOptions(c, t);

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._honey) return;
    setStatus("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, language: lang === "am" ? "Amharic" : "English", _subject: `Website enquiry — ${data.program || "General"}` }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      e.target.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Registration banner — "Registration is open" in the poster's red */}
      <div className="relative overflow-hidden bg-brand py-4 text-paper">
        <div className="marquee-track" style={{ "--marquee-duration": "30s" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="display flex items-center gap-8 pr-8 text-xl font-black uppercase sm:text-3xl" aria-hidden={i > 0}>
              {k.banner} {k.bannerAlt && <span className="font-sans text-lg font-bold normal-case sm:text-2xl">{k.bannerAlt}</span>} <span>✦</span>
            </span>
          ))}
        </div>
      </div>

      <Scene id="contact" index={10} title={t.titles.contact}>
        <SplitReveal
          className={headingClass}
          lines={[k.h1, <span key="s" className="text-brand">{k.h2}</span>]}
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <FadeUp className="space-y-10 lg:col-span-5">
            <div>
              <p className="eyebrow">{k.call}</p>
              <div className="mt-4 space-y-1">
                {contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="display group flex items-center gap-3 text-2xl transition-colors hover:text-brand sm:text-3xl">
                    <Phone size={20} className="text-brand" /> {p.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">{k.visit}</p>
              <a href={contact.mapLink} target="_blank" rel="noreferrer" className="mt-4 flex items-start gap-3 text-lg hover:text-brand sm:text-xl">
                <MapPin size={20} className="mt-1 shrink-0 text-brand" />
                <span>
                  {k.address}
                  {k.addressAlt && <span className="mt-1 block text-base text-mute">{k.addressAlt}</span>}
                </span>
              </a>
            </div>
            <div>
              <p className="eyebrow">{k.emailSocial}</p>
              <a href={`mailto:${contact.email}`} className="mt-4 flex items-center gap-3 break-all text-base hover:text-brand sm:text-lg">
                <Mail size={20} className="shrink-0 text-brand" /> {contact.email}
              </a>
              <SocialIcons className="mt-5" />
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title={k.mapTitle}
                src={contact.mapEmbed}
                className="h-64 w-full grayscale invert-[0.9] hue-rotate-180 contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <form onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-10">
              <p className="display text-xl uppercase">{k.formTitle}</p>
              <p className="-mt-2 text-sm text-mute">{k.reply}</p>
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-mute">{k.name}</span>
                  <input name="name" required className={field} placeholder={k.namePh} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-mute">{k.phone}</span>
                  <input name="phone" type="tel" required className={field} placeholder="09…" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">{k.email}</span>
                <input name="email" type="email" className={field} placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">{k.program}</span>
                <select name="program" className={`${field} appearance-none`} defaultValue="">
                  <option value="" disabled className="bg-ink">{k.choose}</option>
                  {programs.map((p) => (
                    <option key={p.value} value={p.value} className="bg-ink">{p.label}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">{k.message}</span>
                <textarea name="message" rows={4} className={field} placeholder={k.messagePh} />
              </label>
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full justify-center disabled:opacity-60">
                {status === "sending" ? (
                  <><Loader2 size={18} className="animate-spin" /> {k.sending}</>
                ) : status === "sent" ? (
                  <><Check size={18} /> {k.sent}</>
                ) : (
                  <>{k.send} <ArrowUpRight size={18} /></>
                )}
              </button>
              {status === "error" && (
                <p className="text-sm text-brand-soft" role="alert">
                  {k.error(contact.phones[0].label)}
                </p>
              )}
            </form>
          </FadeUp>
        </div>
      </Scene>
    </>
  );
}
