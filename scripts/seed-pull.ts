// Actualiza data/seed/*.csv con el contenido actual de la Google Sheet.
// Así, si algún día la planilla no responde durante un deploy, el sitio cae a datos recientes.
// Uso: bun run seed:pull

import { writeFile } from "node:fs/promises";
import path from "node:path";
import { parseClases, parseDocentes, parseEventos } from "../lib/content";
import { fetchTabCsv, TAB_NAMES } from "../lib/sheet";

const PARSERS = {
  clases: parseClases,
  eventos: parseEventos,
  docentes: parseDocentes,
};

const results = await Promise.allSettled(
  TAB_NAMES.map(async (name) => {
    const csv = (await fetchTabCsv(name)).replace(/\r\n/g, "\n");
    const rows = PARSERS[name](csv).length;
    await writeFile(
      path.join("data", "seed", `${name}.csv`),
      csv.endsWith("\n") ? csv : `${csv}\n`,
    );
    return `${name}: ${rows} filas válidas`;
  }),
);

let failed = false;
for (const r of results) {
  if (r.status === "fulfilled") console.log(`✓ ${r.value}`);
  else {
    failed = true;
    console.error(`✗ ${(r.reason as Error).message}`);
  }
}
process.exit(failed ? 1 : 0);
