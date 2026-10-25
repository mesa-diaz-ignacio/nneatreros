import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * Imágenes locales pasan por next/image (optimizadas). Las que vienen de la planilla como URL
 * externa se muestran con <img> común: no abrimos el optimizador a cualquier dominio.
 * Siempre en modo "fill": el contenedor tiene que ser relative y tener tamaño.
 */
export function SmartImage({
  src,
  alt,
  sizes,
  className = "",
  priority,
}: Props) {
  if (src.startsWith("/")) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={className}
        priority={priority}
      />
    );
  }
  return (
    // biome-ignore lint/performance/noImgElement: URL externa cargada desde la planilla
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`absolute inset-0 size-full ${className}`}
    />
  );
}
