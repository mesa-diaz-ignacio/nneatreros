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

// La planilla tiene que estar compartida como "Cualquier persona con el enlace: lector".
// Se lee cada pestaña por su gid con el export CSV, que devuelve los valores tal como se ven.
const SHEET_ID =
  process.env.SHEET_ID ?? "1F1UeYBfb7D0pCTTRXCjwYnSAbdms2bCKSUEz9aZpjcQ";

const TABS = {
  clases: {
    gid: process.env.SHEET_GID_CLASES ?? "605992978",
    parse: parseClases,
    minRows: 1,
  },
  eventos: {
    gid: process.env.SHEET_GID_EVENTOS ?? "1892895341",
    parse: parseEventos,
    minRows: 1,
  },
  docentes: {
    gid: process.env.SHEET_GID_DOCENTES ?? "403973806",
    parse: parseDocentes,
    minRows: 0,
  },
} as const;

type TabName = keyof typeof TABS;

export type Content = {
  clases: Clase[];
  eventos: Evento[];
  docentes: Docente[];
  today: string;
  source: Record<TabName, "sheet" | "seed">;
};

async function fetchTab<T>(
  name: TabName,
  parse: (csv: string) => T[],
  minRows: number,
): Promise<T[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${TABS[name].gid}`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`Sheet "${name}": HTTP ${res.status}`);
  // Si la planilla deja de ser pública, Google responde 200 con la página de login en HTML.
  if (!res.headers.get("content-type")?.includes("text/csv")) {
    throw new Error(
      `Sheet "${name}": la respuesta no es CSV (¿la planilla dejó de ser pública?)`,
    );
  }
  const rows = parse(await res.text());
  // Una pestaña vacía casi siempre es un error de edición: mejor seguir con la versión anterior.
  if (rows.length < minRows)
    throw new Error(`Sheet "${name}": sin filas válidas`);
  return rows;
}

async function readSeed<T>(
  name: TabName,
  parse: (csv: string) => T[],
): Promise<T[]> {
  return parse(
    await readFile(
      path.join(process.cwd(), "data", "seed", `${name}.csv`),
      "utf8",
    ),
  );
}

const isBuild = () => process.env.NEXT_PHASE === "phase-production-build";

/**
 * Contenido editable del sitio. Se cachea 1 h. Si la planilla falla:
 * - en el build se usa el CSV semilla de data/seed (para que el deploy nunca se rompa);
 * - en una revalidación se lanza el error y Next sigue sirviendo la última versión buena.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheLife("sheet");

  const useSheet = SHEET_ID !== "" && process.env.SHEET_DISABLED !== "1";
  const source = {} as Content["source"];

  async function load<T>(
    name: TabName,
    parse: (csv: string) => T[],
    minRows: number,
  ) {
    if (useSheet) {
      try {
        const rows = await fetchTab(name, parse, minRows);
        source[name] = "sheet";
        return rows;
      } catch (err) {
        if (!isBuild()) throw err;
        console.warn(
          `[contenido] ${(err as Error).message}. Uso data/seed/${name}.csv`,
        );
      }
    }
    source[name] = "seed";
    return readSeed(name, parse);
  }

  const [clases, eventos, docentes] = await Promise.all([
    load("clases", TABS.clases.parse, TABS.clases.minRows),
    load("eventos", TABS.eventos.parse, TABS.eventos.minRows),
    load("docentes", TABS.docentes.parse, TABS.docentes.minRows),
  ]);

  return { clases, eventos, docentes, today: todayAR(), source };
}
