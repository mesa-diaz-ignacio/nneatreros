import { FAQ } from "@/components/sections/contacto";
import { DISCIPLINAS } from "@/lib/disciplinas";
import { instagramUrl, PREMIOS, SITE, whatsappLink, ZONA } from "@/lib/site";

// /llms.txt (https://llmstxt.org): un resumen del sitio en Markdown para asistentes de IA
// (ChatGPT, Claude, Perplexity…), con links a las páginas que conviene leer. Se arma con los mismos
// datos que el sitio para no desactualizarse. No toca la planilla: sale estático en el build.

const url = (path: string) => new URL(path, SITE.url).toString();
const { street, floor, locality } = SITE.address;

function llms(): string {
  const disciplinas = DISCIPLINAS.map(
    (d) => `- [${d.title}](${url(`/clases/${d.slug}`)}): ${d.resumen}`,
  );
  const preguntas = FAQ.map((f) => `- **${f.q}** ${f.a}`);

  return `# ${SITE.name}

> ${SITE.description}

${SITE.legalName}: estudio de danza, teatro y acrobacia en ${street}, ${floor}, ${locality} (Provincia de Buenos Aires, Argentina), fundado en ${SITE.foundedYear}. Tiene clases para chicos desde los 3 años, adolescentes y adultos, grupos de competencia y una compañía profesional, NNEA Danza Teatro. Recibe alumnos de ${ZONA.slice(1).join(", ")} y el resto del oeste del conurbano.

- Contacto e inscripción: por WhatsApp al ${SITE.whatsappDisplay} (${whatsappLink()}). Ahí se coordina la clase de prueba.
- Los precios no se publican: dependen de la disciplina y de las clases por semana, y se consultan por WhatsApp.
- Horarios: la grilla completa está en ${url("/clases")} y se actualiza desde la planilla del estudio.

## Clases

- [Clases de baile, teatro y acrobacia en Morón](${url("/clases")}): todas las disciplinas, con la grilla de horarios por día, grupo y edad.
${disciplinas.join("\n")}

## Premios y trayectoria

- [Martín Fierro de Oro de la Danza 2026](${url("/premios/martin-fierro-de-oro-2026")}): APTRA le entregó el Oro a NNeatreros en diciembre de 2026. La gala, la prensa y la historia del estudio.
- [Premios y trayectoria](${url("/competencias")}): competencias, televisión, giras y funciones, año por año.

${PREMIOS.map((p) => `- ${p}`).join("\n")}

## Compañía

- [NNEA Danza Teatro](${url("/compania-nnea")}): la compañía profesional del estudio, sus obras, funciones y convocatorias.
- [Cachivache](${url("/compania-nnea/cachivache")}): obra de danza teatro sin palabras, con quince intérpretes, sobre la memoria y los objetos.

## Contacto y cómo llegar

- [Dónde estamos](${url("/conocenos")}): dirección, cómo llegar, contacto y preguntas frecuentes.
- [Instagram del estudio](${instagramUrl(SITE.instagram)})
- [Instagram de la compañía](${instagramUrl(SITE.instagramCompania)})

## Preguntas frecuentes

${preguntas.join("\n")}

## Optional

- [Inicio](${url("/")}): la historia del estudio, las clases, la compañía y el Martín Fierro de Oro en una sola página.
- [Sitemap](${url("/sitemap.xml")})
`;
}

export function GET() {
  return new Response(llms(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
