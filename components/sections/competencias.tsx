import {
  CATEGORIA_LABEL,
  type Evento,
  formatFecha,
  yearOf,
} from "@/lib/content";
import { SITE } from "@/lib/site";
import { ArrowIcon } from "../icons";
import { Timeline } from "../timeline";

export function Competencias({
  pasados,
  proximos,
}: {
  pasados: Evento[];
  /** Lo que viene que no es una función de la compañía (esas van en la home). */
  proximos: Evento[];
}) {
  // Un logro sin confirmar no se publica como ganado.
  const palmares = pasados.filter((e) => e.resultado && e.confirmado);

  return (
    <section
      id="competencias"
      aria-labelledby="competencias-title"
      className="on-dark grain bg-cafe-hondo text-papel"
    >
      {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
      <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
        {/* Apertura como afiche de temporada: el titular a todo el ancho. */}
        <header>
          <p className="kicker text-dorado">Competencias y eventos</p>
          <h1
            id="competencias-title"
            className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
          >
            De Morón
            <br />a los grandes
            <br />
            <em className="text-dorado not-italic">escenarios.</em>
          </h1>
        </header>

        {palmares.length > 0 && <Palmares eventos={palmares} />}

        {proximos.length > 0 && <Proximamente eventos={proximos} />}

        {pasados.length > 0 && (
          <div className="mt-24">
            <p className="kicker text-dorado" data-reveal>
              Trayectoria
            </p>
            <h2
              className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black"
              data-reveal
            >
              Año por año, <em className="text-dorado not-italic">escena</em>{" "}
              por escena.
            </h2>
            <div className="mt-12">
              <Timeline eventos={pasados} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Lo que viene, breve: una fila por evento con fecha, nombre y lugar. */
function Proximamente({ eventos }: { eventos: Evento[] }) {
  return (
    <div className="mt-24">
      <div data-reveal>
        <p className="kicker text-dorado">Próximamente</p>
        <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">
          Lo que viene.
        </h2>
      </div>
      <ul
        className="mt-10 divide-y divide-papel/15 border-y border-papel/15"
        data-reveal
      >
        {eventos.map((e) => {
          const fecha = formatFecha(e);
          const lugar = [e.lugar, e.ciudad].filter(Boolean).join(", ");
          return (
            <li key={e.id} className="py-5">
              <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1 text-dorado">
                <span>{CATEGORIA_LABEL[e.categoria]}</span>
                {fecha && (
                  <>
                    <span aria-hidden="true" className="text-papel/30">
                      /
                    </span>
                    <span className="text-papel/70">
                      {e.confirmado ? fecha : `${fecha} · a confirmar`}
                    </span>
                  </>
                )}
              </p>
              <h3 className="mt-2 font-serif text-xl leading-tight">
                {e.titulo}
                {lugar && (
                  <span className="text-base text-papel/70"> · {lugar}</span>
                )}
              </h3>
              {e.link && (
                <a
                  // Los links al propio sitio (p. ej. la página del Oro) abren en la misma pestaña.
                  {...(e.link.startsWith(`${SITE.url}/`)
                    ? { href: e.link.slice(SITE.url.length) }
                    : {
                        href: e.link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                  className="group -mb-2.5 mt-0.5 inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-dorado hover:underline"
                >
                  {e.linkTexto || "Ver más"}
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Muro de logros: los nombres se gritan en afiche, apagados, y se encienden al pasar (en touch, ya encendidos). */
function Palmares({ eventos }: { eventos: Evento[] }) {
  return (
    <div className="mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
        <div className="lg:col-span-7">
          <p className="kicker text-dorado">Palmarés</p>
          <h2 className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black">
            Lo que nos <em className="text-dorado not-italic">trajimos</em> a
            casa.
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-papel/80 lg:col-span-5">
          Copas, finales y pasajes a mundiales que ganaron nuestros grupos.
        </p>
      </div>
      <ul
        className="afiche mt-12 space-y-4 text-[clamp(2.1rem,4vw,3.4rem)] font-black text-papel leading-[0.95]! [@media(hover:hover)]:text-papel/40 sm:space-y-0 sm:leading-[1.1]!"
        data-reveal
      >
        {eventos.map((e, i) => (
          <li
            key={e.id}
            className="block transition-colors duration-300 [overflow-wrap:break-word] hover:text-papel sm:inline"
          >
            {e.titulo}
            <sup className="kicker mt-2 block text-[0.6rem] leading-snug tracking-[0.12em] text-dorado sm:mt-0 sm:leading-[0] sm:ml-1.5 sm:inline sm:align-super sm:whitespace-nowrap">
              {[e.resultado, yearOf(e)].filter(Boolean).join(" · ")}
            </sup>
            {i < eventos.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden px-3 font-light text-dorado/50 sm:inline"
              >
                /
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
