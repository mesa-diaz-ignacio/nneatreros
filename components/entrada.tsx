import type { CSSProperties, ReactNode } from "react";
import { WhatsAppIcon } from "./icons";

/**
 * CTA con forma de entrada de teatro: talón perforado con el ícono de WhatsApp y el cuerpo con el texto.
 * `tono` elige el color según el fondo: dorado sobre café, café sobre papel.
 */
export function Entrada({
  href,
  children,
  detalle,
  size = "md",
  tono = "dorado",
  className = "",
  ...datos
}: {
  href: string;
  children: ReactNode;
  /** Línea chica debajo del texto (solo en tamaño lg) */
  detalle?: string;
  size?: "sm" | "md" | "lg";
  tono?: "dorado" | "cafe";
  className?: string;
  /** data-* que lee la medición (ej. disciplina, grupo y día en la grilla de horarios). */
  [dato: `data-${string}`]: string | undefined;
}) {
  const s = SIZES[size];
  const t = TONOS[tono];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...datos}
      style={{ "--talon": s.talon } as CSSProperties}
      className={`entrada group relative inline-flex min-h-11 items-stretch ${t.text} transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5 hover:-rotate-[1.5deg] motion-reduce:transition-none ${className}`}
    >
      <span
        aria-hidden="true"
        className={`entrada-fondo absolute inset-0 transition-colors duration-300 ${t.bg}`}
      >
        {/* Grano de papel encima del color, para que no se vea como un rectángulo plano.
            SVG en línea (filtro #grano en layout.tsx) y no un background-image: como imagen,
            Chrome tomaba al botón del hero como LCP y lo medía recién al decodificarla. */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full opacity-50"
        >
          <rect width="100%" height="100%" filter="url(#grano)" />
        </svg>
      </span>
      <span className="relative flex w-[var(--talon)] shrink-0 items-center justify-center">
        <WhatsAppIcon
          className={`${s.icon} transition-transform duration-300 group-hover:-rotate-12`}
        />
      </span>
      <span
        className={`relative flex flex-1 flex-col justify-center ${s.body}`}
      >
        {/* Filete impreso: el marco fino que tienen las entradas de verdad */}
        <span
          aria-hidden="true"
          className="entrada-filete pointer-events-none absolute"
        />
        <span
          className={`afiche flex items-center gap-2 whitespace-nowrap font-extrabold [overflow-wrap:normal] ${s.label}`}
        >
          {children}
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-[0.7em] transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              d="M2 8h11M9 3.5 13.5 8 9 12.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            />
          </svg>
        </span>
        {detalle && size === "lg" && (
          <span className="mt-1.5 text-[0.8rem] font-medium opacity-75">
            {detalle}
          </span>
        )}
      </span>
    </a>
  );
}

const SIZES = {
  sm: {
    talon: "2.75rem",
    icon: "size-4",
    body: "py-3.5 pr-5 pl-4",
    label: "text-lg",
  },
  md: {
    talon: "3.5rem",
    icon: "size-5",
    body: "py-5 pr-7 pl-6",
    label: "text-2xl",
  },
  lg: {
    talon: "4.25rem",
    icon: "size-6",
    body: "py-6 pr-8 pl-7",
    label: "text-[1.9rem]",
  },
};

const TONOS = {
  dorado: {
    bg: "bg-dorado group-hover:bg-papel",
    text: "text-cafe-hondo",
  },
  cafe: {
    bg: "bg-cafe group-hover:bg-caramelo",
    text: "text-papel",
  },
};
