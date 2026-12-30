import { useEffect } from "react";
import Lenis from "lenis";
import { motion, useReducedMotion, useScroll } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Members from "./components/Members";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Backstage from "./components/Backstage";
import Repertoire from "./components/Repertoire";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      anchors: true,
      smoothKeyboard: true,
    });
    return () => lenis.destroy();
  }, [reducedMotion]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-100 h-0.75 w-full origin-left bg-[#c9b78c]"
        style={{ scaleX: reducedMotion ? 0 : scrollYProgress }}
      />
      <a
        className="fixed -top-20 left-2.5 z-101 bg-white p-3 focus:top-2"
        href="#inicio"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="inicio">
        <Hero />
        <About />
        <Members />
        <Events />
        <Gallery />
        <Backstage />
        <Repertoire />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
export default App;
