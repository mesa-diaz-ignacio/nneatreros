import { PageShell } from "@/components/page-shell";
import { Clases } from "@/components/sections/clases";
import { Compania } from "@/components/sections/compania";
import { Hero } from "@/components/sections/hero";
import { Historia } from "@/components/sections/historia";
import { Oro } from "@/components/sections/oro";
import { Prensa } from "@/components/sections/prensa";
import {
  type Clase,
  DIAS,
  type Dia,
  type Docente,
  isDireccion,
  splitEventos,
} from "@/lib/content";
import { getContent } from "@/lib/data";
import { instagramUrl, SITE } from "@/lib/site";

export default async function Home() {
  const { clases, eventos, docentes, today, source } = await getContent();
  // Fuera del scope cacheado para que el aviso salga en el log del build/deploy.
  const fromSeed = Object.entries(source).filter(([, s]) => s === "seed");
  if (fromSeed.length > 0) {
    console.warn(
      `⚠ [contenido] Sin acceso a la Google Sheet para: ${fromSeed.map(([n]) => n).join(", ")}. Se publicó con data/seed/ (correr "bun run seed:pull" para actualizarlo).`,
    );
  }
  const { proximos } = splitEventos(eventos, today);
  const funciones = proximos.filter((e) => e.categoria === "obra");

  return (
    <PageShell>
      <Hero />
      <Historia docentes={docentes} />
      <Clases clases={clases} />
      <Compania funciones={funciones} />
      <Prensa />
      {/* El Martín Fierro de Oro cierra la home, antes del footer (pedido del cliente). */}
      <Oro />
      <JsonLd proximos={proximos} clases={clases} docentes={docentes} />
    </PageShell>
  );
}

const DAY_OF_WEEK: Record<Dia, string> = {
  lunes: "Monday",
  martes: "Tuesday",
  miercoles: "Wednesday",
  jueves: "Thursday",
  viernes: "Friday",
  sabado: "Saturday",
  domingo: "Sunday",
};

const PREMIOS = [
  "Martín Fierro de Oro de la Danza 2026 (APTRA)",
  "Martín Fierro de la Danza 2025: cuatro categorías de ensamble",
  "Ganadores de la sede La Plata del Pre Cosquín 2026",
  "Finalistas de Got Talent Argentina 2023",
  "Campeones del Mundial Danza Tu Danza 2022",
];

const absoluta = (ruta: string) => new URL(ruta, SITE.url).toString();

/**
 * Un solo grafo con @id enlazados. DanceSchool no existe en schema.org: el estudio es
 * LocalBusiness (ficha local) + EducationalOrganization (escuela); la compañía NNEA es un
 * DanceGroup que depende de él. Disciplinas y horarios salen de la planilla, así el marcado
 * coincide con lo que se ve en la página.
 */
