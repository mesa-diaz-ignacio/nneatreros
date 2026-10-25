"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Opcion = { value: string; label: string };

/*
  Control segmentado a la Apple, en vidrio (Liquid Glass) (va dentro de un <fieldset> con <legend>): riel apagado y una pastilla que se desliza a la opción activa.
  La pastilla se mide del botón activo; hasta medir (SSR, primer paint) el botón pinta su propio
  fondo, así no hay salto ni deslizamiento desde la izquierda al cargar.
*/
export function Segmented({
  opciones,
  value,
  onChange,
  tono = "claro",
}: {
  opciones: Opcion[];
  value: string;
  onChange: (value: string) => void;
  tono?: "claro" | "oscuro";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const [animar, setAnimar] = useState(false);
  // Qué bordes tienen opciones escondidas cuando el riel scrollea (más grupos que ancho).
  const [corte, setCorte] = useState({ izq: false, der: false });
  const claves = opciones.map((o) => o.value).join("|");

  // biome-ignore lint/correctness/useExhaustiveDependencies: se mide del DOM; value y claves cambian qué botón está activo
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const medir = () => {
      const btn = track.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (btn) setThumb({ x: btn.offsetLeft, w: btn.offsetWidth });
    };
    medir();
    // Las fuentes web cambian el ancho de los botones después del primer paint.
    const ro = new ResizeObserver(medir);
    for (const el of track.children) ro.observe(el);
    return () => ro.disconnect();
  }, [value, claves]);

  // Recién después de la primera medida: si no, la pastilla entra deslizándose desde x=0.
  useLayoutEffect(() => {
    if (thumb && !animar) requestAnimationFrame(() => setAnimar(true));
  }, [thumb, animar]);

  // Indicio de que hay más: el borde con opciones escondidas se desvanece (mask), solo si desborda.
  // biome-ignore lint/correctness/useExhaustiveDependencies: claves cambia los botones a observar
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const medir = () => {
      const resto = track.scrollWidth - track.clientWidth - track.scrollLeft;
      setCorte((c) => {
        const izq = track.scrollLeft > 1;
        const der = resto > 1;
        return c.izq === izq && c.der === der ? c : { izq, der };
      });
    };
    medir();
    track.addEventListener("scroll", medir, { passive: true });
    const ro = new ResizeObserver(medir);
    ro.observe(track);
    for (const el of track.children) ro.observe(el);
    return () => {
      track.removeEventListener("scroll", medir);
      ro.disconnect();
    };
  }, [claves]);

  const oscuro = tono === "oscuro";
  const mask =
    corte.izq || corte.der
      ? `linear-gradient(to right, ${corte.izq ? "transparent, #000 2.5rem" : "#000"}, ${corte.der ? "#000 calc(100% - 2.5rem), transparent" : "#000"})`
      : undefined;

  return (
    <div
      ref={trackRef}
      className={`no-scrollbar relative inline-flex max-w-full overflow-x-auto rounded-full p-1 backdrop-blur-xl backdrop-saturate-150 ${
        oscuro
          ? "bg-papel/[0.08] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),inset_0_0_0_1px_rgb(255_255_255/0.08)]"
          : "bg-cafe/[0.06] shadow-[inset_0_1px_2px_rgb(43_25_14/0.08),inset_0_0_0_1px_rgb(43_25_14/0.05)]"
      }`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {thumb && (
        <span
          aria-hidden
          className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-full backdrop-blur-md ${
            animar
              ? "transition-[transform,width] duration-300 ease-[cubic-bezier(.3,.7,.2,1)]"
              : ""
          } ${
            oscuro
              ? "bg-papel/[0.16] shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(255_255_255/0.06),0_4px_14px_rgb(0_0_0/0.3)]"
              : "bg-white/60 shadow-[inset_0_1px_0_rgb(255_255_255/0.95),inset_0_0_0_1px_rgb(255_255_255/0.5),0_1px_2px_rgb(43_25_14/0.1),0_6px_16px_rgb(43_25_14/0.1)]"
          }`}
          style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }}
        />
      )}
      {opciones.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={(e) => {
              onChange(o.value);
              // En mobile el riel scrollea: trae la opción tocada a la vista.
              e.currentTarget.scrollIntoView({
                block: "nearest",
                inline: "nearest",
                behavior: "smooth",
              });
            }}
            // En touch: 4px más de alto (riel 44px) y el área táctil se estira sobre el padding del riel.
            className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm after:absolute after:-inset-y-1 after:inset-x-0 pointer-coarse:py-2 font-medium whitespace-nowrap transition-colors duration-200 ${
              active
                ? `${oscuro ? "text-papel" : "text-tinta"} ${
                    thumb ? "" : oscuro ? "bg-papel/[0.16]" : "bg-white/60"
                  }`
                : `${
                    oscuro
                      ? "text-papel/65 hover:text-papel"
                      : "text-tinta-suave hover:text-tinta"
                  }`
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
