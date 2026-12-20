import { textLinkClass } from "../lib/styles";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { photo } from "../lib/site";

const Hero = () => {
  const reducedMotion = useReducedMotion();
  return (
    <section className="flex flex-col bg-forest text-[#f7f5eb] min-[701px]:grid min-[701px]:min-h-[calc(100svh-88px)] min-[701px]:grid-cols-[1fr_45%] min-[901px]:grid-cols-[1fr_48%]">
      <div className="flex flex-col justify-between px-[6%] pt-[70px] pb-[25px] min-[701px]:pt-[clamp(70px,8vw,130px)] min-[701px]:pr-[8%] min-[701px]:pb-8 min-[701px]:pl-[9%] min-[901px]:pl-[12%]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[10px] font-bold tracking-[.2em] text-[#c0cdbb]">
            DOIS VIOLINOS, UM TECLADO
          </p>
          <h1 className="mt-7 mb-[22px] max-w-[700px] font-display text-[clamp(51px,12vw,74px)] leading-[1.02] tracking-[-.035em] min-[701px]:mt-[37px] min-[701px]:mb-[27px] min-[701px]:text-[clamp(48px,6vw,70px)] min-[901px]:text-[clamp(54px,5.5vw,92px)] [&_em]:font-normal [&_em]:text-[#c7d3bc]">
            Há momentos
            <br />
            que merecem <em>música.</em>
          </h1>
          <p className="max-w-[430px] text-[15px] leading-[1.8] text-[#d4dfd1] min-[701px]:text-base">
            Música instrumental ao vivo para acompanhar histórias, encontros e
            celebrações inesquecíveis.
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-6 max-[390px]:flex-col max-[390px]:items-start min-[701px]:mt-[42px] min-[701px]:gap-[30px]">
            <a
              className="inline-flex min-h-[54px] items-center justify-center gap-6 border border-transparent bg-[#f5f3eb] px-[21px] text-[13px] font-bold text-[#173b2f] transition-transform hover:-translate-y-0.5 max-[390px]:w-full motion-reduce:transition-none"
              href="#contato"
            >
              Conte sobre seu evento <ArrowUpRight size={18} />
            </a>
            <a className={`${textLinkClass} text-[#e4eadf]`} href="#trio">
              Conheça o trio <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>
        <div className="mt-[55px] flex justify-between gap-[15px] text-[11px] text-[#a4bbac] min-[701px]:mt-20 [&_span:last-child]:hidden min-[901px]:[&_span:last-child]:block">
          <span>Rio de Janeiro, Brasil</span>
          <span>Música para celebrar a vida</span>
        </div>
      </div>
      <div className="relative h-[90vw] max-h-[580px] overflow-hidden after:absolute after:inset-x-0 after:top-1/2 after:bottom-0 after:bg-gradient-to-t after:from-[#071d1599] after:to-transparent after:content-[''] min-[701px]:h-auto min-[701px]:min-h-[600px] min-[701px]:max-h-none [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-[51%_center]">
        <img
          src={photo("trio")}
          alt="Lucas, Nycole e Lethicia com seus instrumentos"
        />
        <div className="absolute bottom-[22px] left-6 z-1 font-display text-xl text-white min-[701px]:bottom-8 min-[701px]:left-[35px] [&_span]:mt-1.5 [&_span]:block [&_span]:font-sans [&_span]:text-[11px] [&_span]:text-[#e3e7dc]">
          Lucas, Nycole & Lethicia <span>Trio Intermezzo</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
