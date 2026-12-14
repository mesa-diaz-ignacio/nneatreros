import Link from "next/link";
import { ArrowIcon } from "./icons";

export type FilaEnlace = {
  href: string;
  titulo: string;
  texto: string;
  /** Dato corto debajo del texto ("4 clases · Kids · Teens"). */
  meta?: string;
};

/** Lista de lectura de links internos: una fila por destino, separadas por filetes, sin cajas. */
export function FilasEnlace({ filas }: { filas: FilaEnlace[] }) {
  return (
    <ul className="divide-y divide-cafe/15 border-y border-cafe/15">
      {filas.map((f) => (
        <li key={f.href}>
          <Link
            href={f.href}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-2 py-6 sm:grid-cols-12 sm:gap-x-10"
          >
            <span className="font-serif text-2xl leading-tight transition-colors group-hover:text-caramelo sm:col-span-4">
              {f.titulo}
            </span>
            <ArrowIcon className="size-4 shrink-0 text-caramelo transition-transform group-hover:translate-x-1 sm:order-last sm:col-span-1 sm:justify-self-end" />
            <span className="col-span-2 leading-relaxed text-tinta-suave sm:col-span-7">
              {f.texto}
              {f.meta && (
                <span className="mt-2 block text-sm text-tinta-suave">
                  {f.meta}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
