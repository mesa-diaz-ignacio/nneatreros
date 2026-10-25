import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal";
import { Clases } from "@/components/sections/clases";
import { Compania } from "@/components/sections/compania";
import { Competencias } from "@/components/sections/competencias";
import { Contacto, FAQ } from "@/components/sections/contacto";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Historia } from "@/components/sections/historia";
import { Prensa } from "@/components/sections/prensa";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import { PHOTO_CREDITS } from "@/lib/images";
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
  const { proximos, pasados } = splitEventos(eventos, today);
  const funciones = proximos.filter((e) => e.categoria === "obra");
  const otrosProximos = proximos.filter((e) => e.categoria !== "obra");

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cafe focus:px-4 focus:py-2 focus:text-papel"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Historia docentes={docentes} />
        <Clases clases={clases} />
        <Compania funciones={funciones} />
        <Competencias proximos={otrosProximos} pasados={pasados} />
        <Prensa />
        <Contacto />
      </main>
      <Footer credits={PHOTO_CREDITS} />
      <WhatsAppFloat />
      <RevealObserver />
      <JsonLd proximos={proximos} />
    </>
  );
}

function JsonLd({
  proximos,
}: {
  proximos: ReturnType<typeof splitEventos>["proximos"];
}) {
  const data = [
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
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    // Solo eventos con fecha exacta y confirmados: Google exige startDate y penaliza datos falsos.
    ...proximos
      .filter((e) => e.fecha && e.confirmado)
      .map((e) => ({
        "@context": "https://schema.org",
        "@type": e.categoria === "obra" ? "TheaterEvent" : "DanceEvent",
        name: e.titulo,
        startDate: e.fecha,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: e.lugar || e.ciudad || "A confirmar",
          address: e.ciudad || undefined,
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
