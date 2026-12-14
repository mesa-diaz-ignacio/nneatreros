"use client";

import { useEffect, useRef, useState } from "react";

// Vertical = video vertical. `orientation` y no un aspect-ratio: en un iPad vertical (1024×1366)
// el corte en 4/5 quedaba en el borde y cambiaba de versión según se mostrara o no la barra de Safari.
const PORTRAIT_MQ = "(orientation: portrait)";

/**
 * Video de fondo mudo en loop. Elige versión vertical u horizontal según la pantalla,
 * no reproduce con "reducir movimiento", ahorro de datos o red lenta (queda el póster),
 * y se pausa cuando sale de pantalla para no gastar batería. El video se monta recién con la
 * página cargada y el navegador libre: así no le disputa la red al póster (el LCP) ni a las fuentes.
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
  // El navegador rechazó el play (p. ej. iOS en modo ahorro de batería): queda solo el póster.
  const [blocked, setBlocked] = useState(false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      // Respaldo para los navegadores sin requestIdleCallback (Safari).
      if ("requestIdleCallback" in window)
        idleId = requestIdleCallback(() => setIdle(true), { timeout: 2000 });
      else timer = setTimeout(() => setIdle(true), 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idleId !== undefined) cancelIdleCallback(idleId);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const portrait = window.matchMedia(PORTRAIT_MQ);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const slow = ["slow-2g", "2g", "3g"].includes(
      connection?.effectiveType ?? "",
    );
    const update = () => {
      setVariant(portrait.matches ? "mobile" : "desktop");
      setAllowed(!reduce.matches && !connection?.saveData && !slow);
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
    if (!video || !variant || !allowed || blocked || !idle) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting)
        video.play().catch((e: DOMException) => {
          // AbortError es un pause() que cortó el play; lo demás (bloqueo, formato) deja el póster.
          if (e.name !== "AbortError") setBlocked(true);
        });
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [variant, allowed, blocked, idle]);

  const showVideo = variant !== null && allowed && !blocked && idle;
  // Cada póster existe también en WebP (menos de la mitad de peso); el JPG queda de respaldo.
  const webp = (src: string) => src.replace(/\.jpe?g$/, ".webp");

  return (
    <>
      {/* Póster como imagen real: es el LCP, se ve antes de hidratar y si el video no carga. */}
      <picture>
        <source
          media={PORTRAIT_MQ}
          srcSet={webp(posterMobile)}
          type="image/webp"
        />
        <source media={PORTRAIT_MQ} srcSet={posterMobile} />
        <source srcSet={webp(posterDesktop)} type="image/webp" />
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
          // El mismo WebP que ya bajó el <picture>: así no se descarga el póster dos veces.
          poster={webp(variant === "mobile" ? posterMobile : posterDesktop)}
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </>
  );
}
