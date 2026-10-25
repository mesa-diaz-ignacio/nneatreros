"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";
import type { Img } from "@/lib/images";

export type CardApilada = {
  tag: string;
  title: string;
  text: string;
  img: Img;
  cta?: ReactNode;
};

/** Cuánto se achica cada card por cada una que tiene encima (igual que en tinnto.ai). */
const ACHIQUE = 0.03;

/**
 * Cards que se apilan al scrollear: cada una queda `sticky` 50px más abajo que la anterior y
 * las de atrás se achican desde arriba a medida que avanza el scroll del contenedor.
 * Con `prefers-reduced-motion` se apilan igual pero sin achicarse.
 */
export function CardsApiladas({ cards }: { cards: CardApilada[] }) {
  const ref = useRef<HTMLOListElement>(null);

  // En pantallas bajas (iPhone SE, landscape) top + alto de la card pasa el viewport y su final
  // nunca se vería: el tope se acota con el alto real de cada card (`--alto`, ver el `top`).
  useEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    const ro = new ResizeObserver(() => {
      for (const el of lista.querySelectorAll<HTMLElement>("[data-card]")) {
        el.parentElement?.style.setProperty("--alto", `${el.offsetHeight}px`);
      }
    });
    for (const el of lista.querySelectorAll("[data-card]")) ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(
      lista.querySelectorAll<HTMLElement>("[data-card]"),
    );
    const n = items.length;

    let frame = 0;
    const actualizar = () => {
      frame = 0;
      // Progreso de 0 (el tope del contenedor toca el del viewport) a 1 (su final toca el final).
      const r = lista.getBoundingClientRect();
      const recorrido = r.height - window.innerHeight;
      const p =
        recorrido > 0 ? Math.min(1, Math.max(0, -r.top / recorrido)) : 0;
      items.forEach((el, i) => {
        const desde = i / n;
        const t = p <= desde ? 0 : (p - desde) / (1 - desde);
        el.style.scale = String(1 - t * (n - i) * ACHIQUE);
      });
    };
    const pedir = () => {
      if (!frame) frame = requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <ol ref={ref} className="relative">
      {cards.map((c, i) => {
        const num = String(i + 1).padStart(2, "0");
        return (
          <li
            key={c.title}
            className="sticky mt-5"
            style={{
              top: `min(calc(5rem + ${i * 50}px), calc(100svh - var(--alto, 0px)))`,
            }}
          >
            <article
              data-card
              className="muescas relative origin-top overflow-hidden bg-cafe-hondo text-papel ring-1 ring-inset ring-dorado/20 will-change-transform md:flex md:min-h-[380px]"
            >
              <div className="relative h-40 md:order-2 md:h-auto md:w-[45%]">
                <Image
                  src={c.img.src}
                  alt={c.img.alt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo to-transparent to-60% md:bg-gradient-to-r md:to-40%" />
                <span
                  aria-hidden="true"
                  className="afiche pointer-events-none absolute right-4 bottom-2 select-none text-[80px] font-black text-dorado opacity-[0.12] md:right-6 md:bottom-4 md:text-[180px]"
                >
                  {num}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-3 p-6 md:w-[55%] md:gap-5 md:p-12">
                <span className="kicker text-dorado">{num}</span>
                <h3 className="afiche text-[clamp(2.2rem,4.2vw,3.6rem)] font-black">
                  {c.title}
                </h3>
                <div className="h-0.5 w-10 bg-dorado" />
                <p className="font-serif text-lg text-dorado md:text-xl">
                  {c.tag}
                </p>
                <p className="max-w-xl text-sm leading-relaxed text-papel/65 md:text-base">
                  {c.text}
                </p>
                {c.cta}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
