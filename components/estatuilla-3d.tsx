"use client";

import Image from "next/image";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import type { EscenaEstatuilla } from "@/lib/estatuilla-3d/escena";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const suave = (t: number) => t * t * (3 - 2 * t);
const GRADOS = Math.PI / 180;

type Props = {
  /**
   * Avance de la escena, de 0 a 1: un número o un ref que se lee en cada cuadro. Si no se pasa,
   * se lee `--p` del ancestro `.oro` (lo escribe EscenaOro); sin ese ancestro o sin `--p` vale 1.
   */
  progreso?: number | RefObject<number>;
  /** Grados que se suman al giro (para el laboratorio). */
  giroExtra?: number;
  /**
   * Si la estatuilla sube desde abajo dentro del lienzo. Por defecto sí, salvo dentro de
   * `.oro-estatuilla`, donde el CSS de la escena ya mueve el contenedor.
   */
  ascenso?: boolean;
  /** Balanceo con el puntero (solo con mouse). Por defecto sí. */
  puntero?: boolean;
  /** Cuánto se extiende el lienzo a cada lado del contenedor, para que la base no se corte al girar. */
  sangre?: number;
  /** Texto alternativo del lienzo y de la foto de reemplazo. */
  alt?: string;
  /**
   * Solo para el laboratorio: la cámara calibrada con la foto de referencia, para superponerlas.
   * El contenedor tiene que medir 455/1190 y `sangre` valer 0. Con un recorte (en píxeles de la
   * foto, siempre el mismo objeto) encuadra solo esa parte, y el contenedor lleva su proporción.
   */
  calce?: boolean | { x: number; y: number; ancho: number; alto: number };
  /** Año de la placa. */
  edicion?: string;
  /** Lo que se muestra si no hay WebGL o falla. Por defecto, la foto recortada. */
  fallback?: ReactNode;
  /** Se llama una vez, con el primer cuadro dibujado. */
  onLista?: () => void;
  /** Se llama si no hay WebGL, falla la carga o se pierde el contexto. */
  onFallback?: () => void;
  className?: string;
};

/**
 * La estatuilla del Martín Fierro de Oro en 3D (lib/estatuilla-3d). Ocupa su contenedor, que tiene
 * que tener alto y la proporción de la foto (455/1190): de frente, la estatuilla entra justo.
 *
 * Con el avance sube y se enciende (primer 30%), da una vuelta completa desde -35° y termina de
 * frente. three se baja recién cuando el contenedor se acerca a la pantalla y solo se dibuja
 * mientras está a la vista y algo cambió. Con movimiento reducido queda quieta, de frente y encendida.
 */
