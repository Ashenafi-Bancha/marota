import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../sections/Hero";
import Marquee from "../sections/Marquee";
import About from "../sections/About";
import Programs from "../sections/Programs";
import Campus from "../sections/Campus";
import Projects from "../sections/Projects";
import Journey from "../sections/Journey";
import Mentors from "../sections/Mentors";
import Voices from "../sections/Voices";
import Faq from "../sections/Faq";
import Gallery from "../sections/Gallery";
import Contact from "../sections/Contact";
import { useSmoothScroll } from "../components/SmoothScroll";

export default function Home({ ready }) {
  const { hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) return undefined;
    const id = setTimeout(() => scrollTo(hash), 120);
    return () => clearTimeout(id);
  }, [hash, scrollTo]);

  return (
    <main>
      <Hero ready={ready} />
      <Marquee />
      <About />
      <Programs />
      <Campus />
      <Projects />
      <Journey />
      <Mentors />
      <Voices />
      <Faq />
      <Gallery />
      <Contact />
    </main>
  );
}
