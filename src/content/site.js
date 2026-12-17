import Mathewos from "../assets/instructors/Ermias.jpg";
import Lidya from "../assets/instructors/Lidya.jpg";
import Eyonadab from "../assets/instructors/eyonadab.jpg";
import Kidist from "../assets/instructors/Kdist.jpg";
import Salah from "../assets/instructors/salah.jpg";
import Wondimagegn from "../assets/instructors/wonde.jpg";
import Mercy from "../assets/instructors/mercy.jpg";

import TTemesgen from "../assets/testimonials/Temesgen.jpg";
import TKidest from "../assets/testimonials/Kidst.jpg";
import TBereket from "../assets/testimonials/berekt.jpg";

import G1 from "../assets/gallery/marota1.jpg";
import G2 from "../assets/gallery/marota2.jpg";
import G3 from "../assets/gallery/marota3.jpg";
import G4 from "../assets/gallery/marota4.jpg";
import G5 from "../assets/gallery/marota5.jpg";
import G6 from "../assets/gallery/marota6.jpg";
import G7 from "../assets/gallery/marota7.jpg";
import G8 from "../assets/gallery/marota8.jpg";
import Building2 from "../assets/marota-building2.jpg";
import Building3 from "../assets/marota-building3.jpg";

import OnSet from "../assets/about4.jpg";
import LensPractice from "../assets/about1.jpg";
import CameraClass from "../assets/about5.jpg";
import GoldenHour from "../assets/gallery/memory-image.png";
import Location from "../assets/marota-location.jpg";

import { diplomaLevels, shortCourses } from "./courses.js";

export { diplomaLevels, shortCourses };

export const disciplines = [
  "Cinematography",
  "Photography",
  "Video Editing",
  "Directing",
  "Graphic Design",
  "Web Development",
  "Databases",
  "Networking",
  "Engineering Software",
  "Computer Skills",
];

export const stats = [
  { value: 500, suffix: "+", label: "Graduates" },
  { value: diplomaLevels.length, suffix: "", label: "Diploma levels" },
  { value: shortCourses.length, suffix: "", label: "Short courses" },
  { value: 8, suffix: "", label: "Years teaching" },
];

export const pillars = [
  {
    kicker: "Mission",
    text: "To empower people with creative and digital skills in filmmaking, software development and design — so they can compete globally and lead Ethiopia’s digital transformation.",
  },
  {
    kicker: "Vision",
    text: "To become Ethiopia’s leading centre of excellence in film, software and digital innovation — with Wolaita and Ethiopia standing as global contributors.",
  },
];

export const journey = [
  { title: "Choose your track", detail: "A diploma level or a short course — we help you pick the one that matches your goal." },
  { title: "Learn by doing", detail: "Every week is practical: shoots, edits, builds and lab work, not just slides." },
  { title: "Get mentored", detail: "Working instructors review your work and push it to a professional standard." },
  { title: "Graduate with a reel", detail: "Leave with a certificate and a portfolio of real work you can show." },
];

export const instructors = [
  { name: "Mathewos Ermias", role: "Photography & Videography · Coordinator", img: Mathewos },
  { name: "Salah Anjoniyo", role: "Film", img: Salah },
  { name: "Eyonadab Malove", role: "Scriptwriting, Directing & Acting", img: Eyonadab },
  { name: "Mercy Tekile", role: "Video & Photo Editing", img: Mercy },
  { name: "Kidist Yonas", role: "Graphic Design", img: Kidist },
  { name: "Wondimagegn Desta", role: "Web Design & Database Administration", img: Wondimagegn },
  { name: "Lidiya Yonas", role: "Basic Computer Skills & Customer Service", img: Lidya },
];

export const testimonials = [
  {
    quote: "Hands-on training changed my editing workflow. I now deliver client projects faster and with real confidence.",
    name: "Temesgen",
    role: "Video Editor",
    img: TTemesgen,
  },
  {
    quote: "Mentorship and project-based learning sharpened my creative process from first concept to final output.",
    name: "Kidest Yonas",
    role: "Graphic Designer",
    img: TKidest,
  },
  {
    quote: "The photography and videography training strengthened my shooting, lighting and storytelling. I produce visual projects with far more confidence now.",
    name: "Bereket Mesfin",
    role: "Photography & Videography Student",
    img: TBereket,
  },
];

