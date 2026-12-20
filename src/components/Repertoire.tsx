import { ArrowUpRight, MusicNotes } from "@phosphor-icons/react";

const Repertoire = () => {
  return (
    <section
      id="repertorio"
      className="relative scroll-mt-[85px] overflow-hidden bg-[#dce6d9] px-[6%] py-[85px] text-[#163d30] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)]"
    >
      <div className="flex items-center justify-between text-[#799686] [&_p]:text-[#59766a]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#c0cdbb]">
          A SUA HISTÓRIA, A SUA MÚSICA
        </p>
        <MusicNotes size={40} weight="thin" />
      </div>
      <div className="mt-[50px] grid gap-[30px] min-[701px]:mt-[85px] min-[701px]:grid-cols-[1.3fr_1fr] min-[701px]:items-end min-[701px]:gap-[8%] [&_h2]:font-display [&_h2]:text-[clamp(42px,10vw,64px)] [&_h2]:leading-[1.08] [&_h2]:tracking-[-.035em] [&_h2_em]:font-normal [&_h2_em]:text-[#6e8c7a] [&_p]:mb-[30px] [&_p]:max-w-[430px] [&_p]:leading-[1.85] [&_p]:text-[#506a5c] min-[701px]:[&_h2]:text-[clamp(43px,5.4vw,78px)]">
        <h2>
          Cada momento tem
          <br />
          <em>uma melodia.</em>
        </h2>
        <div>
          <p>
            A entrada, os encontros, os instantes que passam depressa.
            Escolhemos o repertório junto com você para que cada nota faça
            sentido na sua história.
          </p>
          <a
            href="#contato"
            className="inline-flex min-h-[54px] items-center justify-center gap-6 border border-[#345b4a] px-[21px] text-[13px] font-bold transition-all hover:-translate-y-0.5 hover:bg-[#173f30] hover:text-white motion-reduce:transition-none"
          >
            Conversar sobre o repertório <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div
        className="mt-[70px] flex justify-around border-t border-[#a7bdae] font-serif text-[34px] italic text-[#809b89] min-[701px]:mt-[110px] [&_span]:-translate-y-1/2 [&_span]:bg-[#dce6d9] [&_span]:px-5"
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
