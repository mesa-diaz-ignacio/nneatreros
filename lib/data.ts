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
// En producción, fuera del build (revalidación o request en runtime).
const isRuntimeProd = () => process.env.NODE_ENV === "production" && !isBuild();

// Última versión buena de cada pestaña en este proceso: si la planilla falla, es mejor que el seed.
const lastGood = new Map<TabName, string>();

/**
 * Contenido editable del sitio. Se cachea 1 h. Si la planilla falla se usa, por pestaña, la última
 * versión buena de este proceso. Si no hay ninguna: en el build (y en dev) se usa el CSV semilla de
 * data/seed (app/page.tsx lo avisa en el log); en producción se relanza el error, así Next sigue
 * sirviendo la última versión buena de la caché en vez de publicar y cachear un seed viejo
 * (docs de Next 16, guía de ISR: "Handling uncaught exceptions"). La respuesta armada con la
 * última versión buena del proceso se cachea poco tiempo para volver a probar la planilla pronto.
 */
export async function getContent(): Promise<Content> {
  "use cache";

  const useSheet = SHEET_ID !== "" && process.env.SHEET_DISABLED !== "1";
  const source = {} as Content["source"];
  let fallo = false;

  async function load<T>(name: TabName, parse: (csv: string) => T[]) {
    if (useSheet) {
      try {
        const csv = await fetchTabCsv(name);
        const rows = parse(csv);
        lastGood.set(name, csv);
        source[name] = "sheet";
        return rows;
      } catch (err) {
        fallo = true;
        if (!isBuild())
          console.error(`getContent: falló la planilla (${name})`, err);
        const prev = lastGood.get(name);
        if (prev) {
          source[name] = "sheet";
          return parse(prev);
        }
        if (isRuntimeProd()) throw err;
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

  // Un solo cacheLife por ejecución (docs de Next 16: "Conditional cache lifetimes").
  // En el build se mantiene el perfil normal: un expire < 5 min sacaría la página del prerender.
  if (fallo && !isBuild())
    cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  else cacheLife("sheet");

  return { clases, eventos, docentes, today: todayAR(), source };
}
