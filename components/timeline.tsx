"use client";

import { useMemo, useRef, useState } from "react";
import {
  CATEGORIA_LABEL,
  type Categoria,
  type Evento,
  formatFecha,
  yearOf,
} from "@/lib/content";
import { ArrowIcon, StarIcon } from "./icons";
import { Segmented } from "./segmented";
import { SmartImage } from "./smart-image";
import { getLenis } from "./smooth-scroll";

const ALL = "__all";
const INITIAL_YEARS = 4;

export function Timeline({ eventos }: { eventos: Evento[] }) {
  const [cat, setCat] = useState<string>(ALL);
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const categorias = useMemo(() => {
    const present = new Set(eventos.map((e) => e.categoria));
    return (Object.keys(CATEGORIA_LABEL) as Categoria[]).filter((c) =>
      present.has(c),
    );
  }, [eventos]);

  const filtrados =
    cat === ALL ? eventos : eventos.filter((e) => e.categoria === cat);

  const porAnio = useMemo(() => {
    // Map: un solo grupo por año aunque los eventos lleguen desordenados (keys únicas).
    const groups = new Map<string, Evento[]>();
    for (const e of filtrados) {
      const year = yearOf(e) || "Otros";
      groups.set(year, [...(groups.get(year) ?? []), e]);
    }
    return [...groups].map(([year, items]) => ({ year, items }));
  }, [filtrados]);

  const visibles = expanded ? porAnio : porAnio.slice(0, INITIAL_YEARS);

  if (eventos.length === 0) return null;

  return (
    <div ref={rootRef} className="scroll-mt-24">
      {categorias.length > 1 && (
        <fieldset className="mb-8 min-w-0">
          <legend className="sr-only">Filtrar por tipo</legend>
          <Segmented
            tono="oscuro"
            opciones={[ALL, ...categorias].map((c) => ({
              value: c,
              label: c === ALL ? "Todo" : CATEGORIA_LABEL[c as Categoria],
            }))}
            value={cat}
            onChange={setCat}
          />
        </fieldset>
      )}

      <ol className="relative">
        {visibles.map(({ year, items }) => (
          <li
            key={year}
            className="grid gap-6 border-t border-papel/15 py-10 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10"
          >
            <p className="afiche text-6xl font-black text-dorado md:sticky md:top-28 md:self-start md:text-7xl">
              {year}
            </p>
            <ol className="min-w-0 divide-y divide-papel/10">
              {items.map((e) => (
                <EventoFila key={e.id} evento={e} />
              ))}
            </ol>
          </li>
        ))}
      </ol>

      {porAnio.length > INITIAL_YEARS && (
        <div className="border-t border-papel/15 pt-8 text-center">
          <button
            type="button"
            onClick={() => {
              // Al colapsar, la página se acorta miles de px: sin esto el usuario cae en el footer.
              // Con Lenis el salto va por Lenis: si no, su inercia (trackpad) lo vuelve a mover.
              const root = rootRef.current;
              if (expanded && root) {
                const lenis = getLenis();
                if (lenis)
                  lenis.scrollTo(root, {
                    offset: -96,
                    immediate: true,
                    force: true,
                  });
                else root.scrollIntoView({ block: "start" });
              }
              setExpanded(!expanded);
            }}
            aria-expanded={expanded}
            className="rounded-full border border-dorado px-6 py-3 font-semibold text-dorado transition-colors hover:bg-dorado hover:text-cafe-hondo"
          >
            {expanded
              ? "Ver menos"
              : `Ver toda la trayectoria (${porAnio.length - INITIAL_YEARS} años más)`}
          </button>
        </div>
      )}
    </div>
  );
}

/** Una línea del programa: rótulo y fecha, el título, el logro y, si hay, la foto al costado. */
function EventoFila({ evento: e }: { evento: Evento }) {
  const lugar = [e.lugar, e.ciudad].filter(Boolean).join(", ");
  // Si el título ya nombra la obra ("«Cachivache» en El Cubo"), no se repite abajo.
  const obra =
    e.obra && !e.titulo.toLowerCase().includes(e.obra.toLowerCase())
      ? e.obra
      : "";
  return (
    <li className="grid gap-5 py-6 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_11rem] sm:gap-8">
      <div className="min-w-0">
        <p className="kicker flex flex-wrap items-center gap-x-3 gap-y-1 text-dorado">
          <span>{CATEGORIA_LABEL[e.categoria]}</span>
          {formatFecha(e, false) && (
            <>
              <span aria-hidden="true" className="text-papel/30">
                /
              </span>
              <span className="text-papel/70">{formatFecha(e, false)}</span>
            </>
          )}
        </p>
        <h3
          className={`mt-3 font-serif leading-tight ${e.destacado ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          {e.titulo}
        </h3>
        {e.resultado && (
          <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-dorado">
            <StarIcon className="size-3.5" />
            {e.resultado}
          </p>
        )}
        {(obra || lugar) && (
          <p className="mt-2 text-sm text-papel/70">
            {obra && <span className="italic">“{obra}”</span>}
            {obra && lugar && " · "}
            {lugar}
          </p>
        )}
        {e.descripcion && (
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-papel/85">
            {e.descripcion}
          </p>
        )}
        {e.link && (
          // Objetivo de 44px sin mover el texto: el alto extra se reparte arriba (en lugar del
          // mt-3) y abajo (-mb-3).
          <a
            href={e.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group -mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-dorado hover:underline"
          >
            {e.linkTexto || "Ver más"}
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        )}
      </div>
      {e.imagen && (
        <div className="img-frame muescas relative aspect-[16/9] overflow-hidden sm:aspect-[4/3]">
          <SmartImage
            src={e.imagen}
            alt={e.titulo}
            sizes="(min-width: 640px) 11rem, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </li>
  );
}
