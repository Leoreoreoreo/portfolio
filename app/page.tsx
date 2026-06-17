import Background from "./components/Background";
import GlassFilters from "./components/GlassFilters";
import PointerFX from "./components/PointerFX";
import ClickRipple from "./components/ClickRipple";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <>
      <GlassFilters />
      <PointerFX />
      <ClickRipple />
      <Background />
      <Nav />
      <main id="top">
        <Hero />
        <Projects />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Footer />
        </Reveal>
      </main>
    </>
  );
}
