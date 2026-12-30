import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import LiquidDrag, { type Photo } from "./LiquidDrag";

type CarouselProps = { items: Photo[] };

const Carousel = ({ items }: CarouselProps) => {
  const [{ active, direction }, setSlide] = useState({
    active: 0,
    direction: 1,
  });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reducedMotion = useReducedMotion();
  const automatic =
    !dragging && !paused && !hovered && !focused && !reducedMotion;

  const move = useCallback(
    (step: number) => {
      setSlide(({ active }) => ({
        active: (active + step + items.length) % items.length,
        direction: Math.sign(step),
      }));
    },
    [items.length],
  );

  useEffect(() => {
    if (!automatic || items.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [automatic, items.length, move, active]);

  if (items.length === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos de eventos"
      className="mx-auto w-full max-w-[640px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <LiquidDrag
        items={items}
        active={active}
        direction={direction}
        automatic={automatic}
        reducedMotion={Boolean(reducedMotion)}
        onMove={move}
        onDragging={setDragging}
      />
      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-1 text-[#21483a]">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Foto anterior"
            className="group grid size-11 place-items-center rounded-full"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#21483a] text-white transition-[filter,transform] group-hover:brightness-125 group-active:scale-90 motion-reduce:transition-none">
              <CaretLeft size={16} weight="bold" />
            </span>
          </button>
          <div className="flex items-center" aria-label="Escolher foto">
            {items.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => move(index - active)}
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
            <span className="grid size-8 place-items-center rounded-full bg-[#21483a] text-white transition-[filter,transform] group-hover:brightness-125 group-active:scale-90 motion-reduce:transition-none">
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
