// Acceso a la Google Sheet del estudio. Sin dependencias de Next: lo usan el sitio (lib/data.ts)
// y el script que actualiza los CSV semilla (scripts/seed-pull.ts).

import { csvToRecords } from "./csv";

// La planilla tiene que estar compartida como "Cualquier persona con el enlace: lector".
// Se lee cada pestaña por su gid con el export CSV, que devuelve los valores tal como se ven.
export const SHEET_ID =
  process.env.SHEET_ID ?? "1F1UeYBfb7D0pCTTRXCjwYnSAbdms2bCKSUEz9aZpjcQ";

export const TABS = {
  clases: {
    gid: process.env.SHEET_GID_CLASES ?? "605992978",
    minRows: 1,
    required: ["dia", "disciplina"],
  },
  eventos: {
    gid: process.env.SHEET_GID_EVENTOS ?? "1892895341",
    minRows: 1,
    required: ["titulo"],
  },
  docentes: {
    gid: process.env.SHEET_GID_DOCENTES ?? "403973806",
    minRows: 0,
    required: ["nombre"],
  },
} as const;

export type TabName = keyof typeof TABS;
export const TAB_NAMES = Object.keys(TABS) as TabName[];

/** CSV crudo de una pestaña, validado. Lanza si la planilla no responde o la pestaña parece rota. */
export async function fetchTabCsv(name: TabName): Promise<string> {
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
  const text = await res.text();
  // Una pestaña sin filas casi siempre es un error de edición (se borró todo o se renombró una
  // columna): mejor seguir con la versión anterior. En cambio, filas existentes pero todas con
  // activo = NO es una decisión del estudio (receso) y se respeta.
  const records = csvToRecords(text);
  if (records.length < TABS[name].minRows)
    throw new Error(`Sheet "${name}": sin filas`);
  const missing = TABS[name].required.filter(
    (k) => records.length > 0 && !(k in records[0]),
  );
  if (missing.length > 0)
    throw new Error(`Sheet "${name}": faltan columnas ${missing.join(", ")}`);
  return text;
}
