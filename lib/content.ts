// Tipos y normalización de lo que llega de la Google Sheet (o de los CSV semilla).
// La planilla la edita gente del estudio: todo parser tolera mayúsculas, tildes,
// formatos de hora/fecha variados y celdas vacías, y descarta lo que no se puede usar.

import { csvToRecords, normalizeKey } from "./csv";

export const DIAS = [
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
  "domingo",
] as const;
export type Dia = (typeof DIAS)[number];

export const DIA_LABEL: Record<Dia, string> = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
  domingo: "Domingo",
};

export const GRUPOS = [
  "Babys",
  "Kids",
  "Preteens",
  "Teens",
  "Adultos",
] as const;
export const GRUPO_TODOS = "Todos";

export const CATEGORIAS = [
  "competencia",
  "tv",
  "show",
  "obra",
  "muestra",
  "gira",
  "formacion",
] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const CATEGORIA_LABEL: Record<Categoria, string> = {
  competencia: "Competencia",
  tv: "Televisión",
  show: "Show",
  obra: "Obra",
  muestra: "Muestra anual",
  gira: "Gira",
  formacion: "Formación",
};

export type Clase = {
  id: string;
  dia: Dia;
  /** "HH:MM" o null si la celda no se pudo leer */
  inicio: string | null;
  fin: string | null;
  disciplina: string;
  grupo: string;
  edades: string;
  docente: string;
  nivel: string;
  descripcion: string;
  confirmado: boolean;
};

export type Evento = {
  id: string;
  /** "YYYY-MM-DD" o null */
  fecha: string | null;
  /** Último día de una temporada o evento de varios días; null si es de un solo día */
  fechaFin: string | null;
  fechaTexto: string;
  categoria: Categoria;
  titulo: string;
  obra: string;
  lugar: string;
  ciudad: string;
  resultado: string;
  descripcion: string;
  imagen: string | null;
  link: string | null;
  linkTexto: string;
  destacado: boolean;
  confirmado: boolean;
};

export type Docente = {
  id: string;
  nombre: string;
  rol: string;
  disciplinas: string;
  bio: string;
  foto: string | null;
  instagram: string | null;
  orden: number;
};

const plain = (s: string) => normalizeKey(s).replace(/_/g, "");

export function parseBool(
  value: string | undefined,
  fallback: boolean,
): boolean {
  const v = plain(value ?? "");
  if (!v) return fallback;
  if (["si", "s", "yes", "y", "true", "x", "1", "ok", "verdadero"].includes(v))
    return true;
  if (["no", "n", "false", "0", "falso"].includes(v)) return false;
  return fallback;
}

export function parseDia(value: string): Dia | null {
  const v = plain(value);
  if (v.length < 2) return null;
  // con 2 letras ya se distinguen "ma"(rtes) y "mi"(ércoles)
  return (
    DIAS.find((d) => d.startsWith(v.slice(0, Math.min(v.length, 3)))) ?? null
  );
}

/** "Martes y jueves", "lun/mié", "lunes, miércoles" -> varios días. Vacío si alguno no se entiende. */
export function parseDias(value: string): Dia[] {
  const parts = value
    .split(/\s*(?:,|\/|;|\+|&|\by\b|\be\b)\s*/i)
    .filter((p) => p.trim() !== "");
  const dias = parts.map(parseDia);
  if (dias.length === 0 || dias.some((d) => d === null)) return [];
  return [...new Set(dias as Dia[])];
}

