import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Competencias } from "@/components/sections/competencias";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";

const description =
  "Certámenes nacionales e internacionales, televisión y estadios: el palmarés y la trayectoria de los grupos de NNeatreros, desde Morón.";

export const metadata: Metadata = {
  title: "Competencias y eventos",
  description,
  alternates: { canonical: "/competencias" },
  openGraph: {
    url: "/competencias",
    title: "Competencias y eventos",
    description,
  },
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
    </PageShell>
  );
}
