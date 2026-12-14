"use client";

import {
  type CSSProperties,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type Clase,
  DIA_LABEL,
  DIAS,
  type Dia,
  GRUPO_TODOS,
  GRUPOS,
} from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Desplegable } from "./desplegable";
import { Entrada } from "./entrada";
import { Segmented } from "./segmented";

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

export function Horarios({
  clases,
  sinDisciplina = false,
}: {
  clases: Clase[];
  /** Oculta el desplegable de disciplina: para las páginas que ya muestran una sola. */
  sinDisciplina?: boolean;
}) {
  const [grupo, setGrupo] = useState<string>(ALL);
  const [disciplina, setDisciplina] = useState<string>(ALL);
  const [hoy, setHoy] = useState<Dia | null>(null);
  const [dia, setDia] = useState<Dia | null>(null);
  const selectId = useId();
  const tabsRef = useRef<HTMLFieldSetElement>(null);
  const [marca, setMarca] = useState<{ x: number; w: number } | null>(null);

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

  // Los días salen de la grilla completa para que las pestañas no salten al filtrar.
  const dias = useMemo(
    () => DIAS.filter((d) => clases.some((c) => c.dia === d)),
    [clases],
  );

  const conteo = useMemo(() => {
    const map = new Map<Dia, number>();
    for (const c of visibles) map.set(c.dia, (map.get(c.dia) ?? 0) + 1);
    return map;
  }, [visibles]);

  // Arranca en hoy; si el día elegido se queda sin clases con el filtro, salta al primero que tenga.
  const preferido = dia ?? hoy;
  const diaActivo =
    preferido && conteo.has(preferido)
      ? preferido
      : (dias.find((d) => conteo.has(d)) ?? null);

  const porDia = useMemo(() => {
    const map = new Map<Dia, Clase[]>();
    for (const c of visibles) map.set(c.dia, [...(map.get(c.dia) ?? []), c]);
    return map;
  }, [visibles]);

  const delDia = (diaActivo && porDia.get(diaActivo)) || [];

  const hayAConfirmar = delDia.some((c) => !c.confirmado || !c.inicio);

  // Hasta que se elige un día a mano no hay animación: ni en la primera medida ni al pasar a hoy.
  const animar = dia !== null;

  // El subrayado del día activo se mide del botón real, así sigue al día aunque la fila scrollee.
  useEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs || !diaActivo) return;
    const btn = tabs.querySelector<HTMLElement>(`[data-dia="${diaActivo}"]`);
    if (!btn) return;
    const borde = Number.parseFloat(getComputedStyle(tabs).paddingLeft);
    const medir = () => {
      setMarca({ x: btn.offsetLeft, w: btn.offsetWidth });
      // En mobile la fila scrollea: trae el día activo a la vista sin mover la ventana.
      const desde = btn.offsetLeft - borde;
      const hasta = btn.offsetLeft + btn.offsetWidth + borde - tabs.clientWidth;
      if (tabs.scrollLeft > desde || tabs.scrollLeft < hasta) {
        tabs.scrollTo({
          left: tabs.scrollLeft > desde ? desde : hasta,
          behavior: animar ? "smooth" : "instant",
        });
      }
    };
    medir();
    // Las fuentes web y el conteo de clases cambian el ancho de los botones después de medir.
    const ro = new ResizeObserver(medir);
    ro.observe(tabs);
    for (const el of tabs.querySelectorAll("[data-dia]")) ro.observe(el);
    return () => ro.disconnect();
  }, [diaActivo, animar]);

  if (clases.length === 0) {
    return (
      <EmptyState text="Estamos armando la grilla de este año. Escribinos y te pasamos los horarios." />
    );
  }

  return (
    <div>
      <div
        className={`flex flex-col gap-4 border-y border-cafe/15 py-5 lg:flex-row lg:items-end lg:justify-between ${
          grupos.length === 0 && sinDisciplina ? "hidden" : ""
        }`}
      >
        {/* Sin grupos propios (p. ej. una disciplina para todas las edades) no hay nada que filtrar. */}
        {grupos.length > 0 && (
          <fieldset className="min-w-0">
            <legend className="kicker mb-3 text-caramelo">¿Para quién?</legend>
            <Segmented
              opciones={[ALL, ...grupos].map((g) => ({
                value: g,
                label: g === ALL ? "Todas las edades" : g,
              }))}
              value={grupo}
              onChange={setGrupo}
            />
          </fieldset>
        )}
        {!sinDisciplina && (
          <div className="flex flex-col gap-3 lg:w-72 lg:shrink-0">
            <label
              id={`${selectId}-label`}
              htmlFor={selectId}
              className="kicker text-caramelo"
            >
              Disciplina
            </label>
            <Desplegable
              id={selectId}
              labelId={`${selectId}-label`}
              opciones={[
                { value: ALL, label: `Todas (${disciplinas.length})` },
                ...disciplinas.map((d) => ({ value: d, label: d })),
              ]}
              value={disciplinaActiva}
              onChange={setDisciplina}
            />
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "clase" : "clases"} con este
        filtro
      </p>

      {diaActivo === null ? (
        <EmptyState text="No hay clases con ese filtro todavía. Escribinos y te contamos qué opciones hay." />
      ) : (
        <div className="mt-10">
          <fieldset
            ref={tabsRef}
            className="no-scrollbar relative -mx-4 flex min-w-0 overflow-x-auto border-b border-cafe/15 px-4 sm:mx-0 sm:px-0"
          >
            <legend className="sr-only">Día de la semana</legend>
            {dias.map((d) => {
              const n = conteo.get(d) ?? 0;
              const active = d === diaActivo;
              return (
                <button
                  key={d}
                  type="button"
                  data-dia={d}
                  aria-pressed={active}
                  disabled={n === 0}
                  onClick={() => setDia(d)}
                  className={`group relative flex min-h-11 shrink-0 flex-col items-start px-3 pt-1 pb-4 text-left transition-colors first:pl-0 sm:flex-1 sm:px-4 sm:first:pl-0 ${
                    active
                      ? "text-tinta"
                      : "text-tinta/55 hover:text-tinta disabled:text-tinta/25"
                  }`}
                >
                  <span className="flex items-start gap-1">
                    <span className="afiche text-[clamp(2.4rem,4.6vw,3.75rem)] font-black whitespace-nowrap xl:text-[2.9rem]">
                      <span className="xl:hidden">
                        {DIA_LABEL[d].slice(0, 3)}
                      </span>
                      <span className="hidden xl:inline">{DIA_LABEL[d]}</span>
                    </span>
                    <span className="text-xs font-semibold tabular-nums">
                      {n}
                      <span className="sr-only">
                        {n === 1 ? " clase" : " clases"}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`kicker mt-1.5 text-[0.62rem] ${hoy === d ? "text-caramelo" : "invisible"}`}
                  >
                    Hoy
                  </span>
                </button>
              );
            })}
            {marca && (
              <span
                aria-hidden="true"
                className="subrayado absolute bottom-0 left-0 h-[3px] bg-caramelo"
                style={{
                  translate: `${marca.x}px 0`,
                  width: marca.w,
                  transition: animar ? undefined : "none",
                }}
              />
            )}
          </fieldset>

          {/* Todos los días van en el HTML (los buscadores no tocan las pestañas): el activo se ve y
              los demás quedan con `hidden`. Los días sin clases con el filtro elegido no se pintan. */}
          {dias.map((d) => {
            const lista = d === diaActivo ? delDia : porDia.get(d);
            if (!lista?.length) return null;
            const activo = d === diaActivo;
            return (
              <section
                key={d}
                hidden={!activo}
                aria-labelledby={`${selectId}-dia-${d}`}
                className="mt-8"
              >
                <h4
                  id={`${selectId}-dia-${d}`}
                  className="kicker text-tinta-suave"
                >
                  {DIA_LABEL[d]}
                  {hoy === d && " (hoy)"} / {lista.length}{" "}
                  {lista.length === 1 ? "clase" : "clases"}
                </h4>
                <ul
                  // La key reinicia la entrada escalonada de las filas en cada cambio de filtro;
                  // al cambiar de día la reinicia la clase fila-entra, que solo lleva el día visible.
                  key={`${grupo}-${disciplinaActiva}`}
                  className="mt-3 divide-y divide-cafe/15 border-y border-cafe/15"
                >
                  {lista.map((c, i) => (
                    <li
                      key={c.id}
                      className={`${activo ? "fila-entra " : ""}group grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-x-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:gap-x-8 sm:py-6`}
                      style={{ "--i": i } as CSSProperties}
                    >
                      <p className="tabular-nums">
                        <span className="afiche block text-[clamp(2.1rem,4vw,3.25rem)] font-black text-caramelo">
                          {c.inicio || "—"}
                        </span>
                        <span className="mt-1 block text-xs text-tinta-suave">
                          {!c.inicio
                            ? "Hora a confirmar"
                            : c.fin
                              ? `hasta ${c.fin}`
                              : null}
                          {c.inicio && !c.confirmado && (
                            <span className="block">a confirmar</span>
                          )}
                        </span>
                      </p>
                      <div className="min-w-0">
                        <p className="font-serif text-lg leading-snug text-balance transition-colors group-hover:text-caramelo sm:text-2xl">
                          {c.disciplina}
                        </p>
                        <p className="mt-1 text-sm text-tinta-suave">
                          {claseMeta(c)}
                        </p>
                      </div>
                      {/* El mismo CTA que la navbar; en mobile baja debajo del nombre de la clase.
                          Los data-* van al evento `contactar` de GA4 (components/aviso-cookies.tsx). */}
                      <Entrada
                        href={whatsappLink(claseMessage(c))}
                        size="sm"
                        tono="cafe"
                        className="col-start-2 mt-4 justify-self-start sm:col-start-auto sm:mt-0"
                        data-disciplina={c.disciplina}
                        data-grupo={c.grupo}
                        data-dia={DIA_LABEL[c.dia]}
                      >
                        Contactanos
                        <span className="sr-only">
                          {" "}
                          por {c.disciplina} del {DIA_LABEL[c.dia]}
                        </span>
                      </Entrada>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {hayAConfirmar && (
        <p className="mt-4 text-sm text-tinta-suave">
          Algunos horarios pueden cambiar durante el año. Confirmalos por
          WhatsApp antes de venir.
        </p>
      )}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl bg-arena/60 p-8 text-center">
      <p className="mx-auto max-w-md text-lg">{text}</p>
      <Entrada
        href={whatsappLink(
          "¡Hola! Quiero consultar por los horarios de las clases.",
        )}
        size="sm"
        tono="cafe"
        className="mt-5"
      >
        Consultar horarios
      </Entrada>
    </div>
  );
}
