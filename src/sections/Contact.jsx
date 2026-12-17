import { useState } from "react";
import { ArrowUpRight, Check, Loader2, MapPin, Phone } from "lucide-react";
import { SectionLabel, SplitReveal, FadeUp } from "../components/Reveal";
import { contact, socials, brand } from "../brand/brand";
import { diplomaLevels, shortCourses } from "../content/site";

const programs = [
  ...[...new Set(diplomaLevels.flatMap((l) => l.courses.map((c) => c.title)))].map((t) => `Diploma — ${t}`),
  ...shortCourses.map((c) => `Short course — ${c.title}`),
  "Not sure yet",
];

const field =
  "w-full rounded-xl border border-line bg-transparent px-4 py-3.5 text-paper placeholder:text-dim outline-none transition focus:border-brand";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._honey) return;
    setStatus("sending");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Website enquiry — ${data.program || "General"}` }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      e.target.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Registration banner — "Registration is open" in the poster's red */}
      <div className="relative bg-brand py-5 text-paper">
        <div className="marquee-track" style={{ "--marquee-duration": "30s" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="display flex items-center gap-8 pr-8 text-2xl font-black uppercase sm:text-4xl" aria-hidden={i > 0}>
              Enrollment is open <span className="font-sans text-xl font-bold normal-case sm:text-3xl">ምዝገባ ጀምሯል</span> <span>✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-36">
        <SectionLabel index={8}>Contact & admissions</SectionLabel>
        <SplitReveal
          className="display mt-8 text-[clamp(2.8rem,8vw,8rem)] font-black uppercase"
          lines={["Your story", <span key="s" className="text-brand">starts here.</span>]}
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <FadeUp className="space-y-10 lg:col-span-5">
            <div>
              <p className="eyebrow">Call admissions</p>
              <div className="mt-4 space-y-1">
                {contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="display group flex items-center gap-3 text-4xl transition-colors hover:text-brand sm:text-5xl">
                    <Phone size={26} className="text-brand" /> {p.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Visit the campus</p>
              <a href={contact.mapLink} target="_blank" rel="noreferrer" className="mt-4 flex items-start gap-3 text-xl hover:text-brand">
                <MapPin size={22} className="mt-1 shrink-0 text-brand" />
                <span>
                  {contact.address}
                  <span className="mt-1 block text-base text-mute">{contact.addressAm}</span>
                </span>
              </a>
            </div>
            <div>
              <p className="eyebrow">Email & social</p>
              <a href={`mailto:${contact.email}`} className="mt-4 block text-lg hover:text-brand">{contact.email}</a>
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-ghost !px-4 !py-2 text-sm">
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title={`Map to ${brand.name}`}
                src={contact.mapEmbed}
                className="h-64 w-full grayscale invert-[0.9] hue-rotate-180 contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <form onSubmit={submit} className="glass space-y-5 rounded-3xl p-6 sm:p-10">
              <p className="display text-2xl uppercase">Ask about a program</p>
              <p className="-mt-2 text-sm text-mute">We reply by phone or email, usually within a day.</p>
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-mute">Full name</span>
                  <input name="name" required className={field} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-mute">Phone</span>
                  <input name="phone" type="tel" required className={field} placeholder="09…" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">Email (optional)</span>
                <input name="email" type="email" className={field} placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">Program of interest</span>
                <select name="program" className={`${field} appearance-none`} defaultValue="">
                  <option value="" disabled className="bg-ink">Choose a program</option>
                  {programs.map((p) => (
                    <option key={p} value={p} className="bg-ink">{p}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-mute">Message</span>
                <textarea name="message" rows={4} className={field} placeholder="Tell us what you’d like to learn" />
              </label>
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full justify-center disabled:opacity-60">
                {status === "sending" ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending…</>
                ) : status === "sent" ? (
                  <><Check size={18} /> Sent — we’ll be in touch</>
                ) : (
                  <>Send enquiry <ArrowUpRight size={18} /></>
                )}
              </button>
              {status === "error" && (
                <p className="text-sm text-brand-soft" role="alert">
                  Something went wrong. Please call us on {contact.phones[0].label} instead.
                </p>
              )}
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
