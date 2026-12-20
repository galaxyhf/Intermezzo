import { headingClass, textLinkClass } from "../lib/styles";
import { ArrowUpRight, MusicNotes } from "@phosphor-icons/react";
import { portfolioUrl } from "../lib/site";

const About = () => {
  return (
    <section
      id="trio"
      className="scroll-mt-21.25 px-[6%] py-21.25 min-[701px]:grid min-[701px]:grid-cols-[20%_1fr] min-[701px]:gap-7.5 min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:grid-cols-[25%_1fr]"
    >
      <div className="mb-8.75 flex items-center justify-between text-[#91a99b] min-[701px]:mb-0 min-[701px]:flex-col min-[701px]:items-start min-[701px]:justify-start min-[701px]:gap-11.25">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#586f60]">
          O ENCONTRO
        </p>
        <MusicNotes size={32} weight="thin" />
      </div>
      <div className="">
        <h2 className={`${headingClass}`}>
          Entre cordas e teclas,
          <br />
          <em className="font-normal text-[#697e6b]">nasce o Intermezzo.</em>
        </h2>
        <div className="my-7 grid max-w-187.5 grid-cols-1 gap-3.5 text-[15px] leading-[1.8] text-[#627268] min-[701px]:my-9 min-[701px]:grid-cols-2 min-[701px]:gap-10">
          <p>
            Somos um trio unido pela música e pelo desejo de tornar cada
            celebração ainda mais especial.
          </p>
          <p>
            Com dois violinos e um teclado, criamos a trilha sonora para os
            momentos que você vai querer guardar para sempre.
          </p>
        </div>
        <a
          className={`${textLinkClass} text-[#21483a]`}
          href={portfolioUrl}
          target="_blank"
          rel="noreferrer"
        >
          Conheça nosso portfólio <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default About;