// Hero slideshow — real Marota photos, widest/sharpest first
export const heroShot = { src: OnSet, alt: "On set · classroom shoot", focus: "65% 50%" };

export const campusFrames = [
  { src: G2, caption: "Graduation day" },
  { src: G1, caption: "On campus" },
  { src: Building3, caption: "Marota, Wolaita Sodo" },
  { src: G3, caption: "Class of creators" },
  { src: G4, caption: "In the lab" },
  { src: G5, caption: "Behind the lens" },
  { src: Building2, caption: "Our home" },
  { src: G6, caption: "Studio session" },
  { src: G7, caption: "Mentorship" },
  { src: G8, caption: "Community" },
];

// Every photo, for the gallery. `size` sets the tile shape in the mosaic:
// big (2×2), wide (2×1), tall (1×2) or normal (1×1).
export const galleryCategories = ["All", "On set", "Classes", "People", "Campus"];

export const galleryPhotos = [
  { src: OnSet, caption: "On set · classroom shoot", category: "On set", size: "big", focus: "65% 50%" },
  { src: G2, caption: "Graduation day", category: "People", size: "normal" },
  { src: G3, caption: "Class of creators", category: "People", size: "wide" },
  { src: CameraClass, caption: "Photography class", category: "On set", size: "tall", focus: "50% 30%" },
  { src: G1, caption: "On campus", category: "Classes", size: "normal" },
  { src: G6, caption: "Studio session", category: "Classes", size: "wide" },
  { src: Building2, caption: "Our home", category: "Campus", size: "tall" },
  { src: GoldenHour, caption: "Golden-hour crew", category: "On set", size: "wide" },
  { src: G5, caption: "Behind the lens", category: "People", size: "normal" },
  { src: LensPractice, caption: "Lens practice", category: "On set", size: "normal" },
  { src: G4, caption: "In the lab", category: "Classes", size: "wide" },
  { src: G7, caption: "Mentorship", category: "Classes", size: "wide" },
  { src: Building3, caption: "Marota, Wolaita Sodo", category: "Campus", size: "wide" },
  { src: G8, caption: "Community", category: "Classes", size: "wide" },
  { src: Location, caption: "Tona Market Centre", category: "Campus", size: "wide" },
];

export const faqs = [
  {
    q: "Do I need experience before I join?",
    a: "No. Beginner tracks start from the fundamentals and build up to professional, portfolio-ready work.",
  },
  {
    q: "What is the difference between a diploma and a short course?",
    a: "Diploma programmes run across Levels 1–5 in three fields and are taught in person on campus. Short courses are focused, flexible programmes offered both online and in person.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Yes. Learners who complete the required coursework and assessments receive a certificate from Marota.",
  },
  {
    q: "How do I enrol?",
    a: "Call or message admissions, send the form at the bottom of this page, or visit us in Wolaita Sodo. We’ll help you choose a track and a start date.",
  },
];

// Projects: films made by the Marota family, played from YouTube
export const films = {
  channel: { name: "Wollywood Cinema", url: "https://www.youtube.com/channel/UCm7w4tcvaiykcV4DocSlaeA" },
  feature: {
    id: "uI_bu83Ae58",
    still: "https://i.ytimg.com/vi/a8Duf8knrKI/maxresdefault.jpg",
    titleAm: "መንታ ትውልድ",
    title: "School Life",
    kind: "High-school drama",
    year: "2025",
    runtime: "23 min",
    language: "Amharic",
    views: "15K+",
    synopsis:
      "Friendship, first love and the pressure of growing up, all inside one classroom. A school-life drama made by the Marota family and released on Wollywood Cinema.",
  },
  extras: [
    { id: "a8Duf8knrKI", still: "https://i.ytimg.com/vi/a8Duf8knrKI/hq2.jpg", title: "School Life · Teaser", kind: "Trailer", runtime: "1:27" },
    { id: "P-VgdB6346U", title: "School Life at Gifaatta", kind: "Behind the scenes", runtime: "9:00" },
    { id: "6aoZIH1SFZ0", title: "The cast returns", kind: "Coming soon", runtime: "4:24" },
    { id: "9ChRsBH0jZM", hd: true, title: "Bekel (Revenge) · Part one", kind: "Short film · Cinema students", runtime: "1:47" },
  ],
};
