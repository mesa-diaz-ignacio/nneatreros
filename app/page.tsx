import { PageShell } from "@/components/page-shell";
import { Clases } from "@/components/sections/clases";
import { Compania } from "@/components/sections/compania";
import { Hero } from "@/components/sections/hero";
import { Historia } from "@/components/sections/historia";
import { Oro } from "@/components/sections/oro";
import { Prensa } from "@/components/sections/prensa";
import { splitEventos } from "@/lib/content";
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
      <Oro />
      <Historia docentes={docentes} />
      <Clases clases={clases} />
      <Compania funciones={funciones} />
      <Prensa />
      <JsonLd proximos={proximos} />
    </PageShell>
  );
}

function JsonLd({
  proximos,
}: {
  proximos: ReturnType<typeof splitEventos>["proximos"];
}) {
  const data = [
    // Google toma de acá el nombre del sitio que muestra arriba del resultado.
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE.url}/#sitio`,
      name: SITE.name,
      alternateName: SITE.legalName,
      url: `${SITE.url}/`,
      inLanguage: "es-AR",
      publisher: { "@id": `${SITE.url}/#estudio` },
    },
    {
      "@context": "https://schema.org",
      "@type": "DanceSchool",
      "@id": `${SITE.url}/#estudio`,
      name: SITE.legalName,
      alternateName: SITE.name,
      description: SITE.description,
      url: SITE.url,
      image: `${SITE.url}/opengraph-image.jpg`,
      telephone: `+${SITE.whatsapp}`,
      foundingDate: String(SITE.foundedYear),
      founder: [
        { "@type": "Person", name: "Natividad Figueroa" },
        { "@type": "Person", name: "Natanael Viltes" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: `${SITE.address.street}, ${SITE.address.floor}`,
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      areaServed: [
        "Morón",
        "Haedo",
        "Castelar",
        "Ituzaingó",
        "Hurlingham",
        "Zona Oeste del Gran Buenos Aires",
      ],
      sameAs: [
        instagramUrl(SITE.instagram),
        instagramUrl(SITE.instagramCompania),
      ],
    },
    // Solo eventos con fecha exacta, confirmados y con lugar: Google exige startDate y
    // location.address, y penaliza datos falsos.
    ...proximos
      .filter((e) => e.fecha && e.confirmado && (e.lugar || e.ciudad))
      .map((e) => ({
        "@context": "https://schema.org",
        "@type": e.categoria === "obra" ? "TheaterEvent" : "DanceEvent",
        name: e.titulo,
        startDate: e.fecha,
        endDate: e.fechaFin ?? undefined,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: e.lugar || e.ciudad,
          // Sin ciudad, el nombre del lugar es la mejor dirección que hay.
          address: e.ciudad || e.lugar,
        },
        ...(e.link ? { url: e.link } : {}),
        performer: { "@type": "PerformingGroup", name: SITE.name },
        organizer: { "@type": "Organization", name: SITE.name, url: SITE.url },
      })),
  ];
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
