import { Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { headingClass } from "../lib/styles";
import AccordionGallery from "./AccordionGallery";

const clips = [
  { name: "violino", alt: "Violino e partituras sob as luzes da festa" },
  { name: "cerimonia", alt: "Cerimônia ao ar livre vista pelos músicos" },
  { name: "teclado", alt: "Do teclado aos convidados à noite" },
  { name: "partituras", alt: "Partituras e instrumentos na varanda" },
].map((clip) => {
  const path = `${import.meta.env.BASE_URL}videos/${clip.name}`;
  return { ...clip, image: `${path}.jpg`, video: `${path}.mp4` };
});

const Backstage = () => {
  const frames = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [manualPause, setPaused] = useState<boolean>();
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const paused = manualPause ?? Boolean(reducedMotion);
  const playing = visible && !paused && !failed;

  useEffect(() => {
    if (!frames.current) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        update();
      },
      { threshold: 0.4 },
    );
    observer.observe(frames.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    if (!playing) {
      video.pause();
      return;
    }
    let cancelled = false;
    void video.play().catch((error) => {
      if (cancelled || error.name === "AbortError") return;
      if (error.name === "NotAllowedError") setPaused(true);
      else setFailed(true);
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [active, playing]);

  const selectClip = (index: number) => {
    if (index === active && failed) player.current?.load();
    if (index !== active) setProgress(0);
    setFailed(false);
    setActive(index);
    setPaused(false);
  };

  return (
    <section
      aria-labelledby="bastidores"
      className="mx-auto mb-21.25 max-w-[1280px] scroll-mt-24 px-[6%] min-[701px]:mb-[clamp(80px,10vw,150px)] min-[701px]:px-[7%]"
    >
      <h2
        id="bastidores"
        className={`${headingClass} text-center text-[#163d30]`}
      >
        Dos <em className="font-normal text-[#5b7765]">bastidores</em>
      </h2>
      <AccordionGallery
        frames={frames}
        items={clips}
        active={active}
        onSelect={selectClip}
        paused={paused}
        progress={progress}
      >
        <video
          key={clips[active].name}
          ref={player}
          className="absolute inset-0 size-full object-cover"
          src={clips[active].video}
          poster={clips[active].image}
          preload="none"
          muted
          playsInline
          onTimeUpdate={({ currentTarget }) => {
            if (currentTarget.duration)
              setProgress(currentTarget.currentTime / currentTarget.duration);
          }}
          onEnded={() => selectClip((active + 1) % clips.length)}
          onError={() => setFailed(true)}
        />
      </AccordionGallery>
      {failed && (
        <p role="alert" className="mb-4 text-center">
          Vídeo indisponível. Escolha outro trecho.
        </p>
      )}
      <button
        type="button"
        aria-label={paused ? "Reproduzir vídeos" : "Pausar vídeos"}
        className="mx-auto mt-5 grid size-11 place-items-center rounded-full bg-[#21483a] text-white"
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <Play weight="fill" size={18} />
        ) : (
          <Pause weight="fill" size={18} />
        )}
      </button>
    </section>
  );
};

export default Backstage;
