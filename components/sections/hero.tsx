import type { CSSProperties } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { Entrada } from "../entrada";
import { HeroVideo } from "../hero-video";
import { ArrowIcon } from "../icons";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Primera pantalla: el video manda; encima solo el titular, una línea y el contacto. */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cafe-hondo text-papel"
    >
      <div className="telon absolute inset-0 -z-10">
        <HeroVideo
          posterDesktop="/video/hero-desktop-poster.jpg"
          posterMobile="/video/hero-mobile-poster.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo/90 via-cafe-hondo/25 to-cafe-hondo/35" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-28 pb-16 sm:px-6 lg:px-10 lg:pb-20">
        <p className="linea mb-5">
          <span style={i(0)}>
            <a
              href="#oro"
              className="group/oro kicker inline-flex min-h-11 items-center gap-2 text-dorado focus-visible:outline-offset-[-2px]"
            >
              Martín Fierro de Oro de la Danza 2026
              <ArrowIcon className="size-4 rotate-90 transition-transform group-hover/oro:translate-y-1" />
            </a>
          </span>
        </p>
        {/* El titular grande es el lema y no dice qué es el estudio: el h1 es la bajada, con
            las palabras que se buscan (como en #oro, ver PATRONES.md). El espacio entre las
            líneas no se ve (son bloques) pero evita «paraconmover» en el texto plano. */}
        <p className="afiche text-[clamp(3.6rem,10vw,8.5rem)] font-black">
          <span className="linea">
            <span style={i(1)}>Creamos para</span>
          </span>{" "}
          <span className="linea">
            <span style={i(2)}>conmover.</span>
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h1 id="hero-title" className="max-w-md text-lg text-papel/85">
            Danza, teatro y acrobacia en {SITE.address.locality}, desde{" "}
            {SITE.foundedYear}.
          </h1>
          <Entrada
            href={whatsappLink(
              "¡Hola! Quiero hacer una consulta en NNeatreros.",
            )}
            size="md"
            className="self-start sm:self-auto"
          >
            Contactanos
          </Entrada>
        </div>
      </div>
    </section>
  );
}
