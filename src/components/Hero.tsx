import { textLinkClass } from "../lib/styles";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { photo } from "../lib/site";

const Hero = () => {
  const reducedMotion = useReducedMotion();
  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);
  const x = useSpring(lightX, { stiffness: 100, damping: 24 });
  const y = useSpring(lightY, { stiffness: 100, damping: 24 });
  return (
    <section className="flex flex-col bg-forest pt-18.5 text-[#f7f5eb] min-[701px]:grid min-[701px]:grid-cols-[1fr_45%] min-[701px]:pt-22 min-[901px]:min-h-screen min-[901px]:grid-cols-[1fr_48%]">
      <div
        className="relative isolate flex flex-col justify-between overflow-clip px-[6%] pt-17.5 pb-6.25 min-[701px]:pt-[clamp(70px,8vw,130px)] min-[701px]:pr-[8%] min-[701px]:pb-8 min-[701px]:pl-[9%] min-[901px]:pl-[12%]"
        onPointerMove={({ pointerType, currentTarget, clientX, clientY }) => {
          if (reducedMotion || pointerType !== "mouse") return;
          const bounds = currentTarget.getBoundingClientRect();
          lightX.set((clientX - bounds.left - bounds.width / 2) * 0.65);
          lightY.set((clientY - bounds.top - bounds.height / 2) * 0.65);
        }}
        onPointerLeave={() => {
          lightX.set(0);
          lightY.set(0);
        }}
      >
        <motion.div
          aria-hidden="true"
          className="hero-light pointer-events-none absolute inset-0 -z-1 motion-reduce:transform-none!"
          style={{ x, y }}
        />
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[10px] font-bold tracking-[.2em] text-[#c0cdbb]">
            DOIS VIOLINOS, UM TECLADO
          </p>
          <h1 className="mt-7 mb-5.5 max-w-175 font-display text-[clamp(51px,12vw,74px)] leading-[1.02] tracking-[-.035em] min-[701px]:mt-9.25 min-[701px]:mb-6.75 min-[701px]:text-[clamp(48px,6vw,70px)] min-[901px]:text-[clamp(54px,5.5vw,92px)] [&_em]:font-normal [&_em]:text-[#c7d3bc]">
            Há momentos
            <br />
            que merecem <em className="hero-shine">música.</em>
          </h1>
          <p className="max-w-107.5 text-[15px] leading-[1.8] text-[#d4dfd1] min-[701px]:text-base">
            Música instrumental ao vivo para acompanhar histórias, encontros e
            celebrações inesquecíveis.
          </p>
          <div className="mt-7.5 flex flex-wrap items-center gap-6 max-[480px]:flex-col max-[480px]:items-start min-[701px]:mt-10.5 min-[701px]:gap-7.5">
            <a
              className="inline-flex min-h-13.5 items-center justify-center gap-6 border border-transparent bg-[#f5f3eb] px-5.25 text-[13px] font-bold text-[#173b2f] transition-transform hover:-translate-y-0.5 max-[480px]:w-full motion-reduce:transition-none"
              href="#contato"
              onPointerMove={({
                pointerType,
                currentTarget,
                clientX,
                clientY,
              }) => {
                if (reducedMotion || pointerType !== "mouse") return;
                const bounds = currentTarget.getBoundingClientRect();
                currentTarget.style.setProperty(
                  "--arrow-x",
                  `${(clientX - bounds.x - bounds.width / 2) * 0.04}px`,
                );
                currentTarget.style.setProperty(
                  "--arrow-y",
                  `${(clientY - bounds.y - bounds.height / 2) * 0.15}px`,
                );
              }}
            >
              Conte sobre seu evento{" "}
              <ArrowUpRight className="hero-arrow" size={18} />
            </a>
            <a className={`${textLinkClass} text-[#e4eadf]`} href="#trio">
              Conheça o trio <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>
        <div className="mt-13.75 flex justify-between gap-3.75 text-[11px] text-[#a4bbac] min-[701px]:mt-20 [&_span:last-child]:hidden min-[901px]:[&_span:last-child]:block">
          <span>Rio de Janeiro, Brasil</span>
          <span>Música para celebrar a vida</span>
        </div>
      </div>
      <div className="relative aspect-[1339/1174] overflow-hidden bg-[#0c2d24] after:pointer-events-none after:absolute after:inset-x-0 after:top-1/2 after:bottom-0 after:bg-linear-to-t after:from-[#071d1599] after:to-transparent after:content-[''] min-[701px]:self-center">
        <img
          src={photo("trio-atual")}
          alt="Lucas, Nycole e Lethicia com seus instrumentos"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute bottom-5.5 left-6 z-1 font-display text-xl text-white min-[701px]:bottom-8 min-[701px]:left-8.75 [&_span]:mt-1.5 [&_span]:block [&_span]:font-sans [&_span]:text-[11px] [&_span]:text-[#e3e7dc]">
          Lucas, Nycole & Lethicia <span>Trio Intermezzo</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
