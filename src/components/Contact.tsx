import { textLinkClass } from "../lib/styles";
import { useForm } from "react-hook-form";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { events, whatsapp } from "../lib/site";
import type { Quote } from "../lib/site";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Quote>();
  const submitQuote = (values: Quote) => {
    const lines = [
      `Olá, Trio Intermezzo! Meu nome é ${values.name} e gostaria de conversar sobre meu evento.`,
      `Evento: ${values.event}`,
      values.date && `Data: ${values.date.split("-").reverse().join("/")}`,
      values.location && `Local: ${values.location}`,
      values.details && `Detalhes: ${values.details}`,
    ].filter(Boolean);
    window.open(
      `${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <section
      id="contato"
      className="grid scroll-mt-[85px] gap-[50px] bg-[#f8f7f0] px-[6%] py-[85px] min-[701px]:grid-cols-2 min-[701px]:gap-[5%] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:gap-[10%]"
    >
      <div className="[&_h2]:my-[22px] [&_h2]:font-display [&_h2]:text-[clamp(42px,10vw,64px)] [&_h2]:leading-[1.08] [&_h2]:tracking-[-.035em] [&_h2_em]:font-normal [&_h2_em]:text-[#8c9f89] [&>p:not(:first-child)]:max-w-[370px] [&>p:not(:first-child)]:leading-[1.8] [&>p:not(:first-child)]:text-[#627268] min-[701px]:[&_h2]:my-7 min-[701px]:[&_h2]:text-[clamp(43px,5.4vw,78px)]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#72867a]">
          VAMOS CONVERSAR
        </p>
        <h2>
          Seu momento
          <br />
          <em>começa aqui.</em>
        </h2>
        <p>
          Conte um pouco sobre o que você está planejando. Vamos adorar fazer
          parte da sua história.
        </p>
        <a
          className="mt-[30px] flex items-center gap-3 text-base font-bold min-[701px]:mt-[42px]"
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsappLogo size={23} /> (21) 97450-3249 <ArrowUpRight size={17} />
        </a>
        <a
          className={`${textLinkClass} mt-[30px] text-[#21483a]`}
          href="https://www.instagram.com/p/DhEF9UkSYyQ/"
          target="_blank"
          rel="noreferrer"
        >
          Conheça nossa apresentação no Instagram <ArrowUpRight size={17} />
        </a>
      </div>
      <form
        className="bg-white p-7 shadow-[0_20px_65px_rgba(23,59,47,.06)] max-[390px]:px-5 max-[390px]:py-6 min-[701px]:p-[clamp(28px,4vw,55px)] [&_h3]:font-display [&_h3]:text-[30px] [&_h3]:tracking-[-.035em] [&>p]:mt-[9px] [&>p]:text-[13px] [&>p]:leading-[1.6] [&>p]:text-[#75857a]"
        onSubmit={handleSubmit(submitQuote)}
      >
        <h3>Conte sobre seu evento</h3>
        <p>Preencha os detalhes para conversar com a gente pelo WhatsApp.</p>
        <div className="my-[30px] grid grid-cols-2 gap-x-[14px] gap-y-5 max-[390px]:grid-cols-1 min-[701px]:gap-x-[18px] min-[701px]:gap-y-[23px] [&_label]:flex [&_label]:flex-col [&_label]:gap-2 [&_label]:text-xs [&_label]:font-bold [&_label_span]:font-normal [&_label_span]:text-[#8c9990] [&_input]:w-full [&_input]:rounded-none [&_input]:border-0 [&_input]:border-b [&_input]:border-[#cbd5ce] [&_input]:bg-transparent [&_input]:py-3 [&_input]:text-[13px] [&_input]:font-normal [&_select]:w-full [&_select]:rounded-none [&_select]:border-0 [&_select]:border-b [&_select]:border-[#cbd5ce] [&_select]:bg-transparent [&_select]:py-3 [&_select]:text-[13px] [&_select]:font-normal [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-none [&_textarea]:border-0 [&_textarea]:border-b [&_textarea]:border-[#cbd5ce] [&_textarea]:bg-transparent [&_textarea]:py-3 [&_textarea]:text-[13px] [&_textarea]:font-normal [&_small]:text-[#a33535]">
          <label>
            Seu nome{" "}
            <input
              placeholder="Como podemos chamar você?"
              {...register("name", { required: true })}
              aria-invalid={!!errors.name}
            />
            {errors.name && <small>Informe seu nome.</small>}
          </label>
          <label>
            Tipo de evento{" "}
            <select
              defaultValue=""
              {...register("event", { required: true })}
              aria-invalid={!!errors.event}
            >
              <option value="" disabled>
                Selecione uma ocasião
              </option>
              {events.map((event) => (
                <option key={event}>{event}</option>
              ))}
            </select>
            {errors.event && <small>Selecione uma ocasião.</small>}
          </label>
          <label>
            Data <span>(opcional)</span>
            <input type="date" {...register("date")} />
          </label>
          <label>
            Local <span>(opcional)</span>
            <input placeholder="Cidade ou espaço" {...register("location")} />
          </label>
          <label className="col-span-full">
            Conte um pouco mais <span>(opcional)</span>
            <textarea
              rows={3}
              placeholder="O que você imaginou para esse dia?"
              {...register("details")}
            />
          </label>
        </div>
        <button
          className="inline-flex min-h-[54px] w-full items-center justify-center gap-6 border-0 bg-[#153e30] px-[21px] text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
          type="submit"
        >
          Enviar pelo WhatsApp <ArrowUpRight size={18} />
        </button>
        <p className="!mt-[14px] text-center !text-[11px]">
          A mensagem será preparada para você confirmar no WhatsApp.
        </p>
      </form>
    </section>
  );
};

export default Contact;
