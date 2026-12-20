import { headingClass, textLinkClass } from "../lib/styles";
import { useForm } from "react-hook-form";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { events, phoneDisplay, whatsapp } from "../lib/site";
import { buildQuoteUrl, type Quote } from "../lib/quote";

const labelClass = "flex flex-col gap-2 text-xs font-bold";
const fieldClass = "w-full rounded-none border-0 border-b border-[#cbd5ce] bg-transparent py-3 text-[13px] font-normal";
const optionalClass = "font-normal text-[#5b6d61]";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Quote>();
  const submitQuote = (values: Quote) => {
    window.open(buildQuoteUrl(values), "_blank", "noopener,noreferrer");
  };
  return (
    <section
      id="contato"
      className="grid scroll-mt-[85px] gap-[50px] bg-[#f8f7f0] px-[6%] py-[85px] min-[701px]:grid-cols-2 min-[701px]:gap-[5%] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:gap-[10%]"
    >
      <div className="[&>p:not(:first-child)]:max-w-[370px] [&>p:not(:first-child)]:leading-[1.8] [&>p:not(:first-child)]:text-[#627268]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#586f60]">
          VAMOS CONVERSAR
        </p>
        <h2 className={`${headingClass} my-[22px] min-[701px]:my-7`}>
          Seu momento
          <br />
          <em className="font-normal text-[#697e6b]">começa aqui.</em>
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
          <WhatsappLogo size={23} /> {phoneDisplay} <ArrowUpRight size={17} />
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
        className="bg-white p-7 shadow-[0_20px_65px_rgba(23,59,47,.06)] max-[480px]:px-5 max-[480px]:py-6 min-[701px]:p-[clamp(28px,4vw,55px)] [&_h3]:font-display [&_h3]:text-[30px] [&_h3]:tracking-[-.035em] [&>p]:mt-[9px] [&>p]:text-[13px] [&>p]:leading-[1.6] [&>p]:text-[#586c5f]"
        noValidate
        onSubmit={handleSubmit(submitQuote)}
      >
        <h3>Conte sobre seu evento</h3>
        <p>Preencha os detalhes para conversar com a gente pelo WhatsApp.</p>
        <div className="my-[30px] grid grid-cols-2 gap-x-[14px] gap-y-5 max-[480px]:grid-cols-1 min-[701px]:gap-x-[18px] min-[701px]:gap-y-[23px]">
          <label className={labelClass}>
            Seu nome <span className={optionalClass}>(obrigatório)</span>
            <input
              className={fieldClass}
              placeholder="Como podemos chamar você?"
              {...register("name", { validate: (value) => value.trim().length > 0 })}
              aria-required="true"
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={!!errors.name}
            />
            {errors.name && <small className="text-[#a33535]" id="name-error">Informe seu nome.</small>}
          </label>
          <label className={labelClass}>
            Tipo de evento <span className={optionalClass}>(obrigatório)</span>
            <select
              className={fieldClass}
              defaultValue=""
              {...register("event", { required: true })}
              aria-required="true"
              aria-describedby={errors.event ? "event-error" : undefined}
              aria-invalid={!!errors.event}
            >
              <option value="" disabled>
                Selecione uma ocasião
              </option>
              {events.map((event) => (
                <option key={event}>{event}</option>
              ))}
            </select>
            {errors.event && <small className="text-[#a33535]" id="event-error">Selecione uma ocasião.</small>}
          </label>
          <label className={labelClass}>
            Data <span className={optionalClass}>(opcional)</span>
            <input className={fieldClass} type="date" {...register("date")} />
          </label>
          <label className={labelClass}>
            Local <span className={optionalClass}>(opcional)</span>
            <input className={fieldClass} placeholder="Cidade ou espaço" {...register("location")} />
          </label>
          <label className={`${labelClass} col-span-full`}>
            Conte um pouco mais <span className={optionalClass}>(opcional)</span>
            <textarea
              className={`${fieldClass} resize-y`}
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
