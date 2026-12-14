"use client";

import { useEffect, useState } from "react";
import {
  ABRIR_AVISO,
  type Consentimiento,
  guardarConsentimiento,
  leerConsentimiento,
  track,
} from "@/lib/analytics";

/** Espera antes de mostrarlo la primera vez: que no compita con el hero mientras carga. */
const DEMORA_MS = 1500;

/**
 * Aviso de cookies propio, en vidrio oscuro: legible sobre el video del hero y sobre las
 * secciones claras. No es modal (no bloquea la página) y Aceptar y Rechazar pesan lo mismo.
 * Se muestra hasta que la persona elige; el footer lo vuelve a abrir con «Cookies».
 */
export function AvisoCookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t =
      leerConsentimiento() === null
        ? setTimeout(() => setVisible(true), DEMORA_MS)
        : undefined;
    const abrir = () => setVisible(true);
    window.addEventListener(ABRIR_AVISO, abrir);
    return () => {
      clearTimeout(t);
      window.removeEventListener(ABRIR_AVISO, abrir);
    };
  }, []);

  if (!visible) return null;

  const elegir = (v: Consentimiento) => {
    guardarConsentimiento(v);
    setVisible(false);
  };

  return (
    <section
      aria-labelledby="aviso-cookies-titulo"
      className="aviso-cookies fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 rounded-3xl bg-cafe-hondo/75 p-5 text-papel shadow-[inset_0_1px_0_rgb(255_255_255/0.14),inset_0_0_0_1px_rgb(255_255_255/0.08),0_12px_40px_rgb(0_0_0/0.35)] backdrop-blur-xl backdrop-saturate-150 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <p id="aviso-cookies-titulo" className="kicker text-dorado">
        Cookies
      </p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-papel/85">
        Usamos Google Analytics para saber cuánta gente visita el sitio y qué
        secciones le interesan. No sabemos quién sos: solo vemos totales.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => elegir("no")}
          className={`${BOTON} bg-papel/[0.08] text-papel/85 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),inset_0_0_0_1px_rgb(255_255_255/0.08)] hover:bg-papel/[0.14] hover:text-papel`}
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => elegir("si")}
          className={`${BOTON} bg-papel/[0.18] text-papel shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(255_255_255/0.06),0_4px_14px_rgb(0_0_0/0.3)] hover:bg-papel/[0.24]`}
        >
          Aceptar
        </button>
      </div>
    </section>
  );
}

const BOTON =
  "min-h-11 rounded-full px-4 text-sm font-medium transition-colors duration-200";

/** Link del footer para cambiar la elección. */
export function BotonCookies({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(ABRIR_AVISO))}
      className={className}
    >
      Cookies
    </button>
  );
}

/**
 * Cada toque en un link de WhatsApp (todas las «Contactanos» y el del footer) manda el evento
 * `contactar` con la sección desde donde se tocó. En GA4 conviene marcarlo como evento clave.
 */
export function ClicsContacto() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(
        'a[href^="https://wa.me/"]',
      );
      if (!link) return;
      const seccion =
        link.closest("section[id]")?.id ??
        (link.closest("header")
          ? "navbar"
          : link.closest("footer")
            ? "footer"
            : "otra");
      track("contactar", { seccion, pagina: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
