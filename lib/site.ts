// Datos fijos del estudio. Lo que cambia seguido (clases, eventos, equipo) vive en la Google Sheet.

const DEFAULT_URL = "https://nneatreros.site";

/** Origen del sitio, siempre válido para new URL(): sin barra final y con https:// si falta. */
export function siteUrl(raw: string | undefined): string {
  const v = raw?.trim() || DEFAULT_URL;
  try {
    return new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`).origin;
  } catch {
    return DEFAULT_URL;
  }
}

export const SITE = {
  name: "NNeatreros",
  legalName: "NNeatreros Estudio de Danza Teatro y Acrobacia",
  tagline: "Danza, teatro y acrobacia en Morón",
  description:
    "Estudio de danza, teatro y acrobacia en Morón, ganador del Martín Fierro de Oro de la Danza 2026. Clases de baile, telas y teatro para todas las edades.",
  url: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  foundedYear: 2007,
  whatsapp: "5491172220570",
  whatsappDisplay: "+54 9 11 7222-0570",
  instagram: "nneatreros_estudio",
  instagramCompania: "nnea.danzateatro",
  address: {
    street: "Belgrano 129",
    floor: "2° piso",
    locality: "Morón",
    region: "Buenos Aires",
    postalCode: "B1708",
    country: "AR",
  },
  mapsQuery: "Belgrano 129, Morón, Buenos Aires, Argentina",
} as const;

/** Premios del estudio, del más nuevo al más viejo (JSON-LD de la home y llms.txt). */
export const PREMIOS = [
  "Martín Fierro de Oro de la Danza 2026 (APTRA)",
  "Martín Fierro de la Danza 2025: cuatro categorías de ensamble",
  "Ganadores de la sede La Plata del Pre Cosquín 2026",
  "Finalistas de Got Talent Argentina 2023",
  "Campeones del Mundial Danza Tu Danza 2022",
] as const;

/** Barrios y ciudades de donde viene la gente al estudio (areaServed y llms.txt). */
export const ZONA = [
  "Morón",
  "Haedo",
  "Castelar",
  "Ituzaingó",
  "Hurlingham",
  "Ramos Mejía",
  "El Palomar",
  "Villa Sarmiento",
] as const;

// "#ancla" = sección de la home; "/ruta" = página propia (para no alargar la home). `pagina`: la
// sección tiene además una página propia; en la home el ítem baja a la sección y fuera de la home
// lleva a la página (y se resalta en ella y sus subpáginas).
export const NAV: readonly { href: string; label: string; pagina?: string }[] =
  [
    { href: "#historia", label: "Nuestra historia" },
    { href: "#clases", label: "Clases", pagina: "/clases" },
    { href: "#compania", label: "Compañía", pagina: "/compania-nnea" },
    { href: "/competencias", label: "Competencias y eventos" },
    { href: "/conocenos", label: "Conocenos" },
  ];

/** Props de un link de la planilla: los del propio sitio (p. ej. la página del Oro) van relativos y
 *  en la misma pestaña; los externos, en una nueva. */
export function propsDeLink(link: string) {
  return link.startsWith(`${SITE.url}/`)
    ? { href: link.slice(SITE.url.length) }
    : { href: link, target: "_blank", rel: "noopener noreferrer" };
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const instagramUrl = (handle: string) =>
  `https://www.instagram.com/${handle.replace(/^@/, "")}/`;
