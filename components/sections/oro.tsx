import Image from "next/image";
import type { CSSProperties } from "react";
import { EscenaOro } from "../escena-oro";

/** Alrededor de la estatuilla, como las fichas de un programa: lo que pasó esa semana y lo que vino antes. */
const FICHAS = [
  {
    umbral: 0.2,
    kicker: "2025",
    titulo: "Cuatro estatuillas",
    texto:
      "Un año antes, nuestros ensambles ganaron cuatro Martín Fierro de la Danza.",
    foto: {
      src: "/img/eventos/martin-fierro-danza-2025.jpg",
      alt: "Bailarines del estudio posando con cuatro estatuillas del Martín Fierro de la Danza 2025",
    },
    pos: "group-data-[pin]:top-[4%] group-data-[pin]:left-10",
  },
  {
    umbral: 0.32,
    kicker: "6 de diciembre",
    titulo: "Abrimos la gala",
    texto:
      "Inauguramos la noche en Goldencenter con una creación junto a Jony Lazarte y Mal Cattalini.",
    foto: {
      src: "/img/eventos/apertura-martin-fierro-2026.jpg",
      alt: "Bailarinas y bailarines del estudio en escena, a contraluz, durante la apertura de la gala",
    },
    pos: "group-data-[pin]:top-[14%] group-data-[pin]:right-10",
  },
  {
    umbral: 0.44,
    kicker: "7 de diciembre",
    titulo: "El Oro",
    texto:
      "En la Gala de Honor del Palacio Libertad, entre los ganadores de todo el país, el Oro fue para nosotros.",
    foto: {
      src: "/img/prensa/martin-fierro-oro-2026-gala.jpg",
      alt: "Natividad Figueroa y Natanael Viltes en la alfombra roja de la gala",
    },
    pos: "group-data-[pin]:bottom-[16%] group-data-[pin]:left-10",
  },
  {
    umbral: 0.56,
    kicker: "Desde 2007",
    titulo: "Casi veinte años",
    texto:
      "De un salón en Morón al máximo reconocimiento de la danza argentina.",
    foto: {
      src: "/img/historia/muestra-2017-escenario.jpg",
      alt: "Integrantes del estudio en escena con vestuario gris, en la muestra de 2017",
    },
    pos: "group-data-[pin]:bottom-[4%] group-data-[pin]:right-10",
  },
];

const FILA_A = Array.from({ length: 4 });
const FILA_B = Array.from({ length: 4 });

/**
 * Martín Fierro de Oro de la Danza 2026. Una escena de teatro: la estatuilla sube desde la
 * oscuridad hacia un cañón de luz mientras detrás corren dos filas de afiche y alrededor se
 * encienden las fichas de esa semana. El movimiento lo maneja EscenaOro; el estilo, `.oro` en
 * globals.css.
 */
export function Oro() {
  return (
    <section
      id="oro"
      data-ancla-plena
      aria-labelledby="oro-title"
      className="on-dark grain relative -scroll-mt-20 bg-cafe-hondo text-papel"
    >
      <EscenaOro>
        <div
          data-sticky
          className="flex flex-col pt-24 group-data-[pin]:h-svh group-data-[pin]:pt-24 group-data-[pin]:pb-14 lg:pt-28"
        >
          <h2
            id="oro-title"
            className="kicker px-4 text-center text-balance text-dorado"
          >
            APTRA <span className="text-dorado/60">/</span> Martín Fierro de Oro
            de la Danza 2026
          </h2>

          <div
            data-escenario
            className="relative mt-6 h-[min(78svh,40rem)] group-data-[pin]:mt-4 group-data-[pin]:h-auto group-data-[pin]:flex-1"
          >
            {/* Cañón de luz desde arriba y su reflejo en el piso */}
            <div aria-hidden="true" className="oro-luz absolute inset-0" />

            {/* Dos filas de afiche que corren en sentidos opuestos detrás de la estatuilla */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-x-clip"
            >
              <p className="oro-fila oro-fila-a afiche flex w-max text-[clamp(4.5rem,16vw,15rem)] font-black whitespace-nowrap [overflow-wrap:normal]">
                {FILA_A.map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: repetición decorativa fija
                  <span key={i} className="pr-[0.35em]">
                    Martín Fierro <span className="text-dorado">de Oro</span>
                    <span className="pl-[0.35em] text-dorado/50">·</span>
                  </span>
                ))}
              </p>
              <p className="oro-fila oro-fila-b afiche flex w-max text-[clamp(4.5rem,16vw,15rem)] font-black whitespace-nowrap text-papel/[0.12] [overflow-wrap:normal]">
                {FILA_B.map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: repetición decorativa fija
                  <span key={i} className="pr-[0.35em]">
                    De la danza argentina · Desde Morón ·
                  </span>
                ))}
              </p>
            </div>

            {/* La estatuilla: la foto recortada, con una sombra y un brillo que usan su silueta */}
            <div className="oro-estatuilla absolute bottom-0 left-1/2 aspect-[455/1190] h-[94%] -translate-x-1/2">
              <Image
                src="/img/oro/estatuilla.png"
                alt="La estatuilla dorada del Martín Fierro de Oro de la Danza, con su placa de APTRA"
                fill
                sizes="(min-width: 1024px) 34vh, 28vh"
                className="object-contain drop-shadow-[0_0_40px_color-mix(in_oklab,var(--dorado)_22%,transparent)]"
              />
              <div aria-hidden="true" className="oro-sombra absolute inset-0" />
              <div aria-hidden="true" className="oro-brillo absolute inset-0" />
            </div>
          </div>

          <ol className="mx-auto mt-12 mb-24 grid w-full max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 group-data-[pin]:mb-0 group-data-[pin]:pointer-events-none group-data-[pin]:absolute group-data-[pin]:inset-x-0 group-data-[pin]:top-36 group-data-[pin]:bottom-0 group-data-[pin]:mt-0 group-data-[pin]:block lg:px-10">
            {FICHAS.map((f, i) => (
              <li
                key={f.titulo}
                data-umbral={f.umbral}
                // En la grilla de dos columnas, la segunda de cada fila entra 80 ms después.
                style={{ "--i": i % 2 } as CSSProperties}
                className={`flex gap-4 rounded-2xl bg-cafe p-4 ring-1 ring-papel/10 group-data-[pin]:pointer-events-auto group-data-[pin]:absolute group-data-[pin]:w-[17rem] xl:group-data-[pin]:w-[19rem] ${f.pos}`}
              >
                <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-2xl bg-cafe-hondo">
                  <Image
                    src={f.foto.src}
                    alt={f.foto.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="kicker text-dorado">{f.kicker}</p>
                  <h3 className="mt-1.5 font-serif text-2xl leading-tight group-data-[pin]:text-xl xl:group-data-[pin]:text-2xl">
                    {f.titulo}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-papel/85">
                    {f.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </EscenaOro>
    </section>
  );
}
