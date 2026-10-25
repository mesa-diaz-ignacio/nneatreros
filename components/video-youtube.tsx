"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "./icons";

/**
 * Poster local con botón de play; el iframe de YouTube recién se carga al tocarlo, así la
 * página no baja el reproductor (y sus cookies) si nadie mira el video.
 */
export function VideoYoutube({
  id,
  titulo,
  poster,
  alt,
}: {
  id: string;
  titulo: string;
  poster: string;
  alt: string;
}) {
  const [activo, setActivo] = useState(false);

  return (
    <div className="muescas relative aspect-video overflow-hidden bg-cafe [--corte:22px]">
      {activo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={titulo}
          // El botón desaparece al tocarlo: el foco pasa al reproductor y no cae en <body>.
          ref={(el) => el?.focus()}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActivo(true)}
          className="group absolute inset-0 size-full cursor-pointer"
        >
          {/* El color cambia sin transición: un filter animado dentro de la máscara deja un hilo en las muescas. */}
          <Image
            src={poster}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover saturate-[0.8] sepia-[0.15] group-hover:saturate-100 group-hover:sepia-0"
          />
          <span className="absolute inset-0 grid place-items-center">
            {/* Vidrio oscuro, como la pastilla del Segmented. El triángulo ya viene centrado por su
                baricentro en el viewBox: no lleva corrimiento extra. */}
            <span className="grid size-20 place-items-center rounded-full bg-papel/[0.16] text-papel shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(255_255_255/0.06),0_4px_14px_rgb(0_0_0/0.3)] backdrop-blur-md backdrop-saturate-150 transition-[scale,background-color] duration-300 group-hover:scale-105 group-hover:bg-papel/[0.24] sm:size-24">
              <PlayIcon className="size-8 sm:size-9" />
              <span className="sr-only">Reproducir: {titulo}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
