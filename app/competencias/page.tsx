import { PageShell } from "@/components/page-shell";
import { Competencias } from "@/components/sections/competencias";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const PATH = "/competencias";
const TITLE = "Premios y trayectoria: Martín Fierro de Oro 2026";
const DESCRIPTION =
  "Martín Fierro de Oro de la Danza 2026, cuatro Martín Fierro 2025, final de Got Talent Argentina, Pre Cosquín y Danza Tu Danza: la trayectoria de NNeatreros.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

// Los premios y competencias pasados no son Event para Google (no se puede ir a verlos): la
// página se marca como la trayectoria del estudio, con el estudio y la miga de pan.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    NODO_ESTUDIO,
    {
      "@type": "CollectionPage",
      "@id": `${SITE.url}${PATH}#pagina`,
      url: `${SITE.url}${PATH}`,
      name: `${TITLE} · ${SITE.name}`,
      description: DESCRIPTION,
      inLanguage: "es-AR",
      about: { "@id": NODO_ESTUDIO["@id"] },
      isPartOf: { "@id": `${SITE.url}/#sitio` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Premios y trayectoria",
          item: `${SITE.url}${PATH}`,
        },
      ],
    },
  ],
};

export default async function CompetenciasPage() {
  const { eventos, today } = await getContent();
  const { pasados, proximos } = splitEventos(eventos, today);

  return (
    <PageShell>
      <Competencias
        pasados={pasados}
        proximos={proximos.filter((e) => e.categoria !== "obra")}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático; se escapa "<" igual que en la home
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
