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
import { SmartImage } from "./smart-image";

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
        <div className="no-scrollbar -mx-4 -mt-1.5 mb-8 flex gap-2 overflow-x-auto px-4 py-1.5 sm:mx-0 sm:flex-wrap sm:px-0">
          {[ALL, ...categorias].map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-dorado bg-dorado text-cafe-hondo"
                    : "border-papel/25 text-papel hover:border-dorado"
                }`}
              >
                {c === ALL ? "Todo" : CATEGORIA_LABEL[c as Categoria]}
              </button>
            );
          })}
        </div>
      )}

      <ol className="relative">
        {visibles.map(({ year, items }) => (
          <li
            key={year}
            className="grid gap-6 border-t border-papel/15 py-10 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10"
          >
            <p className="display text-5xl text-dorado md:sticky md:top-28 md:self-start md:text-6xl">
              {year}
            </p>
            <ol className="grid min-w-0 grid-cols-1 items-start gap-5 sm:grid-cols-2">
              {items.map((e) => (
                <EventoCard key={e.id} evento={e} />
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
              if (expanded) rootRef.current?.scrollIntoView({ block: "start" });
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

function EventoCard({ evento: e }: { evento: Evento }) {
  const lugar = [e.lugar, e.ciudad].filter(Boolean).join(", ");
  // Si el título ya nombra la obra ("«Cachivache» en El Cubo"), no se repite abajo.
  const obra =
    e.obra && !e.titulo.toLowerCase().includes(e.obra.toLowerCase())
      ? e.obra
      : "";
  return (
    <li
      className={`flex flex-col overflow-hidden rounded-2xl bg-papel/[0.06] ring-1 ring-papel/10 ${e.destacado ? "sm:col-span-2" : ""}`}
    >
      {e.imagen && (
        <div
          className={`img-frame relative ${e.destacado ? "aspect-[16/9]" : "aspect-[4/3]"}`}
        >
          <SmartImage
            src={e.imagen}
            alt={e.titulo}
            sizes={
              e.destacado
                ? "(min-width: 768px) 60vw, 100vw"
                : "(min-width: 768px) 30vw, 100vw"
            }
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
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
        <h4
          className={`mt-3 font-serif leading-tight ${e.destacado ? "text-3xl" : "text-2xl"}`}
        >
          {e.titulo}
        </h4>
        {e.resultado && (
          <p className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-dorado px-3 py-1 text-sm font-semibold text-cafe-hondo">
            <StarIcon className="size-3.5" />
            {e.resultado}
          </p>
        )}
        {(obra || lugar) && (
          <p className="mt-3 text-sm text-papel/70">
            {obra && <span className="italic">“{obra}”</span>}
            {obra && lugar && " · "}
            {lugar}
          </p>
        )}
        {e.descripcion && (
          <p className="mt-3 text-[0.95rem] leading-relaxed text-papel/85">
            {e.descripcion}
          </p>
        )}
        {e.link && (
          <a
            href={e.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm font-semibold text-dorado hover:underline"
          >
            {e.linkTexto || "Ver más"}
            <ArrowIcon className="size-4" />
          </a>
        )}
      </div>
    </li>
  );
}
