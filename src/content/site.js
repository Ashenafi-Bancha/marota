import Mathewos from "../assets/instructors/Ermias.jpg";
import Lidya from "../assets/instructors/Lidya.jpg";
import Eyonadab from "../assets/instructors/eyonadab.jpg";
import Kidist from "../assets/instructors/Kdist.jpg";
import Salah from "../assets/instructors/salah.jpg";
import Wondimagegn from "../assets/instructors/wonde.jpg";
import Mercy from "../assets/instructors/mercy.jpg";

import TAshenafi from "../assets/testimonials/ashenafi.jpg";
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

import Camera from "../assets/camera.jpg";
import CameraMen from "../assets/camera-men.jpg";
import CameraFemale from "../assets/camera-female.jpg";
import Programmer from "../assets/programmer.jpg";
import Designer from "../assets/graphics-designer.jpg";
import PcGroup from "../assets/pc-users-group.jpg";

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
  "AI & Machine Learning",
  "Digital Marketing",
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
    quote: "Marota turned my potential into results. Through practical full-stack training and mentorship I went from beginner to employed developer and confident freelancer.",
    name: "Ashenafi Bancha",
    role: "Full-Stack Web Developer",
    img: TAshenafi,
  },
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

// Photos used in the 3D hero ring and the campus film strip
export const heroFrames = [Camera, Programmer, CameraFemale, Designer, CameraMen, PcGroup, G2, G5];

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
