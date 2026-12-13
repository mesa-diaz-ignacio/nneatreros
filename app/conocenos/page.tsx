import { PageShell } from "@/components/page-shell";
import { Contacto, FAQ, Preguntas } from "@/components/sections/contacto";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const { street, floor, locality } = SITE.address;

export const metadata = pageMeta({
  title: `Dónde estamos: ${street}, ${locality}`,
  description: `${street}, ${floor}, ${locality} centro. Clases de baile, danza, teatro y acrobacia para todas las edades: escribinos por WhatsApp y coordiná tu clase de prueba.`,
  path: "/conocenos",
});

export default function ConocenosPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <PageShell>
      <Contacto />
      <Preguntas />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático del FAQ; se escapa "<" igual que en la home
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
