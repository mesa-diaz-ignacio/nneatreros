// Funciones de la compañía (pestaña Eventos de la planilla) y su marcado TheaterEvent.
// Lo usan /compania-nnea y /compania-nnea/cachivache.

import type { Evento } from "./content";
import { SITE } from "./site";

export const ID_ESTUDIO = `${SITE.url}/#estudio`;
export const ID_COMPANIA = `${SITE.url}/#compania`;

/** Los dos directores, con el mismo @id que les pone la home (el id de la pestaña Docentes). */
export const DIRECTORES = [
  {
    "@type": "Person",
    "@id": `${SITE.url}/#natividad-figueroa`,
    name: "Natividad Figueroa",
  },
  {
    "@type": "Person",
    "@id": `${SITE.url}/#natanael-viltes`,
    name: "Natanael Viltes",
  },
] as const;

export const absoluta = (ruta: string) => new URL(ruta, SITE.url).toString();

/**
 * La planilla guarda siempre un día en `fecha` para poder ordenar; si `fecha_texto` no nombra un
 * día («Octubre 2025», «2027»), ese día es de relleno y no se puede publicar como fecha del evento.
 */
export const tieneFechaExacta = (e: Evento) =>
  e.fecha !== null &&
  (!e.fechaTexto || /\b\d{1,2}(?:°|º)? de [a-záéíóú]+/i.test(e.fechaTexto));

/** Función que se puede marcar como evento: confirmada, con día cierto y con sala o ciudad. */
export const esFuncionMarcable = (e: Evento) =>
  e.confirmado && tieneFechaExacta(e) && Boolean(e.lugar || e.ciudad);

/** El link de la fila vende entradas (y no es una nota o un posteo): misma regla que `data-entradas`. */
export const esLinkDeEntradas = (e: Evento) =>
  Boolean(e.link) && (!e.linkTexto || /entrada/i.test(e.linkTexto));

/** «Teatro El Cubo (Zelaya 3053)» + «CABA» -> Place con PostalAddress. */
function lugarDe(e: Evento) {
  if (/belgrano\s*129/i.test(e.lugar))
    return {
      "@type": "Place",
      name: SITE.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${SITE.address.street}, ${SITE.address.floor}`,
        addressLocality: SITE.address.locality,
        addressRegion: "Provincia de Buenos Aires",
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
    };
  const conCalle = e.lugar.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  const sala = (conCalle ? conCalle[1] : e.lugar).trim();
  const calle = conCalle?.[2].trim();
  const enMexico = /m[eé]xico/i.test(e.ciudad);
  const ciudad = /^(caba|capital federal)$/i.test(e.ciudad.trim())
    ? "Ciudad Autónoma de Buenos Aires"
    : e.ciudad.replace(/,\s*m[eé]xico\s*$/i, "").trim();
  return {
    "@type": "Place",
    name: sala || ciudad,
    address: {
      "@type": "PostalAddress",
      ...(calle ? { streetAddress: calle } : {}),
      addressLocality: ciudad || sala,
      addressCountry: enMexico ? "MX" : "AR",
    },
  };
}

/**
 * TheaterEvent de una función. `url` es la página del sitio donde se la ve; `obra`, el @id del
 * CreativeWork que se representa. `offers` va solo si la fila trae un link a las entradas y
 * `conEntradas` lo permite (una función que ya pasó no vende entradas).
 */
export function theaterEvent(
  e: Evento,
  {
    url,
    obra,
    conEntradas = true,
  }: { url: string; obra?: string; conEntradas?: boolean },
) {
  return {
    "@type": "TheaterEvent",
    "@id": `${SITE.url}/#evento-${e.id}`,
    name: e.titulo.replace(/[«»“”]/g, ""),
    ...(e.descripcion ? { description: e.descripcion } : {}),
    startDate: e.fecha,
    ...(e.fechaFin ? { endDate: e.fechaFin } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(e.imagen ? { image: [absoluta(e.imagen)] } : {}),
    location: lugarDe(e),
    url,
    ...(obra ? { workPerformed: { "@id": obra } } : {}),
    performer: { "@id": ID_COMPANIA },
    organizer: { "@id": ID_ESTUDIO },
    ...(conEntradas && e.link && esLinkDeEntradas(e)
      ? {
          offers: {
            "@type": "Offer",
            url: e.link,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
