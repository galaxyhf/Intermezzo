import Carousel from "./Carousel";

const photos = [
  {
    name: "apresentacao",
    alt: "Partitura diante dos músicos durante uma apresentação",
    caption: "Dia das Mães",
  },
  {
    name: "instrumentos",
    alt: "Violinos e programa musical durante uma cerimônia",
    caption: "Bodas de Esmeralda",
    positionY: 0,
  },
  {
    name: "aniversario-15-anos",
    alt: "Instrumento e partituras durante uma festa de 15 anos",
    caption: "Aniversário de 15 anos",
  },
  {
    name: "bastidores",
    alt: "Violino, partituras e teclado diante dos convidados",
    caption: "Do lugar dos músicos",
    positionY: 72,
  },
];

const Gallery = () => (
  <section
    aria-label="Momentos do Trio Intermezzo"
    className="px-[6%] pb-21.25 min-[701px]:px-[7%] min-[701px]:pb-[clamp(80px,10vw,150px)]"
  >
    <Carousel items={photos} />
  </section>
);

export default Gallery;
