import Seal from "../assets/logo-seal.png";
import { useLang } from "../i18n/LanguageProvider";

/** Marota wordmark: the college seal + MAROTA | FILM & SOFTWARE COLLEGE, after the official poster. */
export default function Wordmark({ size = "md", nameOnly = false }) {
  const big = size === "lg";
  const { t } = useLang();
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <img
        src={Seal}
        alt=""
        width={big ? 64 : 44}
        height={big ? 64 : 44}
        className={`${big ? "h-12 w-12 sm:h-16 sm:w-16" : "h-10 w-10 sm:h-11 sm:w-11"} shrink-0 drop-shadow-[0_0_10px_rgba(239,149,0,0.25)]`}
      />
      <span
        className={`display ${big ? "text-[2rem] sm:text-5xl" : "text-[1.55rem] sm:text-[1.8rem]"} font-black uppercase leading-none tracking-[-0.03em] text-paper`}
      >
        {t.wordmark.name}
      </span>
      {!nameOnly && <span className={`${big ? "h-10 sm:h-12" : "h-8 sm:h-9"} w-[1.5px] bg-paper/35`} />}
      {!nameOnly && <span
        className={`display ${big ? "text-xs sm:text-base" : "text-[0.7rem] sm:text-[0.8rem]"} font-black uppercase leading-[1.1] tracking-[0.03em]`}
      >
        <span className="block whitespace-nowrap text-brand-soft">{t.wordmark.line1}</span>
        <span className="block whitespace-nowrap text-paper">{t.wordmark.line2}</span>
      </span>}
    </span>
  );
}
