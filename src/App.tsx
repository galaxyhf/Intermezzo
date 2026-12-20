import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  List,
  MusicNotes,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";

type Quote = {
  name: string;
  event: string;
  date: string;
  location: string;
  details: string;
};
const events = [
  "Casamento",
  "Renovação de votos",
  "Festa de 15 anos",
  "Recepção",
  "Inauguração",
  "Outro evento",
];
const base = import.meta.env.BASE_URL;
const photo = (name: string) => `${base}images/${name}.webp`;
const pdf = `${base}portfolio-trio-intermezzo.pdf`;
const whatsapp = "https://wa.me/5521974503249";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });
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
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: reducedMotion ? 0 : progress }}
      />
      <a className="skip-link" href="#inicio">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <a
          href="#inicio"
          className="wordmark"
          aria-label="Trio Intermezzo, início"
        >
          <span>Trio</span>
          <strong>INTERMEZZO</strong>
        </a>
        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label="Navegação principal"
        >
          <a href="#trio" onClick={() => setMenuOpen(false)}>
            O trio
          </a>
          <a href="#eventos" onClick={() => setMenuOpen(false)}>
            Ocasiões
          </a>
          <a href="#repertorio" onClick={() => setMenuOpen(false)}>
            Repertório
          </a>
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="nav-cta"
          >
            Vamos conversar <ArrowUpRight size={16} />
          </a>
        </nav>
        <button
          className="menu-button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <List size={25} />}
        </button>
      </header>
      <main id="inicio">
        <section className="hero">
          <div className="hero-copy">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="eyebrow light">DOIS VIOLINOS, UM TECLADO</p>
              <h1>
                Há momentos
                <br />
                que merecem <em>música.</em>
              </h1>
              <p className="hero-description">
                Música instrumental ao vivo para acompanhar histórias, encontros
                e celebrações inesquecíveis.
              </p>
              <div className="hero-actions">
                <a className="button button-light" href="#contato">
                  Conte sobre seu evento <ArrowUpRight size={18} />
                </a>
                <a className="text-link light-link" href="#trio">
                  Conheça o trio <ArrowDown size={16} />
                </a>
              </div>
            </motion.div>
            <div className="hero-bottom">
              <span>Rio de Janeiro, Brasil</span>
              <span>Música para celebrar a vida</span>
            </div>
          </div>
          <div className="hero-image">
            <img
              src={photo("trio")}
              alt="Lucas, Nycole e Lethicia com seus instrumentos"
            />
            <div className="photo-note">
              Lucas, Nycole & Lethicia <span>Trio Intermezzo</span>
            </div>
          </div>
        </section>
        <section id="trio" className="intro section-pad">
          <div className="intro-label">
            <p className="eyebrow">O ENCONTRO</p>
            <MusicNotes size={32} weight="thin" />
          </div>
          <div className="intro-content">
            <h2>
              Entre cordas e teclas,
              <br />
              <em>nasce o Intermezzo.</em>
            </h2>
            <div className="intro-details">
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
              className="text-link dark-link"
              href={pdf}
              target="_blank"
              rel="noreferrer"
            >
              Conheça nosso portfólio <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section className="members" aria-label="Integrantes do trio">
          <div>
            <span>AS VOZES DO TRIO</span>
          </div>
          <div>
            <strong>Lucas</strong>
            <span>Teclado</span>
          </div>
          <div>
            <strong>Nycole</strong>
            <span>Violino</span>
          </div>
          <div>
            <strong>Lethicia</strong>
            <span>Violino</span>
          </div>
        </section>
        <section id="eventos" className="occasions section-pad">
          <div className="occasions-image">
            <img
              src={photo("cerimonia")}
              alt="Cerimônia de casamento vista do espaço dos músicos"
              loading="lazy"
            />
            <span>Uma trilha para cada história.</span>
          </div>
          <div className="occasions-copy">
            <p className="eyebrow">PARA CELEBRAR</p>
            <h2>
              Uma ocasião especial
              <br />
              <em>merece ser sentida.</em>
            </h2>
            <p>
              Da chegada dos convidados ao último abraço, a música acompanha
              cada detalhe da sua celebração.
            </p>
            <div className="event-list">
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
            <a href="#contato" className="text-link dark-link">
              Vamos planejar juntos <ArrowRight size={18} />
            </a>
          </div>
        </section>
        <section id="repertorio" className="repertoire section-pad">
          <div className="repertoire-top">
            <p className="eyebrow light">A SUA HISTÓRIA, A SUA MÚSICA</p>
            <MusicNotes size={40} weight="thin" />
          </div>
          <div className="repertoire-body">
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
              <a href="#contato" className="button button-outline">
                Conversar sobre o repertório <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="music-line" aria-hidden="true">
            <span>♪</span>
            <span>♫</span>
            <span>♪</span>
          </div>
        </section>
        <section id="contato" className="contact section-pad">
          <div className="contact-copy">
            <p className="eyebrow">VAMOS CONVERSAR</p>
            <h2>
              Seu momento
              <br />
              <em>começa aqui.</em>
            </h2>
            <p>
              Conte um pouco sobre o que você está planejando. Vamos adorar
              fazer parte da sua história.
            </p>
            <a
              className="contact-phone"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsappLogo size={23} /> (21) 97450-3249{" "}
              <ArrowUpRight size={17} />
            </a>
            <a
              className="text-link dark-link instagram"
              href="https://www.instagram.com/p/DhEF9UkSYyQ/"
              target="_blank"
              rel="noreferrer"
            >
              Conheça nossa apresentação no Instagram <ArrowUpRight size={17} />
            </a>
          </div>
          <form className="quote-form" onSubmit={handleSubmit(submitQuote)}>
            <h3>Conte sobre seu evento</h3>
            <p>
              Preencha os detalhes para conversar com a gente pelo WhatsApp.
            </p>
            <div className="form-grid">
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
                <input
                  placeholder="Cidade ou espaço"
                  {...register("location")}
                />
              </label>
              <label className="full">
                Conte um pouco mais <span>(opcional)</span>
                <textarea
                  rows={3}
                  placeholder="O que você imaginou para esse dia?"
                  {...register("details")}
                />
              </label>
            </div>
            <button className="button button-green" type="submit">
              Enviar pelo WhatsApp <ArrowUpRight size={18} />
            </button>
            <p className="form-note">
              A mensagem será preparada para você confirmar no WhatsApp.
            </p>
          </form>
        </section>
      </main>
      <footer>
        <a href="#inicio" className="wordmark footer-mark">
          <span>Trio</span>
          <strong>INTERMEZZO</strong>
        </a>
        <p>Música para os momentos que ficam.</p>
        <span>Rio de Janeiro, Brasil</span>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </>
  );
};
export default App;
