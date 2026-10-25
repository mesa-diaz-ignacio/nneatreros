import Image from "next/image";
import { type Evento, formatFecha } from "@/lib/content";
import { IMG, type Img } from "@/lib/images";
import { instagramUrl, SITE, whatsappLink } from "@/lib/site";
import { ArrowIcon, InstagramIcon } from "../icons";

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

export function Compania({ funciones }: { funciones: Evento[] }) {
  return (
    <section
      id="compania"
      aria-labelledby="compania-title"
      className="grain bg-papel"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="kicker text-caramelo">La compañía</p>
            <h2
              id="compania-title"
              className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]"
            >
              NNEA <em className="text-caramelo">Danza Teatro</em>
            </h2>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <p className="text-lg leading-relaxed text-tinta-suave">
              Más que una compañía, NNEA es un espacio de investigación,
              creación y formación. Nació dentro del estudio y hoy lleva sus
              obras a teatros de Buenos Aires y de México.
            </p>
            <a
              href={instagramUrl(SITE.instagramCompania)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-caramelo hover:underline"
            >
              <InstagramIcon className="size-4" />@{SITE.instagramCompania}
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {OBRAS.map((o, i) => {
            const img: Img = IMG.compania[o.key];
            const big = i === 0;
            return (
              <article
                key={o.key}
                className={`group relative overflow-hidden rounded-[2rem] bg-cafe-hondo text-papel ${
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
                    className={`display mt-3 ${big ? "text-6xl sm:text-7xl" : "text-5xl"}`}
                  >
                    {o.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-papel/85">
                    {o.text}
                  </p>
                  {"quote" in o && (
                    <p className="mt-4 max-w-lg border-l-2 border-dorado pl-4 font-serif text-lg italic text-papel/90">
                      “{o.quote}”
                    </p>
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

        <div className="mt-16 grid gap-8 rounded-[2rem] bg-cafe p-7 text-papel sm:p-10 lg:grid-cols-12 lg:items-center on-dark">
          <div className="lg:col-span-7">
            <p className="kicker text-dorado">Próximas funciones</p>
            {funciones.length > 0 ? (
              <ul className="mt-5 divide-y divide-papel/15">
                {funciones.map((f) => (
                  <li
                    key={f.id}
                    className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-serif text-2xl">{f.titulo}</p>
                      <p className="mt-1 text-sm text-papel/75">
                        {[formatFecha(f), f.lugar, f.ciudad]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    {f.link && (
                      <a
                        href={f.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-dorado px-5 py-2.5 text-sm font-semibold text-cafe-hondo hover:bg-papel sm:self-auto"
                      >
                        {f.linkTexto || "Entradas"}
                        <ArrowIcon className="size-4" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-lg text-papel/85">
                Estamos preparando lo que viene. Seguinos en Instagram para
                enterarte primero.
              </p>
            )}
          </div>
          <div className="border-papel/15 lg:col-span-5 lg:border-l lg:pl-10">
            <p className="display text-3xl">¿Querés ser parte?</p>
            <p className="mt-3 text-papel/80">
              La compañía abre audiciones para sus nuevas creaciones. Dejanos tu
              contacto y te avisamos.
            </p>
            <a
              href={whatsappLink(
                "¡Hola! Quiero que me avisen de las próximas audiciones de NNEA Danza Teatro.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-dorado px-5 py-2.5 text-sm font-semibold text-dorado hover:bg-dorado hover:text-cafe-hondo"
            >
              Avisarme de audiciones
              <ArrowIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
