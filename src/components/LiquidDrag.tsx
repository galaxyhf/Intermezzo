import { animate } from "motion/react";
import { useCallback, useLayoutEffect, useRef, type PointerEvent } from "react";
import { createLiquidRenderer } from "../lib/liquid-renderer";
import { photo } from "../lib/site";
import { photoCaptionClass } from "../lib/styles";

export type Photo = {
  name: string;
  alt: string;
  caption: string;
  positionY?: number;
};

type LiquidDragProps = {
  items: Photo[];
  active: number;
  direction: number;
  automatic: boolean;
  reducedMotion: boolean;
  onMove: (direction: number) => void;
  onDragging: (dragging: boolean) => void;
};

const hideSurface = (canvas: HTMLCanvasElement) => {
  canvas.style.visibility = "hidden";
  canvas.parentElement?.style.removeProperty("scale");
};

const LiquidDrag = ({
  items,
  active,
  direction,
  automatic,
  reducedMotion,
  onMove,
  onDragging,
}: LiquidDragProps) => {
  const surface = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const renderer = useRef<ReturnType<typeof createLiquidRenderer>>(null);
  const animation = useRef<{ stop: () => void } | null>(null);
  const previous = useRef(active);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const preview = useRef({ distance: 0, y: 0.5 });

  useLayoutEffect(() => {
    const canvas = surface.current;
    if (!canvas || reducedMotion) return;
    const initialize = () => {
      renderer.current = createLiquidRenderer(canvas);
    };
    const lost = (event: Event) => {
      event.preventDefault();
      hideSurface(canvas);
      renderer.current = null;
    };
    initialize();
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", initialize);
    return () => {
      animation.current?.stop();
      hideSurface(canvas);
      renderer.current?.dispose();
      renderer.current = null;
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", initialize);
    };
  }, [reducedMotion]);

  const draw = useCallback(
    (
      from: number,
      to: number,
      step: number,
      amount: number,
      speed: number,
      y: number,
    ) => {
      const canvas = surface.current;
      if (!canvas || !renderer.current) return;
      const forward = step > 0;
      const drawn = renderer.current.draw(
        images.current[forward ? from : to],
        images.current[forward ? to : from],
        forward ? amount : 1 - amount,
        forward ? speed : -speed,
        y,
      );
      canvas.style.visibility = drawn ? "visible" : "hidden";
      if (canvas.parentElement) {
        canvas.parentElement.style.scale = String(
          1 - 0.04 * Math.sin(Math.PI * amount),
        );
      }
    },
    [],
  );

  const settle = useCallback(
    (from: number, to: number, step: number, complete: boolean) => {
      animation.current?.stop();
      const { distance, y } = preview.current;
      preview.current = { distance: 0, y: 0.5 };
      if (!renderer.current || !surface.current) return;
      const canvas = surface.current;
      const start = Math.sign(distance) === step ? Math.abs(distance) : 0;
      const end = complete ? 1 : 0;
      animation.current = animate(start, end, {
        duration: complete ? Math.max(0.22, 0.76 * (1 - start)) : 0.28,
        ease: [0.32, 0.08, 0.24, 1],
        onUpdate: (value) =>
          draw(from, to, step, value, (end - start) * 1.6, y),
        onComplete: () => hideSurface(canvas),
      });
    },
    [draw],
  );

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = active;
    if (from !== active) {
      if (drag.current) {
        drag.current = null;
        onDragging(false);
      }
      settle(from, active, direction, true);
    }
  }, [active, direction, onDragging, settle]);

  const neighbor = (step: number) =>
    (active + step + items.length) % items.length;

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || items.length < 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    animation.current?.stop();
    if (surface.current) hideSurface(surface.current);
    preview.current = { distance: 0, y: 0.5 };
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    onDragging(true);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const dx = start.x - event.clientX;
    if (
      Math.abs(dx) < Math.abs(start.y - event.clientY) &&
      !preview.current.distance
    )
      return;
    const distance = Math.max(-1, Math.min(1, dx / bounds.width));
    const y = (event.clientY - bounds.top) / bounds.height;
    preview.current = { distance, y };
    const step = Math.sign(distance);
    draw(active, neighbor(step), step, Math.abs(distance), 0.8, y);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    onDragging(false);
    const dx = start.x - event.clientX;
    const dy = start.y - event.clientY;
    const threshold = event.currentTarget.getBoundingClientRect().width * 0.15;
    if (
      event.type === "pointerup" &&
      Math.abs(dx) >= threshold &&
      Math.abs(dx) > Math.abs(dy)
    ) {
      onMove(Math.sign(dx));
    } else if (preview.current.distance) {
      const step = Math.sign(preview.current.distance);
      settle(active, neighbor(step), step, false);
    }
  };

  return (
    <div
      tabIndex={items.length > 1 ? 0 : undefined}
      className="relative aspect-[1.6] touch-pan-y select-none overflow-hidden rounded-[20px] cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#21483a]"
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      aria-live={automatic ? "off" : "polite"}
    >
      {items.map(({ name, alt, caption, positionY = 50 }, index) => (
        <figure
          key={name}
          role="group"
          aria-roledescription="foto"
          aria-label={`${index + 1} de ${items.length}`}
          aria-hidden={index !== active}
          className={`absolute inset-0 ${index === active ? "visible" : "invisible"}`}
        >
          <img
            ref={(image) => {
              if (image) images.current[index] = image;
            }}
            src={photo(name)}
            alt={alt}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover"
            data-position-y={positionY}
            style={{ objectPosition: `50% ${positionY}%` }}
          />
          <figcaption
            className={`z-10 ${photoCaptionClass} max-[420px]:text-sm`}
          >
            {caption}
          </figcaption>
        </figure>
      ))}
      <canvas
        ref={surface}
        aria-hidden="true"
        className="invisible absolute inset-0 size-full"
      />
    </div>
  );
};

export default LiquidDrag;
