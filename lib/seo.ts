import type { Metadata } from "next";
import { SITE } from "@/lib/site";

// Next mezcla la metadata de forma superficial: si una página define `openGraph`, reemplaza el
// objeto entero del layout. Por eso la base va acá y la usan el layout y cada página.

/** Lo que tiene que ir en todo Open Graph del sitio. */
export const OG_BASE = {
  type: "website",
  locale: "es_AR",
  siteName: SITE.name,
} as const;

/**
 * La foto de `app/opengraph-image.jpg` (con su alt de `opengraph-image.alt.txt`). En la home la
 * pone Next sola; las páginas que definen su propio `openGraph` la tienen que nombrar.
 */
export const OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Elenco de NNeatreros en la obra Cachivache",
};

/**
 * Metadata de una página propia: title (el layout le suma « · NNeatreros»), description,
 * canonical y Open Graph completo. Twitter/X toma título, descripción e imagen del Open Graph.
 */
export function pageMeta({
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: typeof OG_IMAGE;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...OG_BASE,
      url: path,
      title: `${title} · ${SITE.name}`,
      description,
      images: [image],
    },
  };
}

/**
 * El estudio, en mínimo, para el JSON-LD de las páginas internas: sus nodos apuntan a
 * `/#estudio` (author, provider, organizer…) y ese nodo completo solo vive en la home. Con esto
 * cada página se entiende sola. El `@id` es el mismo, así que Google los une.
 */
export const NODO_ESTUDIO = {
  "@type": ["LocalBusiness", "EducationalOrganization"],
  "@id": `${SITE.url}/#estudio`,
  name: SITE.name,
  url: `${SITE.url}/`,
  telephone: SITE.whatsappDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street}, ${SITE.address.floor}`,
    addressLocality: SITE.address.locality,
    addressRegion: "Provincia de Buenos Aires",
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
};
