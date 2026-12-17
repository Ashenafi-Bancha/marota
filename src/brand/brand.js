// Brand facts and contact details used across the site.
// Page text in both languages lives in src/i18n (CSS colours live in tokens.css).

export const brand = {
  name: "Marota Film and Software College",
  shortName: "Marota",
  tagline: "Where film meets code.",
  // The official motto, ማሮታ፦ የፈጠራ እና የቴክኖሎጂ መፍለቂያ, means "Marota: the
  // wellspring of creativity and technology". The English keeps the spring image.
  slogan: "Where creativity and technology spring to life",
  sloganAm: "ማሮታ – የፈጠራ እና የቴክኖሎጂ መፍለቂያ",
  amharicName: "ማሮታ",
  city: "Wolaita Sodo",
  country: "Ethiopia",
  founded: 2018,
  colors: {
    brand: "#e3141d",
    brandSoft: "#ff4b52",
    ink: "#070707",
  },
};

export const contact = {
  phones: [
    { label: "097 311 1157", href: "tel:+251973111157" },
    { label: "092 897 6393", href: "tel:+251928976393" },
  ],
  email: "mathsermi50@gmail.com",
  address: "Tona Market Centre, Wolaita Sodo, Ethiopia",
  addressAm: "ወላይታ ሶዶ ጦና የገበያ ማዕከል",
  // Contact form posts here (no database needed)
  formEndpoint: "https://formsubmit.co/ajax/mathsermi50@gmail.com",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.2198053415345!2d37.75941632506457!3d6.864241697021886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17b1b1b35cb64c57%3A0x2b85cac60db3cfca!2sMarota%20Cinematography%20and%20Software%20Institute!5e0!3m2!1sen!2set!4v1757023402571!5m2!1sen!2set",
  mapLink: "https://maps.google.com/?q=Marota+Cinematography+and+Software+Institute",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100087120218376" },
  { label: "Telegram", href: "https://t.me/marota132" },
  { label: "TikTok", href: "https://www.tiktok.com/@mfsc2857" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCYxPI7bef6t6uGjywEnYJsQ" },
];

export const navLinks = [
  { key: "home", label: "Home", href: "#top" },
  { key: "about", label: "About", href: "#about" },
  { key: "programs", label: "Programs", href: "#programs" },
  { key: "campus", label: "Campus", href: "#campus" },
  { key: "projects", label: "Projects", href: "#projects" },
  { key: "mentors", label: "Mentors", href: "#mentors" },
  { key: "gallery", label: "Gallery", href: "#gallery" },
  { key: "contact", label: "Contact", href: "#contact" },
];
