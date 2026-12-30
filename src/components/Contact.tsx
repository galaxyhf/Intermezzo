import { headingClass, textLinkClass } from "../lib/styles";
import { useForm } from "react-hook-form";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { events, phoneDisplay, whatsappContact } from "../lib/site";
import { buildQuoteUrl, type Quote } from "../lib/quote";

const labelClass = "flex flex-col gap-2 text-xs font-bold";
const fieldClass =
  "w-full rounded-none border-0 border-b border-[#cbd5ce] bg-transparent py-3 text-[13px] font-normal";
const optionalClass = "font-normal text-[#5b6d61]";
const requiredMark = (
  <span aria-hidden="true" className="text-[#a33535]">
    {" "}
    *
  </span>
);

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
      className="grid scroll-mt-21.25 gap-12.5 bg-[#f8f7f0] px-[6%] py-21.25 min-[701px]:grid-cols-2 min-[701px]:gap-[5%] min-[701px]:px-[7%] min-[701px]:py-[clamp(80px,10vw,150px)] min-[901px]:gap-[10%]"
    >
      <div className="[&>p:not(:first-child)]:max-w-92.5 [&>p:not(:first-child)]:leading-[1.8] [&>p:not(:first-child)]:text-[#627268]">
        <p className="text-[10px] font-bold tracking-[.2em] text-[#586f60]">
          VAMOS CONVERSAR
        </p>
        <h2 className={`${headingClass} my-5.5 min-[701px]:my-7`}>
          Seu momento
          <br />
          <em className="font-normal text-[#697e6b]">começa aqui.</em>
        </h2>
        <p>
          Conte um pouco sobre o que você está planejando. Vamos adorar fazer
          parte da sua história.
        </p>
        <a
          className="mt-7.5 flex items-center gap-3 text-base font-bold min-[701px]:mt-10.5"
          href={whatsappContact}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsappLogo size={23} /> {phoneDisplay} <ArrowUpRight size={17} />
        </a>
        <a
          className={`${textLinkClass} mt-7.5 text-[#21483a]`}
          href="https://www.instagram.com/p/DhEF9UkSYyQ/"
          target="_blank"
          rel="noreferrer"
        >
          Conheça nossa apresentação no Instagram <ArrowUpRight size={17} />
        </a>
      </div>
      <form
        className="bg-white p-7 shadow-[0_20px_65px_rgba(23,59,47,.06)] max-[480px]:px-5 max-[480px]:py-6 min-[701px]:p-[clamp(28px,4vw,55px)] [&_h3]:font-display [&_h3]:text-[30px] [&_h3]:tracking-[-.035em] [&>p]:mt-2.25 [&>p]:text-[13px] [&>p]:leading-[1.6] [&>p]:text-[#586c5f]"
        noValidate
        onSubmit={handleSubmit(submitQuote)}
      >
        <h3>Conte sobre seu evento</h3>
        <p>Preencha os detalhes para conversar com a gente pelo WhatsApp.</p>
        <div className="my-7.5 grid grid-cols-2 gap-x-3.5 gap-y-5 max-[480px]:grid-cols-1 min-[701px]:gap-x-4.5 min-[701px]:gap-y-5.75">
          <label className={labelClass}>
            <span>Seu nome{requiredMark}</span>
            <input
              className={fieldClass}
              placeholder="Como podemos chamar você?"
              {...register("name", {
                validate: (value) => value.trim().length > 0,
              })}
              required
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <small className="text-[#a33535]" id="name-error">
                Informe seu nome.
              </small>
            )}
          </label>
          <label className={labelClass}>
            <span>Tipo de evento{requiredMark}</span>
            <select
              className={fieldClass}
              defaultValue=""
              {...register("event", { required: true })}
              required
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
            {errors.event && (
              <small className="text-[#a33535]" id="event-error">
                Selecione uma ocasião.
              </small>
            )}
          </label>
          <label className={labelClass}>
            <span>Data{requiredMark}</span>
            <input
              className={fieldClass}
              type="date"
              {...register("date", { required: true })}
              required
              aria-describedby={errors.date ? "date-error" : undefined}
              aria-invalid={!!errors.date}
            />
            {errors.date && (
              <small className="text-[#a33535]" id="date-error">
                Informe a data do evento.
              </small>
            )}
          </label>
          <label className={labelClass}>
            <span>Local{requiredMark}</span>
            <input
              className={fieldClass}
              placeholder="Cidade ou espaço"
              {...register("location", {
                validate: (value) => value.trim().length > 0,
              })}
              required
              aria-describedby={errors.location ? "location-error" : undefined}
              aria-invalid={!!errors.location}
            />
            {errors.location && (
              <small className="text-[#a33535]" id="location-error">
                Informe o local do evento.
              </small>
            )}
          </label>
          <label className={`${labelClass} col-span-full`}>
            Conte um pouco mais{" "}
            <span className={optionalClass}>(opcional)</span>
            <textarea
              className={`${fieldClass} resize-y`}
              rows={3}
              placeholder="O que você imaginou para esse dia?"
              {...register("details")}
            />
          </label>
        </div>
        <button
          className="inline-flex min-h-13.5 w-full items-center justify-center gap-6 border-0 bg-[#153e30] px-5.25 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
          type="submit"
        >
          Enviar pelo WhatsApp <ArrowUpRight size={18} />
        </button>
        <p className="mt-3.5! text-center text-[11px]!">
          A mensagem será preparada para você confirmar no WhatsApp.
        </p>
      </form>
    </section>
  );
};

export default Contact;
