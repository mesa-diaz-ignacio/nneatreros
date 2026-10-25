import { describe, expect, spyOn, test } from "bun:test";
import {
  canonicalGrupo,
  mesAnioTexto,
  parseBool,
  parseClases,
  parseDia,
  parseDias,
  parseDocentes,
  parseEventos,
  parseFecha,
  parseHora,
  parseInstagram,
  safeImage,
  safeUrl,
  splitEventos,
  todayAR,
} from "./content";
import { parseCsv } from "./csv";
import { fetchTabCsv } from "./sheet";
import { siteUrl } from "./site";

describe("parseCsv", () => {
  test("comillas, comas y saltos de línea dentro de celdas, BOM y CRLF", () => {
    const csv = '﻿a,b\r\n"hola, ""che""","línea 1\nlínea 2"\r\n';
    expect(parseCsv(csv)).toEqual([
      ["a", "b"],
      ['hola, "che"', "línea 1\nlínea 2"],
    ]);
  });
  test("última fila sin salto de línea", () => {
    expect(parseCsv("a\n1")).toEqual([["a"], ["1"]]);
  });
});

describe("parsers de celdas", () => {
  test("días con tildes, mayúsculas y abreviaturas", () => {
    expect(parseDia("Miércoles")).toBe("miercoles");
    expect(parseDia("MAR")).toBe("martes");
    expect(parseDia("sáb")).toBe("sabado");
    expect(parseDia("m")).toBeNull();
    expect(parseDia("feriado")).toBeNull();
  });
  test("horas en formatos variados", () => {
    expect(parseHora("18")).toBe("18:00");
    expect(parseHora("9:30")).toBe("09:30");
    expect(parseHora("18.30 hs")).toBe("18:30");
    expect(parseHora("18:00:00")).toBe("18:00");
    expect(parseHora("6:30 pm")).toBe("18:30");
    expect(parseHora("12 am")).toBe("00:00");
    expect(parseHora("25:00")).toBeNull();
    expect(parseHora("a confirmar")).toBeNull();
  });
  test("fechas ISO y argentinas, y fechas imposibles", () => {
    expect(parseFecha("2026-12-20")).toBe("2026-12-20");
    expect(parseFecha("20/12/2026")).toBe("2026-12-20");
    expect(parseFecha("1/9/19")).toBe("2019-09-01");
    expect(parseFecha("2026-12-20 0:00:00")).toBe("2026-12-20");
    expect(parseFecha("31/02/2026")).toBeNull();
    expect(parseFecha("diciembre")).toBeNull();
  });
  test("booleanos con valor por defecto", () => {
    expect(parseBool("Sí", false)).toBe(true);
    expect(parseBool("no", true)).toBe(false);
    expect(parseBool("", true)).toBe(true);
    expect(parseBool("quizás", false)).toBe(false);
  });
  test("grupos con sinónimos", () => {
    expect(canonicalGrupo("niños")).toBe("Kids");
    expect(canonicalGrupo("Pre teens")).toBe("Preteens");
    expect(canonicalGrupo("adolescentes")).toBe("Teens");
    expect(canonicalGrupo("Adultos")).toBe("Adultos");
    expect(canonicalGrupo("")).toBe("Todos");
    expect(canonicalGrupo("Nido")).toBe("Babys");
  });
  test("urls: solo http(s), sin javascript:", () => {
    expect(safeUrl("javascript:alert(1)")).toBeNull();
    expect(safeUrl("teatroelcubo.com.ar/event/1")).toBe(
      "https://teatroelcubo.com.ar/event/1",
    );
    expect(safeUrl("data:text/html,hola")).toBeNull();
    expect(safeImage("/img/x.jpg")).toBe("/img/x.jpg");
    expect(safeImage("//evil.com/x.jpg")).toBe("https://evil.com/x.jpg");
    expect(
      safeImage(
        "https://drive.google.com/file/d/1AbCdEfGhIjKlMn/view?usp=sharing",
      ),
    ).toBe("https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMn&sz=w1600");
  });
  test("instagram desde @, handle o URL", () => {
    expect(parseInstagram("@nathanviil")).toBe("nathanviil");
    expect(parseInstagram("https://www.instagram.com/natividadfigueroa/")).toBe(
      "natividadfigueroa",
    );
    expect(parseInstagram("no es un handle!")).toBeNull();
  });
});

