import { photo } from "../lib/site";
import { photoCaptionClass } from "../lib/styles";

const Gallery = () => (
  <section aria-label="Momentos do Trio Intermezzo" className="grid grid-cols-2 gap-3 px-[6%] pb-21.25 min-[701px]:grid-cols-3 min-[701px]:gap-6 min-[701px]:px-[7%] min-[701px]:pb-[clamp(80px,10vw,150px)]">
    <figure className="relative">
      <img
        src={photo("apresentacao")}
        alt="Partitura diante dos músicos durante uma apresentação"
        loading="lazy"
        className="aspect-4/5 w-full object-cover min-[701px]:aspect-4/3"
      />
      <figcaption className={photoCaptionClass}>Dia das Mães</figcaption>
    </figure>
    <figure className="relative">
      <img
        src={photo("instrumentos")}
        alt="Violinos e programa musical durante uma cerimônia"
        loading="lazy"
        className="aspect-4/5 w-full object-cover min-[701px]:aspect-4/3"
      />
      <figcaption className={photoCaptionClass}>
        Bodas de Esmeralda da Rejane e do Israel
      </figcaption>
    </figure>
    <figure className="relative col-span-2 min-[701px]:col-span-1">
      <img
        src={photo("aniversario-15-anos")}
        alt="Instrumento e partituras durante uma festa de 15 anos"
        loading="lazy"
        className="aspect-4/5 w-full object-cover min-[701px]:aspect-4/3"
      />
      <figcaption className={photoCaptionClass}>Aniversário de 15 anos</figcaption>
    </figure>
  </section>
);

export default Gallery;
