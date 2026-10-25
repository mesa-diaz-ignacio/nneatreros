import { type Evento, formatFecha } from "@/lib/content";
import { ArrowIcon } from "../icons";
import { Timeline } from "../timeline";

export function Competencias({
  proximos,
  pasados,
}: {
  proximos: Evento[];
  pasados: Evento[];
}) {
  return (
    <section
      id="competencias"
      aria-labelledby="competencias-title"
      className="on-dark grain bg-cafe-hondo text-papel"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="kicker text-dorado">Competencias y eventos</p>
            <h2
              id="competencias-title"
              className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]"
            >
              De Morón a los{" "}
              <em className="text-dorado">grandes escenarios.</em>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-papel/80 lg:col-span-5">
            Certámenes nacionales e internacionales, televisión y estadios. Cada
            escenario es parte de la formación: nuestros grupos compiten, ganan
            y, sobre todo, aprenden a contar historias frente al público.
          </p>
        </div>

        {proximos.length > 0 && (
          <div className="mt-16" data-reveal>
            <p className="kicker text-dorado">Lo que viene</p>
            <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {proximos.map((e) => (
                <li
                  key={e.id}
                  className="flex flex-col rounded-2xl bg-dorado p-6 text-cafe-hondo"
                >
                  <p className="text-sm font-semibold">{formatFecha(e)}</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">
                    {e.titulo}
                  </p>
                  {(e.lugar || e.ciudad) && (
                    <p className="mt-2 text-sm">
                      {[e.lugar, e.ciudad].filter(Boolean).join(", ")}
                    </p>
                  )}
                  {e.descripcion && (
                    <p className="mt-3 text-[0.95rem] leading-relaxed">
                      {e.descripcion}
                    </p>
                  )}
                  {e.link && (
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      {e.linkTexto || "Más info"}
                      <ArrowIcon className="size-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-20">
          <Timeline eventos={pasados} />
        </div>
      </div>
    </section>
  );
}
