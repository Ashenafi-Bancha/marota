import { FaFacebookF, FaTelegramPlane, FaTiktok, FaYoutube } from "react-icons/fa";
import { socials } from "../brand/brand";

const icons = { Facebook: FaFacebookF, Telegram: FaTelegramPlane, TikTok: FaTiktok, YouTube: FaYoutube };

/**
 * Round social buttons in the brand style: a thin outline that fills red from
 * the bottom on hover, with the icon lifting slightly.
 */
export default function SocialIcons({ size = "md", className = "" }) {
  const box = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-10 w-10" : "h-11 w-11";
  return (
    <ul className={`flex flex-wrap ${size === "sm" ? "gap-2" : "gap-3"} ${className}`}>
      {socials.map((s) => {
        const Icon = icons[s.label];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
              className={`group relative grid ${box} place-items-center overflow-hidden rounded-full border border-line-strong text-paper/80 transition-colors duration-500 hover:border-brand hover:text-paper`}
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              {Icon && <Icon className="relative text-[1.05rem] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
