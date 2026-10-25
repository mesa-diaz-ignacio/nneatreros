"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./icons";

export type Nota = {
  medio: string;
  titulo: string;
  fecha: string;
  url: string;
  /** Foto de la obra o del momento del que habla la nota. Decorativa: el titular ya lo cuenta. */
  img: string;
};

// La preview solo existe con mouse real y pantalla ancha; en touch cada fila lleva su miniatura.
const PREVIEW_MQ = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

/**
 * Índice de notas como el sumario de una revista. Con mouse, la foto de la nota sigue al cursor
 * con un poco de inercia y el resto de las filas se apaga.
 */
export function IndicePrensa({ notas }: { notas: Nota[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState<number | null>(null);
  // Con teclado se apagan las otras filas, pero la preview flotante es solo para el cursor.
  const [conPuntero, setConPuntero] = useState(false);
  const activaRef = useRef(false);
  useEffect(() => {
    activaRef.current = actual !== null && conPuntero;
  }, [actual, conPuntero]);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const mq = window.matchMedia(PREVIEW_MQ);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    // Último lugar del cursor en la ventana: al scrollear sin mover el mouse la lista se corre
    // debajo de él, y la foto (y la fila encendida) tienen que seguir lo que queda debajo.
    const cursor = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      const k = reduce.matches ? 1 : 0.16;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      preview.style.translate = `${pos.x.toFixed(1)}px ${pos.y.toFixed(1)}px`;
      raf =
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.5
          ? requestAnimationFrame(tick)
          : 0;
    };
    const apuntar = () => {
      const r = list.getBoundingClientRect();
      target.x = cursor.x - r.left;
      target.y = cursor.y - r.top;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (!mq.matches) return;
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      apuntar();
    };
    let scrollRaf = 0;
    const alScrollear = () => {
      scrollRaf = 0;
      if (!activaRef.current || !mq.matches) return;
      apuntar();
      const fila = document
        .elementFromPoint(cursor.x, cursor.y)
        ?.closest<HTMLElement>("[data-nota]");
      if (fila && list.contains(fila)) setActual(Number(fila.dataset.nota));
      else {
        setActual(null);
        setConPuntero(false);
      }
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(alScrollear);
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Arranca donde entra el cursor, sin viajar desde la esquina.
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      const r = list.getBoundingClientRect();
      pos.x = target.x = e.clientX - r.left;
      pos.y = target.y = e.clientY - r.top;
      preview.style.translate = `${pos.x}px ${pos.y}px`;
    };
    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerenter", onEnter);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(scrollRaf);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative">
      <ol
        ref={listRef}
        onPointerLeave={() => {
          setActual(null);
          setConPuntero(false);
        }}
        className="relative border-t border-cafe/15"
      >
        {notas.map((n, i) => (
          <li
            key={n.url}
            className={`border-b border-cafe/15 transition-opacity duration-300 ${
              actual !== null && actual !== i ? "lg:opacity-35" : ""
            }`}
          >
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              data-nota={i}
              onPointerEnter={(e) => {
                // Con el dedo no: prendería la preview un instante y apagaría las otras filas.
                // Y solo donde existe la preview: nunca se apagan filas sin foto que las explique.
                if (
                  e.pointerType !== "mouse" ||
                  !window.matchMedia(PREVIEW_MQ).matches
                )
                  return;
                setActual(i);
                setConPuntero(true);
              }}
              // Solo foco de teclado: el foco que deja un toque en Android no apaga las filas.
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setActual(i);
              }}
              onBlur={() => setActual(null)}
              className="group grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-x-5 gap-y-2 py-6 sm:grid-cols-[minmax(0,1fr)_7rem] lg:grid-cols-[3rem_11rem_minmax(0,1fr)_9rem] lg:gap-x-8 lg:py-8"
            >
              <span className="kicker hidden text-tinta-suave tabular-nums lg:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="kicker col-start-1 text-caramelo lg:col-start-auto">
                {n.medio}
                <span className="font-medium text-tinta-suave lg:hidden">
                  {" "}
                  · {n.fecha}
                </span>
              </span>
              <span className="col-start-1 font-serif text-[1.35rem] leading-snug text-balance transition-[translate,color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:text-caramelo sm:text-2xl lg:col-start-auto lg:text-[1.85rem] lg:group-hover:translate-x-3">
                {n.titulo}
              </span>
              <span className="hidden items-center justify-end gap-2 text-sm text-tinta-suave lg:flex">
                {n.fecha}
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              {/* Miniatura donde no hay cursor que siga (incluido el iPad apaisado): se oculta con la misma condición que PREVIEW_MQ. */}
              <span
                aria-hidden="true"
                className="muescas relative col-start-2 row-span-2 row-start-1 aspect-[4/5] overflow-hidden bg-arena [--corte:8px] lg:col-start-5 lg:row-span-1 lg:w-[7rem] [@media(hover:hover)_and_(pointer:fine)]:lg:hidden"
              >
                <Image
                  src={n.img}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover saturate-[0.85] sepia-[0.12]"
                />
              </span>
            </a>
          </li>
        ))}
      </ol>

      {/* Una sola preview para toda la lista: se mueve con el cursor y cambia de foto. */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 hidden [@media(hover:hover)_and_(pointer:fine)]:lg:block"
      >
        <div
          className={`muescas relative -mt-36 -ml-28 aspect-[4/5] w-56 overflow-hidden bg-arena transition-[opacity,scale,rotate] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] [--corte:12px] ${
            actual !== null && conPuntero
              ? "scale-100 -rotate-3 opacity-100"
              : "scale-90 rotate-0 opacity-0"
          }`}
        >
          {notas.map((n, i) => (
            <Image
              key={n.url}
              src={n.img}
              alt=""
              fill
              sizes="224px"
              className={`object-cover transition-opacity duration-300 ${
                actual === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Los nombres de los medios en una cinta de afiche que avanza solo mientras se scrollea
 * (no se mueve sola, así que no necesita botón de pausa). Decorativa: la lista ya los nombra.
 */
export function CintaMedios({ medios }: { medios: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const track = el?.firstElementChild as HTMLElement | null;
    if (!el || !track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Recorrido libre solo en pantalla ancha con mouse o trackpad; con el dedo (iPad apaisado
    // incluido) iría más rápido que el scroll, así que lleva el tope.
    const ancho = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce.matches) {
        track.style.translate = "";
        return;
      }
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      const t = Math.min(1, Math.max(0, p));
      // En desktop recorre un tercio de la cinta mientras la franja cruza la pantalla. Con el dedo
      // eso iría más rápido que el scroll: avanza la mitad de lo scrolleado, sin pasar del tercio.
      const tercio = track.scrollWidth / 3;
      const recorrido = ancho.matches
        ? tercio
        : Math.min(tercio, 0.5 * (window.innerHeight + r.height));
      track.style.translate = `${-t * recorrido}px 0`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    ancho.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ancho.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Tres vueltas para que nunca se vea el final de la cinta.
  const vueltas = [0, 1, 2].flatMap((v) => medios.map((m) => `${v}-${m}`));

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-y border-cafe/15 py-5"
    >
      <div className="flex w-max gap-10 whitespace-nowrap will-change-transform">
        {vueltas.map((k) => (
          <span
            key={k}
            className="afiche flex items-center gap-10 text-[clamp(2.5rem,6vw,5rem)] font-black text-cafe/85"
          >
            {k.slice(k.indexOf("-") + 1)}
            <span className="text-[0.5em] text-dorado">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