function JsonLd({
  proximos,
  clases,
  docentes,
}: {
  proximos: ReturnType<typeof splitEventos>["proximos"];
  clases: Clase[];
  docentes: Docente[];
}) {
  const ESTUDIO = `${SITE.url}/#estudio`;
  const COMPANIA = `${SITE.url}/#compania`;
  const direccion = docentes.filter(isDireccion).map((d) => ({
    "@type": "Person",
    "@id": `${SITE.url}/#${d.id}`,
    name: d.nombre,
    jobTitle: "Dirección y coreografía",
    worksFor: { "@id": ESTUDIO },
    ...(d.instagram ? { sameAs: [instagramUrl(d.instagram)] } : {}),
  }));
  const fundadores = direccion.map((p) => ({ "@id": p["@id"] }));

  // Horario: de la primera clase a la última de cada día.
  const horario = DIAS.flatMap((dia) => {
    const delDia = clases.filter((c) => c.dia === dia && c.inicio && c.fin);
    if (delDia.length === 0) return [];
    const opens = delDia.map((c) => c.inicio as string).sort()[0];
    const closes = delDia
      .map((c) => c.fin as string)
      .sort()
      .at(-1);
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_OF_WEEK[dia],
        opens,
        closes,
      },
    ];
  });
  const disciplinas = [...new Set(clases.map((c) => c.disciplina.trim()))]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "es"));

  const direccionEstudio = {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street}, ${SITE.address.floor}`,
    addressLocality: SITE.address.locality,
    addressRegion: "Provincia de Buenos Aires",
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  };

  // Eventos: solo funciones abiertas al público (obra, muestra, show) con fecha exacta, confirmadas y
  // con lugar. Convocatorias, ingresos y competencias no califican para Google.
  const eventos = proximos
    .filter(
      (e) =>
        (e.categoria === "obra" ||
          e.categoria === "muestra" ||
          e.categoria === "show") &&
        e.fecha &&
        e.confirmado &&
        (e.lugar || e.ciudad),
    )
    .map((e) => {
      const enElEstudio = /belgrano\s*129/i.test(e.lugar);
      return {
        "@type": e.categoria === "obra" ? "TheaterEvent" : "DanceEvent",
        "@id": `${SITE.url}/#evento-${e.id}`,
        name: e.titulo.replace(/[«»“”]/g, ""),
        ...(e.descripcion ? { description: e.descripcion } : {}),
        startDate: e.fecha,
        ...(e.fechaFin ? { endDate: e.fechaFin } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        ...(e.imagen ? { image: [absoluta(e.imagen)] } : {}),
        location: enElEstudio
          ? { "@type": "Place", name: SITE.name, address: direccionEstudio }
          : {
              "@type": "Place",
              name: e.lugar || e.ciudad,
              address: {
                "@type": "PostalAddress",
                addressLocality: e.ciudad || e.lugar,
                addressCountry: "AR",
              },
            },
        ...(e.link ? { url: e.link } : {}),
        performer: { "@id": e.categoria === "obra" ? COMPANIA : ESTUDIO },
        organizer: { "@id": ESTUDIO },
      };
    });

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      // Google toma de acá el nombre del sitio que muestra arriba del resultado.
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#sitio`,
        name: SITE.name,
        alternateName: SITE.legalName,
        url: `${SITE.url}/`,
        inLanguage: "es-AR",
        publisher: { "@id": ESTUDIO },
      },
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        "@id": ESTUDIO,
        name: SITE.legalName,
        alternateName: [SITE.name, "NNeatreros Estudio"],
        description: SITE.description,
        url: `${SITE.url}/`,
        logo: absoluta("/icon1.png"),
        image: [
          absoluta("/opengraph-image.jpg"),
          absoluta("/img/prensa/martin-fierro-oro-2026-gala.jpg"),
        ],
        telephone: `+${SITE.whatsapp}`,
        foundingDate: String(SITE.foundedYear),
        founder: fundadores,
        address: direccionEstudio,
        // Geocodificación de OpenStreetMap; confirmar con el pin de la ficha de Google.
        geo: {
          "@type": "GeoCoordinates",
          latitude: -34.64963,
          longitude: -58.62119,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`,
        openingHoursSpecification: horario,
        areaServed: [
          "Morón",
          "Haedo",
          "Castelar",
          "Ituzaingó",
          "Hurlingham",
          "Ramos Mejía",
          "El Palomar",
          "Villa Sarmiento",
        ].map((name) => ({ "@type": "City", name })),
        knowsAbout: [
          ...new Set([
            "Danza",
            "Teatro",
            "Acrobacia",
            "Danza teatro",
            ...disciplinas,
          ]),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Clases de danza, teatro y acrobacia",
          itemListElement: disciplinas.map((name) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              provider: { "@id": ESTUDIO },
            },
          })),
        },
        award: PREMIOS,
        subOrganization: { "@id": COMPANIA },
        sameAs: [instagramUrl(SITE.instagram)],
      },
      {
        "@type": "DanceGroup",
        "@id": COMPANIA,
        name: "NNEA Danza Teatro",
        alternateName: "Compañía NNEA",
        url: `${SITE.url}/compania-nnea`,
        parentOrganization: { "@id": ESTUDIO },
        founder: fundadores,
        sameAs: [instagramUrl(SITE.instagramCompania)],
      },
      ...direccion,
      ...eventos,
    ],
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD; se escapa "<" para que ningún dato de la planilla cierre el script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