describe("parseClases", () => {
  const header =
    "id,dia,hora_inicio,hora_fin,disciplina,grupo,edades,docente,nivel,descripcion,activo,confirmado\n";
  test("ordena por día y hora, descarta inactivas e inválidas", () => {
    const csv =
      header +
      "a,jueves,19:00,20:00,Jazz,Teens,,,,,SI,SI\n" +
      "b,lunes,18:00,17:00,Telas,Kids,,,,,,NO\n" +
      "c,martes,10:00,11:00,Clásico,Adultos,,,,,NO,SI\n" +
      "d,feriado,10:00,11:00,Nada,Adultos,,,,,SI,SI\n" +
      "e,lunes,,,Teatro,,,,,,,\n";
    const out = parseClases(csv);
    expect(out.map((c) => c.id)).toEqual(["b", "e", "a"]);
    expect(out[0].fin).toBeNull(); // fin anterior al inicio
    expect(out[0].confirmado).toBe(false);
    expect(out[1].inicio).toBeNull();
    expect(out[1].grupo).toBe("Todos");
  });
  test("encabezados escritos a mano", () => {
    const out = parseClases("Día,Hora inicio,Disciplina\nLunes,18,Jazz\n");
    expect(out[0]).toMatchObject({
      dia: "lunes",
      inicio: "18:00",
      disciplina: "Jazz",
    });
  });
  test("ids repetidos se desambiguan", () => {
    const out = parseClases("id,dia,disciplina\nx,lunes,Jazz\nx,martes,Jazz\n");
    expect(new Set(out.map((c) => c.id)).size).toBe(2);
  });
});

describe("eventos y docentes", () => {
  test("splitEventos separa próximos y pasados", () => {
    const eventos = parseEventos(
      "titulo,fecha\nViejo,2019-09-01\nHoy,2026-10-25\nFuturo,2026-12-20\nSin fecha,\n",
    );
    const { proximos, pasados } = splitEventos(eventos, "2026-10-25");
    expect(proximos.map((e) => e.titulo)).toEqual(["Hoy", "Futuro"]);
    expect(pasados.map((e) => e.titulo)).toEqual(["Viejo", "Sin fecha"]);
  });
  test("categorías desconocidas caen en show, links inseguros se descartan", () => {
    const [e] = parseEventos(
      'titulo,categoria,link\nX,Certamen,"javascript:alert(1)"\n',
    );
    expect(e.categoria).toBe("competencia");
    expect(e.link).toBeNull();
  });
  test("docentes ordenados por orden, sin orden al final", () => {
    const out = parseDocentes("nombre,orden\nB,\nA,1\nC,2\n");
    expect(out.map((d) => d.nombre)).toEqual(["A", "C", "B"]);
  });
});

test("todayAR usa la zona horaria de Argentina", () => {
  // 02:00 UTC del 26/10 son las 23:00 del 25/10 en Buenos Aires
  expect(todayAR(new Date("2026-10-26T02:00:00Z"))).toBe("2026-10-25");
});

