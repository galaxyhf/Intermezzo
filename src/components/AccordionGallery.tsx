import { useRef, type KeyboardEvent, type ReactNode, type Ref } from "react";

// Adaptado do AccordionGallery-TS-TW do React Bits para a sequência de vídeos.
type AccordionGalleryProps = {
  items: { name: string; image: string; alt: string }[];
  active: number;
  onSelect: (index: number) => void;
  paused: boolean;
  progress: number;
  frames: Ref<HTMLDivElement>;
  children: ReactNode;
};

const AccordionGallery = ({
  items,
  active,
  onSelect,
  paused,
  progress,
  frames,
  children,
}: AccordionGalleryProps) => {
  const panels = useRef<(HTMLButtonElement | null)[]>([]);

  const navigate = (event: KeyboardEvent, index: number) => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + items.length) % items.length;
    panels.current[next]?.focus({ preventScroll: true });
    onSelect(next);
  };

  return (
    <div
      ref={frames}
      role="group"
      aria-label="Vídeos dos bastidores"
      className="mx-auto mt-8 flex h-[min(590px,78dvh)] max-w-[min(310px,40dvh)] flex-col gap-2 min-[701px]:mt-12 min-[701px]:h-[clamp(390px,49vw,540px)] min-[701px]:max-w-none min-[701px]:flex-row min-[701px]:gap-3 min-[701px]:[perspective:1400px]"
    >
      {items.map((item, index) => {
        const selected = index === active;
        const position = selected
          ? "active"
          : index < active
            ? "before"
            : "after";
        return (
          <button
            key={item.name}
            ref={(element) => {
              panels.current[index] = element;
            }}
            type="button"
            aria-label={item.alt}
            aria-current={selected ? "true" : undefined}
            data-position={position}
            onPointerMove={(event) => {
              if (!paused && !selected && event.pointerType === "mouse")
                onSelect(index);
            }}
            onClick={() => {
              if (!selected || paused) onSelect(index);
            }}
            onKeyDown={(event) => navigate(event, index)}
            className="group relative min-h-11 min-w-0 flex-[1_1_0] overflow-hidden rounded-[20px] bg-[#163d30] aria-[current=true]:grow-[8.5] min-[701px]:aria-[current=true]:grow-[2.65] motion-safe:transition-[flex-grow,transform] motion-safe:duration-500 motion-safe:ease-out min-[701px]:motion-safe:data-[position=before]:[transform:rotateY(3deg)] min-[701px]:motion-safe:data-[position=after]:[transform:rotateY(-3deg)]"
          >
            <img
              src={item.image}
              alt=""
              draggable={false}
              className="absolute inset-0 size-full object-cover opacity-80 group-aria-[current=true]:opacity-100 motion-safe:scale-105 motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:group-data-[position=before]:translate-x-[2%] motion-safe:group-data-[position=after]:-translate-x-[2%]"
            />
            {selected && (
              <>
                {children}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-3 h-1 overflow-hidden rounded-full bg-black/30"
                >
                  <span
                    className="block h-full origin-left bg-white"
                    style={{ transform: `scaleX(${progress})` }}
                  />
                </span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