export function Estatuilla3D({
  progreso,
  giroExtra = 0,
  ascenso,
  puntero = true,
  sangre = 0.32,
  alt = "La estatuilla dorada del Martín Fierro de Oro de la Danza, con su placa de APTRA",
  calce = false,
  edicion = "2026",
  fallback,
  onLista,
  onFallback,
  className = "",
}: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [estado, setEstado] = useState<"espera" | "lista" | "fallback">(
    "espera",
  );
  // Las props que cambian seguido se leen desde el bucle, sin volver a montar la escena.
  const vivo = useRef({
    progreso,
    giroExtra,
    ascenso,
    puntero,
    onLista,
    onFallback,
  });
  vivo.current = { progreso, giroExtra, ascenso, puntero, onLista, onFallback };

  useEffect(() => {
    const el = caja.current;
    const canvas = lienzo.current;
    if (!el || !canvas) return;

    let escena: EscenaEstatuilla | null = null;
    let muerto = false;
    let cargando = false;
    let visible = false;
    let raf = 0;
    let sucio = true;
    let anterior = 0;
    let dibujado = "";
    let avisado = false;
    // Valores suavizados: el scroll llega a saltos y el oro delata cada salto.
    let p = -1;
    let px = 0;
    let py = 0;
    let metaX = 0;
    let metaY = 0;

    const oro = el.closest<HTMLElement>(".oro");
    const enEscena = !!el.closest(".oro-estatuilla");
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conMouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    const fallar = () => {
      if (muerto) return;
      cancelAnimationFrame(raf);
      raf = 0;
      escena?.dispose();
      escena = null;
      muerto = true;
      setEstado("fallback");
      vivo.current.onFallback?.();
    };

    const leerAvance = () => {
      if (quieto.matches) return 1;
      const dado = vivo.current.progreso;
      if (typeof dado === "number") return clamp01(dado);
      if (dado) return clamp01(dado.current);
      const css = oro?.style.getPropertyValue("--p");
      return css ? clamp01(Number.parseFloat(css)) : 1;
    };

    const cuadro = (ahora: number) => {
      raf = 0;
      if (!escena || !visible) return;
      const dt = Math.min(0.1, (ahora - anterior) / 1000 || 0.016);
      anterior = ahora;

      const meta = leerAvance();
      if (p < 0) p = meta;
      p += (meta - p) * (1 - Math.exp(-dt * 9));
      if (Math.abs(meta - p) < 0.0004) p = meta;
      const usarPuntero =
        vivo.current.puntero && conMouse.matches && !quieto.matches;
      const kp = 1 - Math.exp(-dt * 5);
      px += ((usarPuntero ? metaX : 0) - px) * kp;
      py += ((usarPuntero ? metaY : 0) - py) * kp;

      // En desktop la escena queda fija y el giro ocupa casi todo el recorrido; en mobile el
      // escenario cruza la pantalla, así que gira mientras está en el centro.
      const fija = !oro || oro.hasAttribute("data-pin");
      const [desde, hasta] = fija ? [0.04, 0.86] : [0.14, 0.64];
      const vuelta = suave(clamp01((p - desde) / (hasta - desde)));
      const interno = vivo.current.ascenso ?? !enEscena;
      const giro = ((vuelta - 1) * 395 + vivo.current.giroExtra) * GRADOS;
      // Solo se dibuja si algo cambió desde el último cuadro.
      const firma = `${p.toFixed(4)}|${giro.toFixed(4)}|${px.toFixed(3)}|${py.toFixed(3)}|${interno}`;
      if (sucio || firma !== dibujado) {
        dibujado = firma;
        escena.dibujar({
          sube: quieto.matches ? 1 : 1 - (1 - clamp01(p / 0.3)) ** 3,
          giro,
          punteroX: px,
          punteroY: py,
          avance: p,
          ascenso: interno ? 0.3 : 0,
        });
        sucio = false;
        if (!avisado) {
          avisado = true;
          setEstado("lista");
          vivo.current.onLista?.();
        }
      }
      raf = requestAnimationFrame(cuadro);
    };
    const andar = () => {
      if (!raf && escena && visible) {
        anterior = performance.now();
        raf = requestAnimationFrame(cuadro);
      }
    };
    const pedir = () => {
      sucio = true;
      andar();
    };

    const medir = () => {
      if (!escena) return;
      escena.medir(canvas.clientWidth, canvas.clientHeight);
      pedir();
    };

    const cargar = async () => {
      if (cargando || muerto) return;
      cargando = true;
      try {
        const modulo = await import("@/lib/estatuilla-3d/escena");
        if (muerto) return;
        escena = modulo.crearEscena(canvas, {
          edicion,
          calce,
          alCambiar: pedir,
        });
        medir();
      } catch {
        fallar();
      }
    };

    const perdido = (ev: Event) => {
      ev.preventDefault();
      fallar();
    };
    canvas.addEventListener("webglcontextlost", perdido);

    // Se carga cuando falta una pantalla para llegar; se dibuja solo mientras está a la vista.
    const cerca = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          cerca.disconnect();
          cargar();
        }
      },
      { rootMargin: "120% 0px" },
    );
    cerca.observe(el);
    const aLaVista = new IntersectionObserver((entradas) => {
      visible = entradas[entradas.length - 1].isIntersecting;
      if (visible) pedir();
    });
    aLaVista.observe(el);
    const tamano = new ResizeObserver(medir);
    tamano.observe(canvas);

    const mover = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      metaX = (ev.clientX / window.innerWidth) * 2 - 1;
      metaY = (ev.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", mover, { passive: true });
    quieto.addEventListener("change", pedir);

    return () => {
      muerto = true;
      cancelAnimationFrame(raf);
      cerca.disconnect();
      aLaVista.disconnect();
      tamano.disconnect();
      canvas.removeEventListener("webglcontextlost", perdido);
      window.removeEventListener("pointermove", mover);
      quieto.removeEventListener("change", pedir);
      escena?.dispose();
      escena = null;
    };
  }, [edicion, calce]);

  return (
    <div ref={caja} className={`relative ${className}`}>
      {estado === "fallback" ? (
        (fallback ?? (
          <Image
            src="/img/oro/estatuilla.png"
            alt={alt}
            fill
            sizes="(min-width: 1024px) 34vh, 28vh"
            className="object-contain"
          />
        ))
      ) : (
        <canvas
          key={calce ? "calce" : "perspectiva"}
          ref={lienzo}
          role="img"
          aria-label={alt}
          className="pointer-events-none absolute top-0 h-full max-w-none transition-opacity duration-700"
          style={{
            left: `${-sangre * 100}%`,
            width: `${(1 + sangre * 2) * 100}%`,
            opacity: estado === "lista" ? 1 : 0,
          }}
        />
      )}
    </div>
  );
}
