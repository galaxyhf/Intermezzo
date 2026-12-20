import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Members from "./components/Members";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Repertoire from "./components/Repertoire";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-100 h-0.75 w-full origin-left bg-[#c9b78c]"
        style={{ scaleX: reducedMotion ? 0 : progress }}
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
        <Repertoire />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
export default App;
