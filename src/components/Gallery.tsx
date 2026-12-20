import { photo } from "../lib/site";

const Gallery = () => (
  <section aria-label="Momentos do Trio Intermezzo" className="grid grid-cols-2 gap-3 px-[6%] pb-21.25 min-[701px]:gap-6 min-[701px]:px-[7%] min-[701px]:pb-[clamp(80px,10vw,150px)]">
    <img
      src={photo("apresentacao")}
      alt="Partitura diante dos músicos durante uma apresentação de Dia das Mães"
      loading="lazy"
      className="aspect-4/5 h-full w-full object-cover min-[701px]:aspect-4/3"
    />
    <img
      src={photo("instrumentos")}
      alt="Violinos e programa musical nas Bodas de Esmeralda da Rejane e do Israel"
      loading="lazy"
      className="aspect-4/5 h-full w-full object-cover min-[701px]:aspect-4/3"
    />
  </section>
);

export default Gallery;
