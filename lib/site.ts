// Datos fijos del estudio. Lo que cambia seguido (clases, eventos, equipo) vive en la Google Sheet.

const DEFAULT_URL = "https://nneatreros.vercel.app";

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
    "Estudio de danza, teatro y acrobacia en Morón, Buenos Aires. Clases de jazz contemporáneo, contemporáneo, acrobacia en telas, folclore, teatro y comedia musical para chicos, adolescentes y adultos. Desde 2007.",
  url: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  foundedYear: 2007,
  whatsapp: "5491172220570",
  whatsappDisplay: "+54 9 11 7222-0570",
  instagram: "nneatreros_estudio",
  instagramCompania: "nnea.danzateatro",
  address: {
    street: "Belgrano 129",
    floor: "3° piso",
    locality: "Morón",
    region: "Buenos Aires",
    postalCode: "B1708",
    country: "AR",
  },
  mapsQuery: "Belgrano 129, Morón, Buenos Aires, Argentina",
} as const;

// "#ancla" = sección de la home; "/ruta" = página propia (para no alargar la home).
export const NAV = [
  { href: "#historia", label: "Nuestra historia" },
  { href: "#clases", label: "Clases" },
  { href: "#compania", label: "Compañía" },
  { href: "/competencias", label: "Competencias y eventos" },
  { href: "/conocenos", label: "Conocenos" },
] as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const instagramUrl = (handle: string) =>
  `https://www.instagram.com/${handle.replace(/^@/, "")}/`;
