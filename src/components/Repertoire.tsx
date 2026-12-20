import { headingClass } from "../lib/styles";
import { ArrowUpRight, MusicNotes } from "@phosphor-icons/react";

const Repertoire = () => {
  return (
    <section
      id="repertorio"
      className="relative scroll-mt-21.25 overflow-hidden bg-[#dce6d9] px-[6%] py-21.25 text-[#163d30] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)]"
    >
      <div className="flex items-center justify-between text-[#799686] [&_p]:text-[#59766a]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#c0cdbb]">
          A SUA HISTÓRIA, A SUA MÚSICA
        </p>
        <MusicNotes size={40} weight="thin" />
      </div>
      <div className="mt-12.5 grid gap-7.5 min-[701px]:mt-21.25 min-[701px]:grid-cols-[1.3fr_1fr] min-[701px]:items-end min-[701px]:gap-[8%] [&_p]:mb-7.5 [&_p]:max-w-107.5 [&_p]:leading-[1.85] [&_p]:text-[#506a5c]">
        <h2 className={`${headingClass}`}>
          Cada momento tem
          <br />
          <em className="font-normal text-[#5b7765]">uma melodia.</em>
        </h2>
        <div>
          <p>
            A entrada, os encontros, os instantes que passam depressa.
            Escolhemos o repertório junto com você para que cada nota faça
            sentido na sua história.
          </p>
          <a
            href="#contato"
            className="inline-flex min-h-13.5 items-center justify-center gap-6 border border-[#345b4a] px-5.25 text-[13px] font-bold transition-all hover:-translate-y-0.5 hover:bg-[#173f30] hover:text-white motion-reduce:transition-none"
          >
            Conversar sobre o repertório <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div
        className="mt-17.5 flex justify-around border-t border-[#a7bdae] font-serif text-[34px] italic text-[#809b89] min-[701px]:mt-27.5 [&_span]:-translate-y-1/2 [&_span]:bg-[#dce6d9] [&_span]:px-5"
        aria-hidden="true"
      >
        <span>♪</span>
        <span>♫</span>
        <span>♪</span>
      </div>
    </section>
  );
};

export default Repertoire;