/** "18", "18:00", "18.30", "1830", "18 hs", "18:00:00", "6:30 pm" -> "HH:MM" */
export function parseHora(value: string): string | null {
  const v = value.trim().toLowerCase();
  const m = v.match(
    /^(\d{1,2})(?:[:.h]?(\d{2}))?(?::\d{2})?\s*(am|pm|a\.\s?m\.|p\.\s?m\.)?\s*(hs?|horas?)?\.?$/,
  );
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] ?? "0");
  const ampm = m[3]?.replace(/[\s.]/g, "");
  if (ampm === "pm" && h < 12) h += 12;
  if (ampm === "am" && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

/** "2026-12-20", "20/12/2026", "20-12-26", "20/12/2026 18:00:00" -> "YYYY-MM-DD" */
export function parseFecha(value: string): string | null {
  const v = value.trim();
  let y: number;
  let mo: number;
  let d: number;
  let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) {
    [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  } else {
    // Sheets exporta las celdas fecha-hora como "20/12/2026 18:00:00"
    m = v.match(
      /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?$/,
    );
    if (!m) return null;
    [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (y < 100) y += 2000;
  }
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== mo - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function canonicalGrupo(value: string): string {
  const v = plain(value);
  if (!v || ["todos", "todas", "todaslasedades", "libre"].includes(v))
    return GRUPO_TODOS;
  if (/^(bab|beb|nido|pequen|mini)/.test(v)) return "Babys";
  if (/^pre ?teen|^preteen|^preadol/.test(v)) return "Preteens";
  if (/^(kid|nin|infant|chic)/.test(v)) return "Kids";
  if (/^(teen|adolesc|juven)/.test(v)) return "Teens";
  if (/^adult/.test(v)) return "Adultos";
  return value.trim();
}

function canonicalCategoria(value: string): Categoria {
  const v = plain(value);
  if (/^(compet|certam|concurs|torneo|mundial)/.test(v)) return "competencia";
  if (/^(tv|tele)/.test(v)) return "tv";
  if (/^(obra|estreno|funcion|compania)/.test(v)) return "obra";
  if (/^muestra/.test(v)) return "muestra";
  if (/^(gira|viaje|internac)/.test(v)) return "gira";
  if (/^(forma|semin|taller|audic|intensiv)/.test(v)) return "formacion";
  return "show";
}

/** Solo http(s) o rutas locales. Links de Google Drive se pasan a su miniatura servible. */
export function safeImage(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  // "foto.jpg" o "img/x.jpg" no son URLs: sin esto terminarían como https://foto.jpg/
  if (!/^(https?:)?\/\/|^www\.|^drive\.google\.com/i.test(v)) return null;
  const url = safeUrl(v.startsWith("//") ? `https:${v}` : v);
  if (!url) return null;
  const drive = url.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/,
  );
  if (drive)
    return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1600`;
  return url;
}

export function safeUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.hostname.includes(".") ? u.toString() : null;
  } catch {
    return null;
  }
}

const INSTAGRAM_RESERVED = new Set([
  "p",
  "reel",
  "reels",
  "stories",
  "explore",
  "tv",
]);

export function parseInstagram(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const fromUrl = v.match(/instagram\.com\/([\w.]+)/i);
  const handle = (fromUrl ? fromUrl[1] : v).replace(/^@/, "");
  if (INSTAGRAM_RESERVED.has(handle.toLowerCase())) return null;
  return /^[\w.]{1,30}$/.test(handle) ? handle : null;
}

function slug(s: string): string {
  return normalizeKey(s).replace(/_/g, "-") || "item";
}

/** Garantiza ids únicos (las keys de React dependen de esto). */
function uniqueIds<T extends { id: string }>(items: T[]): T[] {
  const used = new Set<string>();
  return items.map((it) => {
    let id = it.id;
    // "dup", "dup", "dup-2" -> "dup", "dup-2"… y el tercero no puede volver a ser "dup-2"
    for (let n = 2; used.has(id); n++) id = `${it.id}-${n}`;
    used.add(id);
    return id === it.id ? it : { ...it, id };
  });
}

export function parseClases(csv: string): Clase[] {
  const out: Clase[] = [];
  for (const r of csvToRecords(csv)) {
    if (!parseBool(r.activo, true)) continue;
    const dias = parseDias(r.dia ?? "");
    const disciplina = r.disciplina ?? "";
    if (dias.length === 0 || !disciplina) continue;
    const inicio = parseHora(r.hora_inicio ?? r.inicio ?? r.hora ?? "");
    const fin = parseHora(r.hora_fin ?? r.fin ?? "");
    for (const dia of dias)
      out.push({
        id: slug(
          `${r.id || `${disciplina}-${inicio ?? ""}`}${dias.length > 1 || !r.id ? `-${dia}` : ""}`,
        ),
        dia,
        inicio,
        // un fin anterior al inicio es un error de carga: se muestra solo el inicio
        fin: inicio && fin && fin > inicio ? fin : null,
        disciplina,
        grupo: canonicalGrupo(r.grupo ?? ""),
        edades: r.edades ?? r.edad ?? "",
        docente: r.docente ?? r.profe ?? "",
        nivel: r.nivel ?? "",
        descripcion: r.descripcion ?? "",
        confirmado: parseBool(r.confirmado, true),
      });
  }
  return uniqueIds(sortClases(out));
}

export function sortClases(clases: Clase[]): Clase[] {
  return [...clases].sort(
    (a, b) =>
      DIAS.indexOf(a.dia) - DIAS.indexOf(b.dia) ||
      (a.inicio ?? "99").localeCompare(b.inicio ?? "99") ||
      a.disciplina.localeCompare(b.disciplina, "es"),
  );
}

export function parseEventos(csv: string): Evento[] {
  const out: Evento[] = [];
  for (const r of csvToRecords(csv)) {
    if (!parseBool(r.activo, true)) continue;
    const titulo = r.titulo ?? "";
    if (!titulo) continue;
    const fecha = parseFecha(r.fecha ?? "");
    const fechaFin = parseFecha(r.fecha_fin ?? r.hasta ?? "");
    out.push({
      id: slug(r.id || `${titulo}-${fecha ?? ""}`),
      fecha,
      fechaFin: fecha && fechaFin && fechaFin > fecha ? fechaFin : null,
      fechaTexto: r.fecha_texto ?? "",
      categoria: canonicalCategoria(r.categoria ?? ""),
      titulo,
      obra: r.obra ?? "",
      lugar: r.lugar ?? "",
      ciudad: r.ciudad ?? "",
      resultado: r.resultado ?? "",
      descripcion: r.descripcion ?? "",
      imagen: safeImage(r.imagen ?? ""),
      link: safeUrl(r.link ?? ""),
      linkTexto: r.link_texto ?? "",
      destacado: parseBool(r.destacado, false),
      confirmado: parseBool(r.confirmado, true),
    });
  }
  return uniqueIds(out);
}

export function parseDocentes(csv: string): Docente[] {
  const out: Docente[] = [];
  for (const [i, r] of csvToRecords(csv).entries()) {
    if (!parseBool(r.activo, true)) continue;
    const nombre = r.nombre ?? "";
    if (!nombre) continue;
    const orden = Number.parseFloat(r.orden ?? "");
    out.push({
      id: slug(r.id || nombre),
      nombre,
      rol: r.rol || "Docente",
      disciplinas: r.disciplinas ?? r.disciplina ?? "",
      bio: r.bio ?? "",
      foto: safeImage(r.foto ?? ""),
      instagram: parseInstagram(r.instagram ?? ""),
      orden: Number.isFinite(orden) ? orden : 1000 + i,
    });
  }
  return uniqueIds(out.sort((a, b) => a.orden - b.orden));
}

export const isDireccion = (d: Docente) => plain(d.rol).startsWith("direc");
export const isDocenteBase = (d: Docente) => plain(d.rol) === "docente";

/**
 * Próximos (desde hoy, ascendente) y pasados (por año descendente, después por fecha).
 * Sin fecha exacta: si fecha_texto trae un año posterior al actual va a próximos ("Febrero 2027");
 * si no, a pasados dentro de su año. Sin año en ningún lado: al final de pasados.
 */
export function splitEventos(eventos: Evento[], today: string) {
  const thisYear = today.slice(0, 4);
  // Una temporada en curso (fecha_fin >= hoy) sigue siendo "próxima".
  const isProximo = (e: Evento) =>
    e.fecha !== null ? (e.fechaFin ?? e.fecha) >= today : yearOf(e) > thisYear;
  // "9999" manda al final a los que no tienen fecha dentro de su grupo
  const asc = (e: Evento) => e.fecha ?? `${yearOf(e) || "9999"}-99`;
  const proximos = eventos
    .filter(isProximo)
    .sort((a, b) => asc(a).localeCompare(asc(b)));
  const pasados = eventos
    .filter((e) => !isProximo(e))
    .sort(
      (a, b) =>
        (yearOf(b) || "0000").localeCompare(yearOf(a) || "0000") ||
        (b.fecha ?? "").localeCompare(a.fecha ?? ""),
    );
  return { proximos, pasados };
}

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export function formatFecha(
  e: Pick<Evento, "fecha" | "fechaTexto">,
  withDay = true,
): string {
  if (e.fechaTexto) return e.fechaTexto;
  if (!e.fecha) return "";
  const [y, m, d] = e.fecha.split("-").map(Number);
  return withDay ? `${d} de ${MESES[m - 1]} de ${y}` : `${MESES[m - 1]} ${y}`;
}

export const yearOf = (e: Evento): string =>
  e.fecha?.slice(0, 4) ?? e.fechaTexto.match(/\d{4}/)?.[0] ?? "";

/** Fecha de hoy en Argentina, "YYYY-MM-DD". */
export function todayAR(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
