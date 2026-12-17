import Seal from "../assets/logo-seal.png";
import { useLang } from "../i18n/LanguageProvider";

/** Marota wordmark: the college seal + MAROTA | FILM & SOFTWARE COLLEGE, after the official poster. */
export default function Wordmark({ size = "md" }) {
  const big = size === "lg";
  const { t } = useLang();
  return (
    <span className="flex items-center gap-2.5">
      <img
        src={Seal}
        alt=""
        width={big ? 64 : 44}
        height={big ? 64 : 44}
        className={`${big ? "h-16 w-16" : "h-11 w-11"} shrink-0 drop-shadow-[0_0_10px_rgba(239,149,0,0.25)]`}
      />
      <span className={`display ${big ? "text-5xl" : "text-[1.6rem]"} font-black uppercase leading-none tracking-[-0.04em]`}>
        {t.wordmark.name}
      </span>
      <span className={`${big ? "h-12" : "h-8"} w-px bg-line-strong`} />
      <span className={`display ${big ? "text-base" : "text-[0.62rem]"} font-extrabold uppercase leading-[1.05] tracking-[0.02em]`}>
        <span className="block text-brand">{t.wordmark.line1}</span>
        <span className="block">{t.wordmark.line2}</span>
      </span>
    </span>
  );
}
