"use client";

import Image from "next/image";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import type { FotoAlbum } from "@/lib/images";

// Mismo breakpoint que `lg:` de Tailwind; con movimiento reducido las fotos quedan quietas.
const PARALLAX_MQ =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/*
  Lugar de cada polaroid en desktop, en el mismo orden que el álbum: hacen un arco que arranca
  arriba a la izquierda y cruza por arriba del titular hasta la esquina derecha; abajo, a los
  costados del texto, Got Talent (la más grande) y Compañía NNEA. El texto va más abajo
  (lg:pt-[13rem]), así las fotos lo rodean sin pisarlo.
  `giro`: inclinación en reposo. `speed`: cuántos px se corre en todo el recorrido del scroll.
*/
const LUGARES = [
  {
    className: "lg:top-[3%] lg:left-[-1.5%] lg:w-[17%]",
    giro: -10,
    speed: -40,
  },
  { className: "lg:top-[11%] lg:left-[15%] lg:w-[16%]", giro: 12, speed: -20 },
  { className: "lg:top-[2%] lg:left-[33%] lg:w-[14%]", giro: -5, speed: -50 },
  { className: "lg:top-[5%] lg:left-[50%] lg:w-[12.5%]", giro: 6, speed: -30 },
  // Got Talent 2023: la más grande, abajo a la izquierda, espejando a la última.
  { className: "lg:top-[60%] lg:left-[1%] lg:w-[19%]", giro: -4, speed: 50 },
  { className: "lg:top-[2%] lg:left-[67%] lg:w-[12%]", giro: -7, speed: -45 },
  { className: "lg:top-[6%] lg:left-[83%] lg:w-[13%]", giro: 8, speed: -20 },
  { className: "lg:top-[57%] lg:left-[80%] lg:w-[15%]", giro: -6, speed: 40 },
];

/**
 * Titular centrado con las fotos de la familia como polaroids alrededor. Al entrar en pantalla
 * suben una tras otra desde abajo hasta su lugar, y después se escribe el titular. En mobile el
 * texto va primero y las fotos en una tira horizontal.
 */
export function Album({
  fotos,
  children,
}: {
  fotos: FotoAlbum[];
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        root.dataset.visto = "";
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(root);

    const items = [...root.querySelectorAll<HTMLElement>("[data-speed]")];
    const mq = window.matchMedia(PARALLAX_MQ);
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!mq.matches) {
        for (const el of items) el.style.translate = "";
        return;
      }
      // 0 cuando el bloque asoma por abajo, 1 cuando sale por arriba; centrado en 0.
      const r = root.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      const t = Math.min(1, Math.max(0, p)) - 0.5;
      for (const el of items) {
        el.style.translate = `0 ${(t * Number(el.dataset.speed)).toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    mq.addEventListener("change", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", update);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-album
      className="relative lg:flex lg:min-h-[56rem] lg:flex-col lg:justify-center lg:pt-[13rem] lg:pb-16"
    >
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {children}
      </div>

      {/* --desde con tope: al subir, la inclinación (`rotate`) tuerce el recorrido hacia un costado, y
          en pantallas altas (iPad vertical) la última polaroid se salía del borde derecho. */}
      <ul className="no-scrollbar -mx-4 mt-10 flex snap-x scroll-px-4 gap-5 overflow-x-auto px-4 py-8 [--desde:6rem] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:absolute lg:inset-0 lg:m-0 lg:block lg:overflow-visible lg:p-0 lg:[--desde:min(70vh,40rem)]">
        {fotos.map((f, i) => {
          const lugar = LUGARES[i];
          // En mobile la inclinación es más leve y alterna, para que la tira no se vea torcida.
          const giro = lugar?.giro ?? 0;
          return (
            <li
              key={f.src}
              data-speed={lugar?.speed ?? 0}
              className={`group shrink-0 snap-start hover:z-20 lg:absolute ${lugar?.className ?? ""}`}
            >
              <figure
                className="polaroid rounded-md bg-[#fffdf8] p-2 pb-0 shadow-[0_22px_40px_-20px_rgb(67_40_24/0.5),0_2px_6px_rgb(67_40_24/0.08)] lg:p-[0.55rem] lg:pb-0"
                style={
                  {
                    "--giro": `${giro}deg`,
                    "--giro-sm": `${i % 2 ? 3 : -3}deg`,
                    "--d": `${i * 85}ms`,
                  } as CSSProperties
                }
              >
                <div
                  className="muescas relative h-44 overflow-hidden bg-arena [--corte:8px] sm:h-56 lg:h-auto lg:w-full"
                  style={{ aspectRatio: f.ratio }}
                >
                  {/* El color cambia sin transición: un filter animado dentro de la máscara deja un hilo en las muescas mientras dura. */}
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    // Ancho real: el alto fijo (h-44 / sm:h-56) por la proporción; en desktop, hasta 17% del ancho.
                    sizes={`(min-width: 1024px) 18vw, (min-width: 640px) ${Math.ceil(224 * f.ratio)}px, ${Math.ceil(176 * f.ratio)}px`}
                    className="object-cover saturate-[0.85] sepia-[0.12] group-hover:saturate-100 group-hover:sepia-0"
                  />
                </div>
                <figcaption className="flex flex-col px-1 pt-2.5 pb-3 text-left">
                  <span className="font-serif text-[0.95rem] leading-tight lg:text-[0.82rem] xl:text-[0.95rem]">
                    {f.lugar}
                  </span>
                  <span className="mt-0.5 text-xs text-tinta-suave">
                    {f.year}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Texto que se escribe letra por letra cuando el álbum entra en pantalla. Va con aria-hidden:
 * quien lo usa pone el texto completo en un aria-label del elemento que lo contiene.
 * `desde`: cuántas letras vinieron antes, para encadenar varios tramos (ej. el <em> del medio).
 */
export function Tipeo({ texto, desde = 0 }: { texto: string; desde?: number }) {
  let n = desde;
  const palabras = texto.split(" ");
  return (
    <span aria-hidden="true">
      {palabras.map((palabra, w) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: el texto es fijo, el índice no cambia
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...palabra].map((letra, l) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: ídem
                key={l}
                className="letra inline-block"
                style={{ "--n": n++ } as CSSProperties}
              >
                {letra}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
