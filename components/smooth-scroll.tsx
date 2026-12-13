"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Lo que tapa el header fijo al saltar a una sección (igual que `scroll-padding-top`). */
const OFFSET_HEADER = 80;

/** Las escenas que ya dejan su aire arriba (data-ancla-plena, p. ej. #oro) se muestran desde su borde. */
const offsetDe = (destino: Element) =>
  destino.hasAttribute("data-ancla-plena") ? 0 : -OFFSET_HEADER;

let instancia: Lenis | null = null;

/** Con cacheComponents las rutas que se dejan quedan ocultas en el DOM (Activity): un mismo id
 *  (#contenido) puede repetirse, así que se toma el que está a la vista. */
const visiblePorId = (id: string) =>
  Array.from(
    document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`),
  ).find((el) => el.getClientRects().length > 0) ?? null;
/** La instancia activa (null con "reducir movimiento" o antes de montar), para frenarla desde el menú. */
export const getLenis = () => instancia;

/**
 * Scroll suave con inercia, con la misma config que la landing de Tinnto.
 * Con `prefers-reduced-motion` no se monta y queda el scroll nativo.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const volviendo = useRef(false);
  const rutaAnterior = useRef(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.6,
      easing: (t) => 1 - (1 - t) ** 3,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.4,
    });
    instancia = lenis;

    // Anclas internas: el salto lo hace Lenis con la misma curva, no el navegador.
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      )
        return;
      const link = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;
      const destino = visiblePorId(hash.slice(1));
      if (!destino) return;
      e.preventDefault();
      // Desde el menú mobile: Lenis está frenado mientras el menú cierra; se reanuda ya para que el salto arranque.
      if (link?.closest("dialog")) lenis.start();
      lenis.scrollTo(destino, { offset: offsetDe(destino) });
      history.pushState(null, "", hash);
      // el link de "Saltar al contenido" tiene que mover el foco
      if (destino.hasAttribute("tabindex"))
        destino.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    // Atrás/adelante: la posición la restaura el navegador; el efecto de ruta no la pisa.
    const onPopState = () => {
      volviendo.current = true;
    };
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      lenis.destroy();
      instancia = null;
    };
  }, []);

  // Al cambiar de ruta, Next sube al principio pero Lenis seguía con su inercia y volvía a bajar
  // la página nueva. Se corta la animación: arriba de todo, o en el ancla si la URL trae hash.
  useEffect(() => {
    // en la primera carga no: ahí manda el navegador (recarga a mitad de página, hash)
    if (rutaAnterior.current === pathname) return;
    rutaAnterior.current = pathname;
    const lenis = instancia;
    if (!lenis) return;
    // stop() corta la animación en curso (scrollTo no lo hace si el destino coincide con el suyo)
    lenis.stop();
    lenis.start();
    lenis.resize();
    // atrás/adelante: queda donde lo deja el navegador
    if (volviendo.current) {
      volviendo.current = false;
      return;
    }
    const destino = location.hash ? visiblePorId(location.hash.slice(1)) : null;
    if (destino)
      lenis.scrollTo(destino, {
        offset: offsetDe(destino),
        immediate: true,
        force: true,
      });
    else lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