describe("casos de la revisión", () => {
  test("varios días en una celda generan una clase por día", () => {
    const out = parseClases(
      "id,dia,hora_inicio,disciplina\njazz,Martes y jueves,18,Jazz\nx,lun/mié,10,Telas\nmal,lunes y feriado,10,Nada\n",
    );
    expect(out.map((c) => `${c.id}:${c.dia}`)).toEqual([
      "x-lunes:lunes",
      "jazz-martes:martes",
      "x-miercoles:miercoles",
      "jazz-jueves:jueves",
    ]);
  });
  test("hora sin separador y fecha-hora como la exporta Sheets", () => {
    expect(parseHora("1830")).toBe("18:30");
    expect(parseHora("930")).toBe("09:30");
    expect(parseFecha("20/12/2026 18:00:00")).toBe("2026-12-20");
  });
  test("urls sin dominio e instagram de posts", () => {
    expect(safeUrl("instagram")).toBeNull();
    expect(parseInstagram("instagram.com/p/XYZ")).toBeNull();
    expect(parseInstagram("https://www.instagram.com/reel/abc/")).toBeNull();
  });
  test("eventos sin fecha exacta: años agrupados y futuros a próximos", () => {
    const eventos = parseEventos(
      "titulo,fecha,fecha_texto\nA,2026-01-10,\nB,2019-05-01,\nC,,Verano 2026\nD,,Febrero 2027\nE,,\n",
    );
    const { proximos, pasados } = splitEventos(eventos, "2026-10-25");
    // "Verano 2026" sin mes: el año en curso cuenta como pasado
    expect(proximos.map((e) => e.titulo)).toEqual(["D"]);
    expect(pasados.map((e) => e.titulo)).toEqual(["A", "C", "B", "E"]);
  });
});

describe("casos del QA", () => {
  test("ids repetidos no chocan con un id existente", () => {
    const out = parseClases(
      "id,dia,disciplina\ndup,lunes,A\ndup,lunes,B\ndup-2,lunes,C\n",
    );
    expect(new Set(out.map((c) => c.id)).size).toBe(3);
  });
  test("una temporada en curso sigue en próximos", () => {
    const ev = parseEventos(
      "titulo,fecha,fecha_fin\nTemporada,2026-10-03,2026-10-31\n",
    );
    expect(splitEventos(ev, "2026-10-25").proximos).toHaveLength(1);
    expect(splitEventos(ev, "2026-11-01").pasados).toHaveLength(1);
  });
  test("rutas de imagen relativas o sueltas se descartan", () => {
    expect(safeImage("foto.jpg")).toBeNull();
    expect(safeImage("img/eventos/x.jpg")).toBeNull();
    expect(safeImage("www.example.com/x.jpg")).toBe(
      "https://www.example.com/x.jpg",
    );
  });
});

