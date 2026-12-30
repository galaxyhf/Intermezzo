import { Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { headingClass } from "../lib/styles";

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
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      update();
    }, { threshold: 0.4 });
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
    if (index === active && player.current) {
      player.current.currentTime = 0;
      if (failed) player.current.load();
    }
    setProgress(0);
    setFailed(false);
    setActive(index);
    setPaused(false);
  };

  return (
    <section
      aria-labelledby="bastidores"
      className="mx-auto mb-21.25 max-w-[1280px] scroll-mt-24 px-[6%] min-[701px]:mb-[clamp(80px,10vw,150px)] min-[701px]:px-[7%]"
    >
      <h2 id="bastidores" className={`${headingClass} text-center text-[#163d30]`}>
        Dos <em className="font-normal text-[#5b7765]">bastidores</em>
      </h2>
      <div
        ref={frames}
        className="mx-auto mt-8 grid max-w-[min(320px,40dvh)] gap-4 min-[701px]:mt-12 min-[701px]:max-w-none min-[701px]:grid-cols-4"
      >
        {clips.map((clip, index) => (
          <div
            key={clip.name}
            className={`aspect-[9/16] overflow-hidden rounded-[20px] bg-[#163d30] ${index === active ? "" : "hidden min-[701px]:block"}`}
          >
            {index === active ? (
              <video
                ref={player}
                className="h-full w-full object-cover"
                aria-label={clip.alt}
                src={clip.video}
                poster={clip.image}
                preload="none"
                muted
                playsInline
                onTimeUpdate={({ currentTarget }) => {
                  if (currentTarget.duration) setProgress(currentTarget.currentTime / currentTarget.duration);
                }}
                onEnded={() => selectClip((index + 1) % clips.length)}
                onError={() => setFailed(true)}
              />
            ) : (
              <button
                type="button"
                tabIndex={-1}
                aria-label={`Reproduzir: ${clip.alt}`}
                onClick={() => selectClip(index)}
                className="block h-full w-full"
              >
                <img src={clip.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-[min(320px,40dvh)] grid-cols-4 gap-2 min-[701px]:max-w-none min-[701px]:gap-4">
        {clips.map((clip, index) => (
          <button
            key={clip.name}
            type="button"
            aria-label={`Reproduzir: ${clip.alt}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => selectClip(index)}
            className="group flex h-9 items-center"
          >
            <span className="h-1 w-full overflow-hidden rounded-full bg-[#21483a]/15 group-hover:bg-[#21483a]/25 group-aria-[current=true]:bg-[#21483a]/35">
              <span
                className="block h-full origin-left bg-[#21483a]"
                style={{ transform: `scaleX(${index < active ? 1 : index === active ? progress : 0})` }}
              />
            </span>
          </button>
        ))}
      </div>
      {failed && <p role="alert" className="mb-4 text-center">Vídeo indisponível. Escolha outro trecho.</p>}
      <button
        type="button"
        aria-label={paused ? "Reproduzir vídeos" : "Pausar vídeos"}
        className="mx-auto grid size-11 place-items-center rounded-full bg-[#21483a] text-white"
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play weight="fill" size={18} /> : <Pause weight="fill" size={18} />}
      </button>
    </section>
  );
};

export default Backstage;
