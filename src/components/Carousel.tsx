import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { photo } from "../lib/site";
import { photoCaptionClass } from "../lib/styles";

type Photo = { name: string; alt: string; caption: string };

type CarouselProps = { items: Photo[] };

const Carousel = ({ items }: CarouselProps) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const touchStart = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const automatic = !paused && !interacting && !reducedMotion;

  useEffect(() => {
    if (!automatic || items.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden)
        setActive((current) => (current + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [automatic, items.length]);

  const move = (direction: number) => {
    setActive((current) => (current + direction + items.length) % items.length);
  };

  if (items.length === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos de eventos"
      className="mx-auto w-full max-w-155"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div
        className="overflow-hidden rounded-xl"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div
          className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
          aria-live={automatic ? "off" : "polite"}
        >
          {items.map(({ name, alt, caption }, index) => (
            <figure
              key={name}
              role="group"
              aria-roledescription="foto"
              aria-label={`${index + 1} de ${items.length}`}
              aria-hidden={index !== active}
              className="relative aspect-4/3 w-full shrink-0 min-[701px]:aspect-3/2"
            >
              <img
                src={photo(name)}
                alt={alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover"
              />
              <figcaption className={photoCaptionClass}>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1 text-[#21483a]">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Foto anterior"
            className="group grid size-11 place-items-center rounded-full"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#f9faf6] shadow-[inset_0_0_0_1px_#193a3014,0_4px_10px_-5px_#193a3040] transition-[filter,transform] group-hover:brightness-95 group-active:scale-90 motion-reduce:transition-none">
              <CaretLeft size={16} weight="bold" />
            </span>
          </button>
          <div className="flex items-center" aria-label="Escolher foto">
            {items.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Ir para foto ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                className="group grid size-7 place-items-center"
              >
                <span
                  className={`size-2 rounded-full transition-[background-color,transform] motion-reduce:transition-none ${index === active ? "scale-120 bg-[#21483a]" : "bg-[#21483a]/20 group-hover:bg-[#21483a]/40"}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Próxima foto"
            className="group grid size-11 place-items-center rounded-full"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#f9faf6] shadow-[inset_0_0_0_1px_#193a3014,0_4px_10px_-5px_#193a3040] transition-[filter,transform] group-hover:brightness-95 group-active:scale-90 motion-reduce:transition-none">
              <CaretRight size={16} weight="bold" />
            </span>
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={
                paused
                  ? "Reproduzir fotos automaticamente"
                  : "Pausar reprodução automática"
              }
              className="ml-1 grid size-11 place-items-center rounded-full text-[#697e6b] transition-colors hover:bg-[#e5eae1] motion-reduce:transition-none"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Carousel;
