"use client";

import { useState } from "react";

/**
 * <img> para URLs externas cargadas desde la planilla. Si la imagen no carga (link roto,
 * Drive no público), se marca con data-broken y el contenedor .img-frame se oculta por CSS
 * en vez de mostrar el ícono de imagen rota.
 */
export function RemoteImage({
  src,
  alt,
  eager,
  className,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    // biome-ignore lint/performance/noImgElement: URL externa cargada desde la planilla
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      data-broken={broken || undefined}
      // Si falló antes de hidratar, React no vuelve a disparar onError: se mira al montar.
      // Una lazy que todavía no empezó a bajar no tiene currentSrc: no cuenta como rota.
      ref={(img) => {
        if (img?.complete && img.currentSrc !== "" && img.naturalWidth === 0)
          setBroken(true);
      }}
      onLoad={() => setBroken(false)}
      onError={() => setBroken(true)}
      className={`absolute inset-0 size-full ${broken ? "invisible" : ""} ${className}`}
    />
  );
}
