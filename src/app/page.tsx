import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import LiquidGlassFilter from "@/components/LiquidGlassFilter";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import MiniPlayer from "@/components/MiniPlayer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <LiquidGlassFilter />
      <Nav />
      <MiniPlayer />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
