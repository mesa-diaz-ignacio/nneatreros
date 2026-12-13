import { PageShell } from "@/components/page-shell";
import { Competencias } from "@/components/sections/competencias";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Premios y trayectoria: Martín Fierro de Oro 2026",
  description:
    "Martín Fierro de Oro de la Danza 2026, cuatro Martín Fierro 2025, final de Got Talent Argentina, Pre Cosquín y el Mundial de Danza Tu Danza: la trayectoria de NNeatreros.",
  path: "/competencias",
});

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
