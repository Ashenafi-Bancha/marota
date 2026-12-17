import { useEffect } from "react";
import { brand, contact } from "../brand/brand";

export default function Privacy() {
  useEffect(() => {
    document.title = `Privacy · ${brand.name}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = `${brand.name} | Film, Software & Design Training in Wolaita Sodo`;
    };
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
      <p className="eyebrow">Legal</p>
      <h1 className="display mt-6 text-5xl font-black uppercase sm:text-6xl">Privacy</h1>
      <div className="mt-12 space-y-8 leading-relaxed text-paper/75">
        <section>
          <h2 className="display mb-2 text-xl text-paper">What we collect</h2>
          <p>
            This website has no accounts and stores no personal data itself. If you send the enquiry form, the
            details you type (name, phone, optional email, program and message) are delivered to our admissions
            inbox through the FormSubmit service so we can reply to you.
          </p>
        </section>
        <section>
          <h2 className="display mb-2 text-xl text-paper">How we use it</h2>
          <p>
            We use your details only to answer your enquiry and help with enrollment. We do not sell or share them
            for marketing.
          </p>
        </section>
        <section>
          <h2 className="display mb-2 text-xl text-paper">Third-party content</h2>
          <p>
            The page embeds a Google Map and loads web fonts from Google Fonts. Those services may receive your IP
            address under their own privacy policies.
          </p>
        </section>
        <section>
          <h2 className="display mb-2 text-xl text-paper">Contact</h2>
          <p>
            To ask about or remove an enquiry you sent, call {contact.phones[0].label} or email{" "}
            <a className="text-brand" href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
