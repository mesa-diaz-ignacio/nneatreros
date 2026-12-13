"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "./smooth-scroll";

type Capitulo = { year: string; title: string; text: string };

// Mismo breakpoint que `lg:` de Tailwind; con movimiento reducido queda la grilla.
const HORIZONTAL_MQ =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Lo que tapa el header fijo (igual que `scroll-padding-top`). */
const OFFSET_HEADER = 80;

/**
 * Línea de tiempo de la historia. En desktop la sección queda fija y el scroll
 * vertical la recorre de izquierda a derecha; en mobile es una grilla común.
 * El modo horizontal lo enciende el JS (`data-horizontal` en el contenedor) recién
 * cuando mide el recorrido y le da la altura: sin JS, o hasta que hidrata, queda la
 * grilla y ningún capítulo queda recortado.
 */
export function Capitulos({ items }: { items: Capitulo[] }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    const head = headRef.current;
    if (!outer || !track || !bar || !head) return;
    const sticky = head.parentElement as HTMLElement;
    const mq = window.matchMedia(HORIZONTAL_MQ);
    let dist = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!dist) return;
      // Con el alto real del sticky (100svh) y no innerHeight, que en Safari crece al ocultarse la barra.
      const scrollable = outer.offsetHeight - sticky.offsetHeight;
      const progress = Math.min(
        1,
        Math.max(0, -outer.getBoundingClientRect().top / scrollable),
      );
      track.style.transform = `translate3d(${-progress * dist}px, 0, 0)`;
      bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const apagar = () => {
      outer.removeAttribute("data-horizontal");
      outer.style.height = "";
      outer.style.marginTop = "";
      outer.style.marginBottom = "";
      track.style.transform = "";
    };
    const measure = () => {
      const antes = dist;
      // Si se pasa a vertical (p. ej. al rotar el iPad) a mitad del recorrido, la página se
      // acorta miles de px: se lo devuelve al inicio del bloque en vez de dejarlo en otra sección.
      const r = outer.getBoundingClientRect();
      const adentro = antes > 0 && r.top < 0 && r.bottom > 0;
      const last = track.lastElementChild as HTMLElement | null;
      if (!mq.matches || !last) {
        dist = 0;
      } else {
        // Se enciende el modo horizontal para medir con el layout de la cinta.
        outer.setAttribute("data-horizontal", "");
        // Hasta que el último capítulo termine donde termina el contenedor de la página.
        const pad = Number.parseFloat(getComputedStyle(track).paddingRight);
        dist = Math.max(
          0,
          last.offsetLeft + last.offsetWidth - (track.clientWidth - pad),
        );
      }
      if (!dist) {
        apagar();
      } else {
        // Aire que deja el centrado vertical arriba del encabezado (y el mismo abajo): se
        // descuenta de los márgenes para que la cinta no quede lejos de lo que la rodea.
        const lead =
          head.offsetTop -
          Number.parseFloat(getComputedStyle(sticky).paddingTop);
        outer.style.height = `calc(100svh + ${dist}px)`;
        outer.style.marginTop = `calc(2rem - ${lead}px)`;
        outer.style.marginBottom = `${-lead}px`;
      }
      update();
      if (adentro && !dist) {
        const lenis = getLenis();
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(outer, {
            offset: -OFFSET_HEADER,
            immediate: true,
            force: true,
          });
        } else {
          window.scrollTo({
            top:
              window.scrollY +
              outer.getBoundingClientRect().top -
              OFFSET_HEADER,
            behavior: "instant",
          });
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(outer);
    mq.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      apagar();
    };
  }, []);

  return (
    <div ref={outerRef} className="group mt-24 lg:mt-32">
      <div className="group-data-[horizontal]:pointer-events-none group-data-[horizontal]:sticky group-data-[horizontal]:top-0 group-data-[horizontal]:flex group-data-[horizontal]:h-svh group-data-[horizontal]:flex-col group-data-[horizontal]:justify-center group-data-[horizontal]:overflow-clip group-data-[horizontal]:pt-20">
        <div
          ref={headRef}
          aria-hidden="true"
          className="mx-auto mb-14 hidden w-full max-w-7xl items-center gap-6 px-10 group-data-[horizontal]:flex"
        >
          <p className="kicker text-caramelo">El camino</p>
          <div className="h-px flex-1 bg-cafe/15">
            <div
              ref={barRef}
              className="h-full origin-left bg-caramelo"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p className="kicker text-tinta-suave">
            {items[0]?.year}–{items.at(-1)?.year}
          </p>
        </div>
        <ol
          ref={trackRef}
          className="mx-auto grid max-w-7xl gap-x-10 gap-y-12 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10 group-data-[horizontal]:flex group-data-[horizontal]:w-full group-data-[horizontal]:max-w-none group-data-[horizontal]:gap-14 group-data-[horizontal]:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] group-data-[horizontal]:will-change-transform"
        >
          {items.map((c, i) => (
            <li
              // El año solo no alcanza: puede haber dos capítulos en un mismo año.
              key={`${c.year}-${c.title}`}
              className="border-t border-cafe/20 pt-5 group-data-[horizontal]:w-[clamp(20rem,27vw,25rem)] group-data-[horizontal]:shrink-0"
              data-reveal
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              <p className="afiche text-6xl font-black text-caramelo group-data-[horizontal]:text-8xl">
                {c.year}
              </p>
              <h3 className="mt-3 font-serif text-xl group-data-[horizontal]:mt-5 group-data-[horizontal]:text-2xl">
                {c.title}
              </h3>
              <p className="mt-2 leading-relaxed text-tinta-suave group-data-[horizontal]:mt-3 group-data-[horizontal]:text-lg">
                {c.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
