// Google Analytics 4 con Consent Mode v2. Sin NEXT_PUBLIC_GA_ID no se carga nada (ni el aviso):
// en Vercel la variable va solo en Production, así desarrollo y previews no ensucian los datos.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

/** Dónde queda guardada la elección del aviso de cookies: "si" | "no". */
export const CONSENTIMIENTO_KEY = "nn-cookies";

/** Evento con el que el footer vuelve a abrir el aviso. */
export const ABRIR_AVISO = "nn:aviso-cookies";

export type Consentimiento = "si" | "no";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function leerConsentimiento(): Consentimiento | null {
  try {
    const v = localStorage.getItem(CONSENTIMIENTO_KEY);
    return v === "si" || v === "no" ? v : null;
  } catch {
    // Safari en modo privado viejo o storage bloqueado: se vuelve a preguntar en cada visita.
    return null;
  }
}

export function guardarConsentimiento(v: Consentimiento) {
  try {
    localStorage.setItem(CONSENTIMIENTO_KEY, v);
  } catch {}
  window.gtag?.("consent", "update", {
    analytics_storage: v === "si" ? "granted" : "denied",
  });
}

/** Evento de GA4. Si gtag.js todavía no cargó, queda en la cola del dataLayer. */
export function track(evento: string, params?: Record<string, string>) {
  window.gtag?.("event", evento, params);
}

/**
 * Corre antes que gtag.js: arma la cola y fija el consentimiento por defecto. Si la persona ya
 * había aceptado en otra visita, arranca concedido y no se pierde la primera página vista.
 * Publicidad siempre denegada: el sitio no hace remarketing.
 */
export function scriptInicial(gaId: string) {
  return `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
var c=null;try{c=localStorage.getItem(${JSON.stringify(CONSENTIMIENTO_KEY)})}catch(e){}
gtag('consent','default',{analytics_storage:c==='si'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`;
}
