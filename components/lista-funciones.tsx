import { type Evento, formatFecha, MESES } from "@/lib/content";
import { ArrowIcon } from "./icons";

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

/**
 * Las funciones que vienen, sobre un panel oscuro: fecha en afiche dorado, obra, sala y link.
 * La usan la sección Compañía de la home y la página de la compañía.
 */
export function ListaFunciones({ funciones }: { funciones: Evento[] }) {
  return (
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
  );
}
