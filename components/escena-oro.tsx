"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { getLenis } from "./smooth-scroll";

// Se fija solo en pantallas anchas y apaisadas: en un iPad Pro vertical (1024×1366) las fichas
// pisarían la estatuilla, y la versión apilada funciona mejor. Con movimiento reducido, nada.
const PIN_MQ =
  "(min-width: 1024px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)";
const MOTION_MQ = "(prefers-reduced-motion: no-preference)";

/** Lo que tapa el header fijo (igual que `scroll-padding-top`). */
const OFFSET_HEADER = 80;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Escena del Martín Fierro de Oro (components/sections/oro.tsx). Escribe el avance del scroll
 * en `--p` (0 a 1) y el CSS de `.oro` lo usa para subir la estatuilla hacia la luz, correr las
 * filas de texto y pasarle el brillo. Las fichas con `data-umbral` se encienden (`data-on`)
 * cuando el avance pasa su umbral.
 *
 * En desktop apaisado (`data-pin`) la escena queda fija mientras se scrollea su alto; en el resto
 * acompaña el paso del escenario por la pantalla. Sin JS o con movimiento reducido no lleva
 * `data-vivo`: todo queda quieto y a la vista.
 */
export function EscenaOro({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sticky = el.querySelector<HTMLElement>("[data-sticky]");
    const escenario = el.querySelector<HTMLElement>("[data-escenario]");
    const fichas = Array.from(
      el.querySelectorAll<HTMLElement>("[data-umbral]"),
    );
    if (!sticky || !escenario) return;
    const pin = window.matchMedia(PIN_MQ);
    const motion = window.matchMedia(MOTION_MQ);
    let raf = 0;
    let ultimo = "";
    // Solo se calcula mientras la escena está cerca de la pantalla.
    let cerca = false;

    const update = () => {
      raf = 0;
      if (!el.hasAttribute("data-vivo")) return;
      const vh = window.innerHeight;
      let p: number;
      let encendidas: boolean[];
      if (el.hasAttribute("data-pin")) {
        // Con el alto real del sticky (100svh) y no innerHeight, que en Safari cambia con la barra.
        const recorrido = el.offsetHeight - sticky.offsetHeight;
        p = clamp01(
          recorrido > 0 ? -el.getBoundingClientRect().top / recorrido : 1,
        );
        encendidas = fichas.map((f) => p >= Number(f.dataset.umbral));
      } else {
        // Desde que el escenario asoma abajo hasta que termina de salir por arriba.
        // Primero se leen todas las posiciones y después se escribe: sin reflows intercalados.
        const r = escenario.getBoundingClientRect();
        p = clamp01((vh - r.top) / (vh + r.height));
        encendidas = fichas.map(
          (f) => f.getBoundingClientRect().top < vh * 0.88,
        );
      }
      fichas.forEach((f, i) => {
        f.toggleAttribute("data-on", encendidas[i]);
      });
      const valor = p.toFixed(4);
      if (valor !== ultimo) {
        ultimo = valor;
        el.style.setProperty("--p", valor);
      }
    };
    const onScroll = () => {
      if (cerca && !raf) raf = requestAnimationFrame(update);
    };
    const modo = () => {
      // Si cambia el modo a mitad de la escena (rotar el iPad, achicar la ventana), el alto pasa de
      // 260svh a la versión apilada: se lo devuelve al inicio de la escena y no a otra sección.
      const r = el.getBoundingClientRect();
      const adentro =
        el.hasAttribute("data-pin") !== pin.matches &&
        r.top < 0 &&
        r.bottom > 0;
      el.toggleAttribute("data-vivo", motion.matches);
      el.toggleAttribute("data-pin", pin.matches);
      if (!motion.matches) {
        el.style.removeProperty("--p");
        ultimo = "";
        for (const f of fichas) f.removeAttribute("data-on");
      }
      update();
      if (adentro) {
        const lenis = getLenis();
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(el, {
            offset: -OFFSET_HEADER,
            immediate: true,
            force: true,
          });
        } else {
          window.scrollTo({
            top:
              window.scrollY + el.getBoundingClientRect().top - OFFSET_HEADER,
            behavior: "instant",
          });
        }
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        cerca = entry.isIntersecting;
        if (cerca) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    modo();
    pin.addEventListener("change", modo);
    motion.addEventListener("change", modo);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      pin.removeEventListener("change", modo);
      motion.removeEventListener("change", modo);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={`group oro ${className}`}>
      {children}
    </div>
  );
}