describe("edge cases de la capa de datos", () => {
  test("rangos de días se expanden en el orden de la semana", () => {
    expect(parseDias("Lunes a viernes")).toEqual([
      "lunes",
      "martes",
      "miercoles",
      "jueves",
      "viernes",
    ]);
    expect(parseDias("Mar-Jue")).toEqual(["martes", "miercoles", "jueves"]);
    expect(parseDias("Lunes - Miércoles")).toEqual([
      "lunes",
      "martes",
      "miercoles",
    ]);
    expect(parseDias("lun–mié y sábado")).toEqual([
      "lunes",
      "martes",
      "miercoles",
      "sabado",
    ]);
    expect(parseDias("de jueves al sábado")).toEqual([
      "jueves",
      "viernes",
      "sabado",
    ]);
    expect(parseDias("sábado a lunes")).toEqual(["sabado", "domingo", "lunes"]);
    expect(parseDias("lunes a feriado")).toEqual([]);
  });
  test("parseDia exige un día o un prefijo válido", () => {
    expect(parseDia("lunesito")).toBeNull();
    expect(parseDia("marzo")).toBeNull();
    expect(parseDia("juernes")).toBeNull();
    expect(parseDia("mié")).toBe("miercoles");
    expect(parseDia("Sábados")).toBe("sabado");
    expect(parseDia("vie.")).toBe("viernes");
  });
  test("una comilla a mitad de celda es literal; una sin cerrar es error", () => {
    expect(parseCsv('a,b\nTV 12" pulgadas,x\n')).toEqual([
      ["a", "b"],
      ['TV 12" pulgadas', "x"],
    ]);
    expect(() => parseCsv('a,b\n"sin cerrar,x\n')).toThrow();
  });
  test("urls con puerto y sin esquema; imágenes locales sin query ni hash", () => {
    expect(safeUrl("www.passline.com:443/x")).toBe(
      "https://www.passline.com/x",
    );
    expect(safeUrl("passline.com:8080/x")).toBe("https://passline.com:8080/x");
    expect(safeUrl("mailto:a@b.com")).toBeNull();
    expect(safeImage("/img/x.jpg?v=2")).toBe("/img/x.jpg");
    expect(safeImage("/img/x.jpg#foto")).toBe("/img/x.jpg");
  });
  test("fecha que no se entiende avisa en el log", () => {
    const warn = spyOn(console, "warn").mockImplementation(() => {});
    const [e] = parseEventos("titulo,fecha\nX,el 20 de diciembre\nY,\n");
    expect(e.fecha).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
  test("sin fecha exacta se usa el mes de fecha_texto", () => {
    expect(mesAnioTexto("Diciembre 2026")).toEqual({ anio: "2026", mes: "12" });
    expect(mesAnioTexto("setiembre de 2026")).toEqual({
      anio: "2026",
      mes: "09",
    });
    expect(mesAnioTexto("Temporada 2026")).toEqual({ anio: "2026", mes: "" });
    // En un rango vale el final: "Marzo a mayo" sigue próximo en abril.
    expect(mesAnioTexto("Marzo a mayo 2026")).toEqual({
      anio: "2026",
      mes: "05",
    });
    expect(mesAnioTexto("Diciembre 2026 a enero 2027")).toEqual({
      anio: "2027",
      mes: "01",
    });
    const rango = parseEventos("titulo,fecha_texto\nGira,Marzo a mayo 2026\n");
    expect(splitEventos(rango, "2026-04-01").proximos).toHaveLength(1);
    expect(splitEventos(rango, "2026-06-01").pasados).toHaveLength(1);
    const eventos = parseEventos(
      "titulo,fecha,fecha_texto\nDic,,Diciembre 2026\nOct,,Octubre 2026\nSep,,Septiembre 2026\nAnio,,2026\nViejo,,2025\nFecha,2026-11-10,\n",
    );
    const { proximos, pasados } = splitEventos(eventos, "2026-10-25");
    expect(proximos.map((e) => e.titulo)).toEqual(["Oct", "Fecha", "Dic"]);
    expect(pasados.map((e) => e.titulo)).toEqual(["Sep", "Anio", "Viejo"]);
  });
});

test("siteUrl tolera vacío, sin protocolo y barra final", () => {
  expect(siteUrl("")).toBe("https://nneatreros.vercel.app");
  expect(siteUrl(undefined)).toBe("https://nneatreros.vercel.app");
  expect(siteUrl("nneatreros.com.ar")).toBe("https://nneatreros.com.ar");
  expect(siteUrl("https://nneatreros.com.ar/")).toBe(
    "https://nneatreros.com.ar",
  );
  expect(siteUrl("http://localhost:3001/")).toBe("http://localhost:3001");
});

test("una columna clave renombrada hace fallar la pestaña", async () => {
  const fetchOrig = globalThis.fetch;
  const csv = (body: string) =>
    (async () =>
      new Response(body, {
        headers: { "content-type": "text/csv" },
      })) as unknown as typeof fetch;
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  try {
    globalThis.fetch = csv("titulo,Fecha,Activa\nX,2026-12-20,SI\n");
    await expect(fetchTabCsv("eventos")).rejects.toThrow(/activo/);
    globalThis.fetch = csv("dia,disciplina,activo,Inicio\nlunes,Jazz,SI,18\n");
    await expect(fetchTabCsv("clases")).resolves.toContain("Jazz");
    expect(warn).toHaveBeenCalled(); // faltan hora_fin, grupo…
  } finally {
    globalThis.fetch = fetchOrig;
    warn.mockRestore();
  }
});
