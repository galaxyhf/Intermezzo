import { textLinkClass } from "../lib/styles";
import { ArrowUpRight, MusicNotes } from "@phosphor-icons/react";
import { portfolioUrl } from "../lib/site";

const About = () => {
  return (
    <section
      id="trio"
      className="scroll-mt-[85px] px-[6%] py-[85px] min-[701px]:grid min-[701px]:grid-cols-[20%_1fr] min-[701px]:gap-[30px] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:grid-cols-[25%_1fr]"
    >
      <div className="mb-[35px] flex items-center justify-between text-[#91a99b] min-[701px]:mb-0 min-[701px]:flex-col min-[701px]:items-start min-[701px]:justify-start min-[701px]:gap-[45px]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#72867a]">
          O ENCONTRO
        </p>
        <MusicNotes size={32} weight="thin" />
      </div>
      <div className="[&_h2]:font-display [&_h2]:text-[clamp(42px,10vw,64px)] [&_h2]:leading-[1.08] [&_h2]:tracking-[-.035em] [&_h2_em]:font-normal [&_h2_em]:text-[#8c9f89] min-[701px]:[&_h2]:text-[clamp(43px,5.4vw,78px)]">
        <h2>
          Entre cordas e teclas,
          <br />
          <em>nasce o Intermezzo.</em>
        </h2>
        <div className="my-7 grid max-w-[750px] grid-cols-1 gap-[14px] text-[15px] leading-[1.8] text-[#627268] min-[701px]:my-9 min-[701px]:grid-cols-2 min-[701px]:gap-10">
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
