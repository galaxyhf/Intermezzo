import { textLinkClass } from "../lib/styles";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { photo } from "../lib/site";

const Events = () => {
  return (
    <section
      id="eventos"
      className="scroll-mt-[85px] flex flex-col gap-[45px] px-[6%] py-[85px] min-[701px]:grid min-[701px]:grid-cols-2 min-[701px]:items-center min-[701px]:gap-[6%] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:gap-[10%]"
    >
      <div className="relative h-[110vw] max-h-[570px] min-[701px]:h-[550px] min-[701px]:max-h-[65vw] min-[901px]:h-[640px] [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_span]:absolute [&_span]:bottom-6 [&_span]:left-6 [&_span]:font-display [&_span]:text-xl [&_span]:italic [&_span]:text-white [&_span]:[text-shadow:0_1px_8px_#1d342b]">
        <img
          src={photo("cerimonia")}
          alt="Cerimônia de casamento vista do espaço dos músicos"
          loading="lazy"
        />
        <span>Uma trilha para cada história.</span>
      </div>
      <div className="[&_h2]:mt-[25px] [&_h2]:font-display [&_h2]:text-[clamp(42px,10vw,64px)] [&_h2]:leading-[1.08] [&_h2]:tracking-[-.035em] [&_h2_em]:font-normal [&_h2_em]:text-[#8c9f89] [&>p:not(:first-child)]:my-[22px] [&>p:not(:first-child)]:max-w-[430px] [&>p:not(:first-child)]:leading-[1.8] [&>p:not(:first-child)]:text-[#627268] min-[701px]:[&_h2]:text-[clamp(43px,5.4vw,78px)] min-[701px]:[&>p:not(:first-child)]:my-[30px]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#72867a]">
          PARA CELEBRAR
        </p>
        <h2>
          Uma ocasião especial
          <br />
          <em>merece ser sentida.</em>
        </h2>
        <p>
          Da chegada dos convidados ao último abraço, a música acompanha cada
          detalhe da sua celebração.
        </p>
        <div className="my-9 border-t border-[#ccd6cd] [&_div]:flex [&_div]:items-center [&_div]:justify-between [&_div]:gap-2.5 [&_div]:border-b [&_div]:border-[#ccd6cd] [&_div]:py-5 [&_div]:text-sm">
          <div>
            <span>Casamentos e renovações de votos</span>
            <ArrowUpRight size={18} />
          </div>
          <div>
            <span>Festas de 15 anos e recepções</span>
            <ArrowUpRight size={18} />
          </div>
          <div>
            <span>Inaugurações e outros eventos</span>
            <ArrowUpRight size={18} />
          </div>
        </div>
        <a href="#contato" className={`${textLinkClass} text-[#21483a]`}>
          Vamos planejar juntos <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default Events;
