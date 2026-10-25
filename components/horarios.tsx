"use client";

import { useEffect, useId, useMemo, useState } from "react";
import {
  type Clase,
  DIA_LABEL,
  DIAS,
  type Dia,
  GRUPO_TODOS,
  GRUPOS,
} from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const ALL = "__all";

function claseMessage(c: Clase): string {
  const grupo = c.grupo !== GRUPO_TODOS ? ` (${c.grupo})` : "";
  const hora = c.inicio ? ` a las ${c.inicio}` : "";
  return `¡Hola! Quiero probar la clase de ${c.disciplina}${grupo} del ${DIA_LABEL[c.dia].toLowerCase()}${hora}. ¿Hay lugar?`;
}

/** "Kids · 7 a 12 años · Inicial · con Naty", sin repetir datos que la planilla carga en varias columnas. */
function claseMeta(c: Clase): string {
  const parts = [
    c.grupo !== GRUPO_TODOS ? c.grupo : "Todas las edades",
    c.edades,
    c.nivel,
  ];
  const seen = new Set<string>();
  const unique = parts.filter((p) => {
    const key = p.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (c.docente) unique.push(`con ${c.docente}`);
  return unique.join(" · ");
}

function horario(c: Clase): string {
  if (!c.inicio) return "A confirmar";
  return c.fin ? `${c.inicio} – ${c.fin}` : c.inicio;
}

export function Horarios({ clases }: { clases: Clase[] }) {
  const [grupo, setGrupo] = useState<string>(ALL);
  const [disciplina, setDisciplina] = useState<string>(ALL);
  const [hoy, setHoy] = useState<Dia | null>(null);
  const selectId = useId();

  useEffect(() => {
    // El "hoy" del estudio, no el del visitante (alguien de afuera mirando los horarios).
    const weekday = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Argentina/Buenos_Aires",
      weekday: "short",
    }).format(new Date());
    const idx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
      weekday,
    );
    if (idx >= 0) setHoy(DIAS[(idx + 6) % 7]);
  }, []);

  const grupos = useMemo(() => {
    const present = new Set(
      clases.map((c) => c.grupo).filter((g) => g !== GRUPO_TODOS),
    );
    const known = GRUPOS.filter((g) => present.has(g));
    const extra = [...present]
      .filter((g) => !(GRUPOS as readonly string[]).includes(g))
      .sort();
    return [...known, ...extra];
  }, [clases]);

  const porGrupo = useMemo(
    () =>
      grupo === ALL
        ? clases
        : clases.filter((c) => c.grupo === grupo || c.grupo === GRUPO_TODOS),
    [clases, grupo],
  );

  const disciplinas = useMemo(
    () =>
      [...new Set(porGrupo.map((c) => c.disciplina))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [porGrupo],
  );

  // Si la disciplina elegida no existe para el nuevo grupo, se vuelve a "todas".
  const disciplinaActiva =
    disciplina !== ALL && disciplinas.includes(disciplina) ? disciplina : ALL;

  const visibles = useMemo(
    () =>
      disciplinaActiva === ALL
        ? porGrupo
        : porGrupo.filter((c) => c.disciplina === disciplinaActiva),
    [porGrupo, disciplinaActiva],
  );

  const porDia = useMemo(() => {
    const map = new Map<Dia, Clase[]>();
    for (const c of visibles) map.set(c.dia, [...(map.get(c.dia) ?? []), c]);
    return DIAS.filter((d) => map.has(d)).map(
      (d) => [d, map.get(d) ?? []] as const,
    );
  }, [visibles]);

  const hayAConfirmar = visibles.some((c) => !c.confirmado || !c.inicio);

  if (clases.length === 0) {
    return (
      <EmptyState text="Estamos armando la grilla de este año. Escribinos y te pasamos los horarios." />
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-cafe/15 py-5 lg:flex-row lg:items-center lg:justify-between">
        <fieldset className="min-w-0">
          <legend className="kicker mb-3 text-caramelo">¿Para quién?</legend>
          <div className="no-scrollbar -mx-4 -my-1.5 flex gap-2 overflow-x-auto px-4 py-1.5 sm:mx-0 sm:flex-wrap sm:px-0">
            {[ALL, ...grupos].map((g) => {
              const active = grupo === g;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGrupo(g)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-cafe bg-cafe text-papel"
                      : "border-cafe/25 text-tinta hover:border-cafe hover:bg-cafe/5"
                  }`}
                >
                  {g === ALL ? "Todas las edades" : g}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="flex flex-col gap-2 lg:min-w-64">
          <label htmlFor={selectId} className="kicker text-caramelo">
            Disciplina
          </label>
          <select
            id={selectId}
            value={disciplinaActiva}
            onChange={(e) => setDisciplina(e.target.value)}
            className="w-full appearance-none rounded-full border border-cafe/25 bg-papel bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat px-4 py-2.5 pr-10 text-sm"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23432818' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value={ALL}>Todas ({disciplinas.length})</option>
            {disciplinas.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "clase" : "clases"} con este
        filtro
      </p>

      {porDia.length === 0 ? (
        <EmptyState text="No hay clases con ese filtro todavía. Escribinos y te contamos qué opciones hay." />
      ) : (
        <div className="divide-y divide-cafe/15">
          {porDia.map(([dia, items]) => (
            <section
              key={dia}
              aria-labelledby={`dia-${dia}`}
              className="grid gap-4 py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
            >
              <h3
                id={`dia-${dia}`}
                className="display flex items-baseline gap-3 text-3xl md:block"
              >
                {DIA_LABEL[dia]}
                {hoy === dia && (
                  <span className="kicker rounded-full bg-dorado/25 px-2.5 py-1 align-middle text-[0.65rem] text-cafe md:mt-3 md:inline-block">
                    Hoy
                  </span>
                )}
              </h3>
              <ul className="grid grid-cols-1 gap-3">
                {items.map((c) => (
                  <li
                    key={c.id}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-2xl bg-papel p-4 ring-1 ring-cafe/10 transition-shadow hover:ring-cafe/30 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:p-5"
                  >
                    <p className="col-span-2 font-semibold text-caramelo tabular-nums sm:col-span-1">
                      {horario(c)}
                    </p>
                    <div className="min-w-0">
                      <p className="font-serif text-xl leading-tight">
                        {c.disciplina}
                      </p>
                      <p className="mt-1 text-sm text-tinta-suave">
                        {claseMeta(c)}
                      </p>
                      {!c.confirmado && (
                        <p className="mt-2 inline-block rounded-full bg-arena px-2.5 py-0.5 text-xs text-tinta-suave">
                          Horario a confirmar
                        </p>
                      )}
                    </div>
                    <a
                      href={whatsappLink(claseMessage(c))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-11 items-center justify-center gap-2 self-center rounded-full bg-cafe text-sm font-semibold text-papel transition-colors hover:bg-caramelo sm:size-auto sm:px-4 sm:py-2.5"
                    >
                      <WhatsAppIcon className="size-4" />
                      <span className="sr-only sm:not-sr-only">Probar</span>
                      <span className="sr-only">
                        {" "}
                        {c.disciplina} del {DIA_LABEL[c.dia]} por WhatsApp
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {hayAConfirmar && (
        <p className="mt-2 text-sm text-tinta-suave">
          Algunos horarios pueden cambiar durante el año. Confirmalos por
          WhatsApp antes de venir.
        </p>
      )}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-3xl bg-arena/60 p-8 text-center">
      <p className="mx-auto max-w-md text-lg">{text}</p>
      <a
        href={whatsappLink(
          "¡Hola! Quiero consultar por los horarios de las clases.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-cafe px-5 py-3 font-semibold text-papel hover:bg-caramelo"
      >
        <WhatsAppIcon className="size-4" />
        Consultar horarios
      </a>
    </div>
  );
}
