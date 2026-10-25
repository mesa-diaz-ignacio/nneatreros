"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video de fondo mudo en loop. Elige versión vertical u horizontal según la pantalla,
 * no reproduce con "reducir movimiento" ni con ahorro de datos (queda el póster),
 * y se pausa cuando sale de pantalla para no gastar batería.
 */
export function HeroVideo({
  posterDesktop,
  posterMobile,
}: {
  posterDesktop: string;
  posterMobile: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [variant, setVariant] = useState<"desktop" | "mobile" | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [paused, setPaused] = useState(false);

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
    video.load();
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !video.dataset.userPaused)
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
      delete video.dataset.userPaused;
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.dataset.userPaused = "1";
      video.pause();
      setPaused(true);
    }
  };

  return (
    <>
      {/* Póster como imagen real: se ve antes de que hidrate y si el video no carga. */}
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={posterMobile} />
        <img
          src={posterDesktop}
          alt=""
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
      </picture>
      {variant && allowed && (
        <video
          key={variant}
          ref={ref}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster={variant === "mobile" ? posterMobile : posterDesktop}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={`/video/hero-${variant}.webm`} type="video/webm" />
          <source src={`/video/hero-${variant}.mp4`} type="video/mp4" />
        </video>
      )}
      {variant && allowed && (
        <button
          type="button"
          onClick={toggle}
          className="absolute top-20 right-4 z-10 rounded-full border border-papel/40 bg-black/30 px-3 py-1.5 text-xs font-medium text-papel backdrop-blur hover:bg-black/50 sm:right-6 lg:top-24 lg:right-10"
          aria-pressed={paused}
        >
          {paused ? "Reproducir video" : "Pausar video"}
        </button>
      )}
    </>
  );
}
