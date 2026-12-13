import Image from "next/image";
import { type Evento, formatFecha, MESES } from "@/lib/content";
import { IMG, type Img } from "@/lib/images";
import { whatsappLink } from "@/lib/site";
import { Entrada } from "../entrada";
import { ArrowIcon } from "../icons";

const OBRAS = [
  {
    key: "cachivache",
    title: "Cachivache",
    meta: "2026 · Playa del Carmen y Teatro El Cubo",
    text: "Una familia intenta ordenar una vieja casa y los recuerdos se mueven entre muebles, vestidos y objetos. Quince intérpretes, cero palabras.",
    quote:
      "No es una obra sobre cachivaches. Es una obra sobre todo aquello que decidimos conservar.",
  },
  {
    key: "vestigio",
    title: "Vestigio",
    meta: "2025 · Teatro Luxor · Pre Cosquín 2026",
    text: "Lo que queda cuando algo termina. Danza teatro con raíz folclórica, pensada para un elenco grande.",
  },
  {
    key: "cuerpos",
    title: "Cuerpos",
    meta: "2026 · Concurso Internacional de Coreografía, México",
    text: "La pieza con la que representamos a Argentina en Playa del Carmen, y ganamos.",
  },
] as const;

const mesCorto = (m: number) => MESES[m - 1].slice(0, 3);

/** Día (o rango) y mes abreviado para el bloque de fecha; null si no hay fecha exacta. */
function diaFuncion(f: Evento): { dia: string; mes: string } | null {
  if (!f.fecha || f.fechaTexto) return null;
  const [, m, d] = f.fecha.split("-").map(Number);
  const fin =
    f.fechaFin && f.fechaFin !== f.fecha
      ? f.fechaFin.split("-").map(Number)
      : null;
  if (!fin) return { dia: `${d}`, mes: mesCorto(m) };
  // 3–31 oct, o 28–6 nov–dic si la temporada cruza de mes
  return {
    dia: `${d}–${fin[2]}`,
    mes: fin[1] === m ? mesCorto(m) : `${mesCorto(m)}–${mesCorto(fin[1])}`,
  };
}

export function Compania({ funciones }: { funciones: Evento[] }) {
  return (
    <section
      id="compania"
      aria-labelledby="compania-title"
      className="grain bg-papel"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div data-reveal>
          <p className="kicker text-caramelo">La compañía</p>
          <h2
            id="compania-title"
            className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black"
          >
            NNEA <em className="text-caramelo not-italic">Danza Teatro</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {OBRAS.map((o, i) => {
            const img: Img = IMG.compania[o.key];
            const big = i === 0;
            return (
              <article
                key={o.key}
                className={`muescas group relative overflow-hidden bg-cafe-hondo text-papel ${
                  big
                    ? "min-h-[34rem] lg:col-span-7 lg:row-span-2"
                    : "min-h-[22rem] lg:col-span-5"
                }`}
                data-reveal
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={
                    big
                      ? "(min-width: 1024px) 58vw, 100vw"
                      : "(min-width: 1024px) 42vw, 100vw"
                  }
                  className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo via-cafe-hondo/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="kicker text-dorado">{o.meta}</p>
                  <h3
                    className={`afiche mt-3 font-black ${big ? "text-7xl sm:text-8xl" : "text-6xl"}`}
                  >
                    {o.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-papel/85">
                    {o.text}
                  </p>
                  {"quote" in o && (
                    <blockquote className="mt-4 max-w-lg font-serif text-xl leading-snug italic text-papel/90">
                      <span className="text-dorado">“</span>
                      {o.quote}
                      <span className="text-dorado">”</span>
                    </blockquote>
                  )}
                </div>
                {img.credit && (
                  <p className="absolute top-4 right-5 text-[0.7rem] text-papel/60">
                    Foto: {img.credit}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div className="muescas mt-16 grid gap-10 bg-cafe p-7 text-papel sm:p-10 lg:grid-cols-12 on-dark">
          <div className="lg:col-span-6">
            <p className="afiche text-4xl font-black">Próximas funciones</p>
            {funciones.length > 0 ? (
              <ul className="mt-6 divide-y divide-papel/15">
                {funciones.map((f) => {
                  const dia = diaFuncion(f);
                  return (
                    <li
                      key={f.id}
                      className="flex items-stretch gap-5 py-5 first:pt-0 last:pb-0 sm:gap-7"
                    >
                      {dia ? (
                        <div className="flex min-w-16 shrink-0 flex-col items-center justify-center border-r border-papel/15 pr-5 sm:min-w-20 sm:pr-7">
                          <span className="afiche whitespace-nowrap text-5xl font-black text-dorado sm:text-6xl">
                            {dia.dia}
                          </span>
                          <span className="kicker mt-2 whitespace-nowrap text-papel/70">
                            {dia.mes}
                          </span>
                        </div>
                      ) : null}
                      <div className="min-w-0">
                        <p className="afiche text-3xl font-black sm:text-[2.1rem]">
                          {f.titulo}
                        </p>
                        <p className="mt-2 text-papel/80">
                          {[dia ? null : formatFecha(f), f.lugar, f.ciudad]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {f.link && (
                          <a
                            href={f.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            // Evento `click_entradas` de GA4 (components/aviso-cookies.tsx), solo si
                            // el link es a las entradas y no a una nota o un posteo.
                            data-entradas={
                              !f.linkTexto || /entrada/i.test(f.linkTexto)
                                ? f.titulo
                                : undefined
                            }
                            className="group/link mt-0.5 -mb-2.5 inline-flex items-center gap-2 py-2.5 font-semibold text-dorado hover:underline"
                          >
                            {f.linkTexto || "Entradas"}
                            <ArrowIcon className="size-4 transition-transform group-hover/link:translate-x-1" />
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-papel/80">
                Estamos preparando lo que viene. Seguinos en Instagram para
                enterarte primero.
              </p>
            )}
          </div>
          <div className="border-t border-papel/15 pt-10 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="afiche text-4xl font-black">¿Querés ser parte?</p>
            <p className="mt-3 text-papel/80">
              La compañía abre audiciones para sus nuevas creaciones. Dejanos tu
              contacto y te avisamos.
            </p>
            <Entrada
              href={whatsappLink(
                "¡Hola! Quiero que me avisen de las próximas audiciones de NNEA Danza Teatro.",
              )}
              size="sm"
              className="mt-6"
            >
              Avisarme de audiciones
            </Entrada>
          </div>
        </div>
      </div>
    </section>
  );
}
