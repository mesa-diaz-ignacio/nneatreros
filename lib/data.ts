import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import {
  type Clase,
  type Docente,
  type Evento,
  parseClases,
  parseDocentes,
  parseEventos,
  todayAR,
} from "./content";
import { fetchTabCsv, SHEET_ID, type TabName } from "./sheet";

export type Content = {
  clases: Clase[];
  eventos: Evento[];
  docentes: Docente[];
  today: string;
  source: Record<TabName, "sheet" | "seed">;
};

const isBuild = () => process.env.NEXT_PHASE === "phase-production-build";

/**
 * Contenido editable del sitio. Se cachea 1 h. Si la planilla falla:
 * - en el build se usa el CSV semilla de data/seed (para que el deploy nunca se rompa;
 *   app/page.tsx lo avisa en el log);
 * - en una revalidación se lanza el error y Next sigue sirviendo la última versión buena.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheLife("sheet");

  const useSheet = SHEET_ID !== "" && process.env.SHEET_DISABLED !== "1";
  const source = {} as Content["source"];

  async function load<T>(name: TabName, parse: (csv: string) => T[]) {
    if (useSheet) {
      try {
        const rows = parse(await fetchTabCsv(name));
        source[name] = "sheet";
        return rows;
      } catch (err) {
        if (!isBuild()) throw err;
      }
    }
    source[name] = "seed";
    const file = path.join(process.cwd(), "data", "seed", `${name}.csv`);
    return parse(await readFile(file, "utf8"));
  }

  const [clases, eventos, docentes] = await Promise.all([
    load("clases", parseClases),
    load("eventos", parseEventos),
    load("docentes", parseDocentes),
  ]);

  return { clases, eventos, docentes, today: todayAR(), source };
}
