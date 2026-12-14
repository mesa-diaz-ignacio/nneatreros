import { type Evento, formatFecha } from "@/lib/content";
import { ArrowIcon } from "./icons";
import { SmartImage } from "./smart-image";

// Qué se ve en cada foto de la pestaña Eventos que usan las páginas de la compañía. La planilla
// no tiene columna de alt: una foto que no esté acá se describe con el título y el lugar.
const ALT_FOTOS: Record<string, string> = {
  "/img/eventos/ovejas-negras-2022.jpg":
    "Un grupo de intérpretes con camisa blanca levanta a otro por el aire, bajo luz violeta, en la muestra «Ovejas Negras»",
  "/img/eventos/vestigio-luxor-2025.jpg":
    "Bailarinas de «Vestigio» agachadas en ronda, revoleando polleras amplias con volados sobre el escenario del Teatro Luxor",
  "/img/eventos/cachivache-estreno-mexico-2026.jpg":
    "Intérpretes de «Cachivache» en pleno salto, con los brazos abiertos, sobre un escenario de fondo azul en Playa del Carmen",
  "/img/eventos/cachivache-el-cubo-2026.jpg":
    "Una intérprete recostada en un sillón rojo que el resto del elenco de «Cachivache» sostiene en alto, en el Teatro El Cubo",
};

const linkClaro =
  "group -mb-2.5 inline-flex min-h-11 items-center gap-2 py-2.5 font-semibold text-caramelo hover:underline";

/**
 * Cronología de eventos de la planilla sobre fondo claro: fecha y lugar, lo que pasó y la foto.
 * La misma fila que cuenta las dos noches en la página del Martín Fierro de Oro.
 */
export function Cronologia({ eventos }: { eventos: Evento[] }) {
  return (
    <ol className="divide-y divide-cafe/15 border-y border-cafe/15">
      {eventos.map((e) => (
        <li
          key={e.id}
          className="grid gap-x-10 gap-y-6 py-10 sm:grid-cols-12 sm:items-start lg:py-12"
          data-reveal
        >
          <div className="sm:col-span-8 lg:col-span-3">
            <p className="kicker text-caramelo">{formatFecha(e)}</p>
            <p className="mt-2 text-sm text-tinta-suave">
              {[e.lugar, e.ciudad].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="sm:col-span-8 sm:col-start-1 lg:col-span-6 lg:col-start-auto">
            <h3 className="font-serif text-3xl leading-tight">{e.titulo}</h3>
            {e.descripcion && (
              <p className="mt-4 leading-relaxed text-tinta-suave">
                {e.descripcion}
              </p>
            )}
            {e.link && (
              <a
                href={e.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClaro} mt-2`}
              >
                {e.linkTexto || "Ver más"}
                <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            )}
          </div>
          {e.imagen && (
            <div className="sm:col-span-4 sm:col-start-9 sm:row-span-2 sm:row-start-1 lg:col-span-3 lg:col-start-auto lg:row-span-1 lg:row-start-auto">
              <div className="relative aspect-[4/5] w-full max-w-[18rem] overflow-hidden rounded-2xl bg-arena">
                <SmartImage
                  src={e.imagen}
                  alt={
                    ALT_FOTOS[e.imagen] ??
                    [e.titulo.replace(/[«»]/g, ""), e.lugar, e.ciudad]
                      .filter(Boolean)
                      .join(", ")
                  }
                  sizes="(min-width: 640px) 288px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
