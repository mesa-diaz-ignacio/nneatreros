"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video de fondo mudo en loop. Elige versión vertical u horizontal según la pantalla,
 * no reproduce con "reducir movimiento" ni con ahorro de datos (queda el póster),
 * y se pausa cuando sale de pantalla para no gastar batería.
 * El estado del botón sale de los eventos del <video>: si el navegador rechaza play()
 * (iOS en ahorro de energía) o se remonta al rotar, la etiqueta no miente.
 */
export function HeroVideo({
  posterDesktop,
  posterMobile,
}: {
  posterDesktop: string;
  posterMobile: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [variant, setVariant] = useState<"desktop" | "mobile" | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    const update = () => {
      setVariant(portrait.matches ? "mobile" : "desktop");
      setAllowed(!reduce.matches && !saveData);
    };
    update();
    portrait.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      portrait.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !variant || !allowed) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current)
        video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [variant, allowed]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  const showVideo = variant !== null && allowed;

  return (
    <>
      {/* Póster como imagen real: es el LCP, se ve antes de hidratar y si el video no carga. */}
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={posterMobile} />
        <img
          src={posterDesktop}
          alt=""
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
      </picture>
      {showVideo && (
        <video
          key={variant}
          ref={ref}
          className="absolute inset-0 size-full object-cover"
          src={`/video/hero-${variant}.mp4`}
          muted
          loop
          playsInline
          preload="metadata"
          poster={variant === "mobile" ? posterMobile : posterDesktop}
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}
      {showVideo && (
        <button
          type="button"
          onClick={toggle}
          className="absolute top-20 right-4 z-10 rounded-full border border-papel/40 bg-black/30 px-3 py-1.5 text-xs font-medium text-papel backdrop-blur hover:bg-black/50 sm:right-6 lg:top-24 lg:right-10"
        >
          {playing ? "Pausar video" : "Reproducir video"}
        </button>
      )}
    </>
  );
}
