import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Contacto, FAQ, Preguntas } from "@/components/sections/contacto";
import { SITE } from "@/lib/site";

const description = `Visitanos en ${SITE.address.street}, ${SITE.address.floor}, ${SITE.address.locality}. Escribinos por WhatsApp para reservar tu clase de prueba y resolvé las preguntas de antes de tu primera clase.`;

export const metadata: Metadata = {
  title: "Conocenos",
  description,
  alternates: { canonical: "/conocenos" },
  openGraph: { url: "/conocenos", title: "Conocenos", description },
};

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
