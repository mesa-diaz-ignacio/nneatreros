import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Entrada } from "@/components/entrada";
import { FilasEnlace } from "@/components/filas-enlace";
import { Horarios } from "@/components/horarios";
import { PageShell } from "@/components/page-shell";
import {
  type Clase,
  DIA_LABEL,
  DIAS,
  GRUPO_TODOS,
  GRUPOS,
  sortClases,
} from "@/lib/content";
import { getContent } from "@/lib/data";
import { clasesDe, DISCIPLINAS, getDisciplina } from "@/lib/disciplinas";
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ disciplina: string }> };

// Las diez páginas se prerenderizan enteras (generateStaticParams). La página lee `params` fuera de
// un <Suspense> para que un slug inexistente dé 404 de verdad (con Cache Components no hay
// dynamicParams = false); por eso queda fuera de la validación de navegación instantánea.
export const instant = false;

export function generateStaticParams() {
  return DISCIPLINAS.map((d) => ({ disciplina: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { disciplina } = await params;
  const d = getDisciplina(disciplina);
  if (!d) return {};
  return pageMeta({
    title: d.title,
    description: d.description,
    path: `/clases/${d.slug}`,
  });
}

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Lunes, jueves y sábado". */
function enumerar(items: string[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;
}

/** Para quién es, según la planilla: los grupos, o las edades cuando el grupo es «Todos». */
function paraQuien(clases: Clase[]): string[] {
  const grupos = new Set(
    clases.map((c) => c.grupo).filter((g) => g !== GRUPO_TODOS),
  );
  const orden = [
    ...GRUPOS.filter((g) => grupos.has(g)),
    ...[...grupos].filter((g) => !(GRUPOS as readonly string[]).includes(g)),
  ];
  if (orden.length > 0) return orden;
  const edades = new Set(
    clases.map((c) => c.edades).filter((e) => e && !/consultar/i.test(e)),
  );
  return [...edades];
}

/** "Teatro · Kids: miércoles de 17:30 a 20:30". */
function lineaHorario(c: Clase): string {
  const grupo = c.grupo !== GRUPO_TODOS ? ` · ${c.grupo}` : "";
  const dia = DIA_LABEL[c.dia].toLowerCase();
  const hora = c.inicio
    ? c.fin
      ? ` de ${c.inicio} a ${c.fin}`
      : ` a las ${c.inicio}`
    : ", horario a confirmar";
  const aConfirmar = c.inicio && !c.confirmado ? " (horario a confirmar)" : "";
  return `${c.disciplina}${grupo}: ${dia}${hora}${aConfirmar}`;
}

export default async function DisciplinaPage({ params }: Props) {
  const { disciplina } = await params;
  const d = getDisciplina(disciplina);
  if (!d) notFound();

  const { clases: todas } = await getContent();
  const clases = sortClases(clasesDe(d.slug, todas));

  const path = `/clases/${d.slug}`;
  const abs = (p: string) => `${SITE.url}${p}`;
  const quienes = paraQuien(clases);
  const dias = DIAS.filter((dia) => clases.some((c) => c.dia === dia)).map(
    (dia) => DIA_LABEL[dia],
  );
  const docentes = [...new Set(clases.map((c) => c.docente).filter(Boolean))];
  const lugar = `${SITE.address.street}, ${SITE.address.floor}, ${SITE.address.locality}`;

  const ficha = [
    { rotulo: "Para quién", dato: quienes.join(" · ") || "Edades a consultar" },
    ...(dias.length > 0
      ? [{ rotulo: "Días", dato: mayuscula(enumerar(dias).toLowerCase()) }]
      : []),
    ...(docentes.length > 0
      ? [{ rotulo: "Quién la da", dato: docentes.join(" · ") }]
      : []),
    { rotulo: "Dónde", dato: lugar },
  ];

  const relacionadas = d.relacionadas.flatMap((slug) => {
    const r = getDisciplina(slug);
    return r
      ? [
          {
            href: `/clases/${r.slug}`,
            titulo: mayuscula(r.nombre),
            texto: r.resumen,
          },
        ]
      : [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      NODO_ESTUDIO,
      {
        "@type": "Service",
        "@id": `${abs(path)}#servicio`,
        name: `Clases de ${d.nombre} en ${SITE.address.locality}`,
        serviceType: `Clases de ${d.nombre}`,
        description: d.description,
        url: abs(path),
        provider: { "@id": `${SITE.url}/#estudio` },
        areaServed: [
          { "@type": "City", name: "Morón" },
          {
            "@type": "AdministrativeArea",
            name: "Zona oeste del Gran Buenos Aires",
          },
        ],
        ...(quienes.length > 0 || d.edad
          ? {
              audience: {
                "@type": "PeopleAudience",
                ...(quienes.length > 0
                  ? { audienceType: quienes.join(", ") }
                  : {}),
                ...(d.edad?.min !== undefined
                  ? { suggestedMinAge: d.edad.min }
                  : {}),
                ...(d.edad?.max !== undefined
                  ? { suggestedMaxAge: d.edad.max }
                  : {}),
              },
            }
          : {}),
        ...(d.foto ? { image: abs(d.foto.src) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Clases",
            item: abs("/clases"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: mayuscula(d.nombre),
            item: abs(path),
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <article>
        <section
          id="disciplina"
          aria-labelledby="disciplina-title"
          className="on-dark grain bg-cafe-hondo text-papel"
        >
          {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
          <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
            <header data-reveal>
              <p className="kicker text-dorado">
                Clases <span className="text-dorado/60">/</span>{" "}
                {SITE.address.locality}
              </p>
              <h1
                id="disciplina-title"
                className="afiche mt-6 text-[clamp(3.4rem,11vw,9.5rem)] font-black"
              >
                {d.h1.antes && (
                  <>
                    {d.h1.antes}
                    <br />
                  </>
                )}
                <em className="text-dorado not-italic">{d.h1.em}</em>
                <span className="mt-3 block text-[0.4em] leading-none text-papel/85">
                  en {SITE.address.locality}
                </span>
              </h1>
            </header>

            <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7" data-reveal>
                <p className="text-lg leading-relaxed text-papel/85">
                  {d.bajada}
                </p>
                <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
                  {ficha.map((f) => (
                    <div key={f.rotulo} className="min-w-0">
                      <dt className="kicker text-dorado">{f.rotulo}</dt>
                      <dd className="mt-3 font-serif text-2xl leading-tight">
                        {f.dato}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {d.foto && (
                <div className="lg:col-span-5" data-reveal>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cafe ring-1 ring-papel/10 sm:max-w-md lg:max-w-none">
                    <Image
                      src={d.foto.src}
                      alt={d.foto.alt}
                      fill
                      sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                      loading="eager"
                      fetchPriority="high"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section
          id="de-que-se-trata"
          aria-labelledby="de-que-se-trata-title"
          className="grain bg-papel"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-32">
            <div className="lg:col-span-5" data-reveal>
              <p className="kicker text-caramelo">De qué se trata</p>
              <h2
                id="de-que-se-trata-title"
                className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
              >
                {d.texto.antes}{" "}
                <em className="text-caramelo not-italic">{d.texto.em}</em>
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7" data-reveal>
              {d.texto.parrafos.map((p, i) => (
                <p
                  key={p}
                  className={
                    i === 0
                      ? "text-lg leading-relaxed text-tinta-suave"
                      : "leading-relaxed text-tinta-suave"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section
          id="horarios"
          aria-labelledby="horarios-title"
          className="grain bg-crema"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="mb-8 grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">Horarios</p>
                <h2
                  id="horarios-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Días y <em className="text-caramelo not-italic">grupos.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Las clases de {d.nombre} de esta semana. Tocá{" "}
                <strong className="font-semibold text-tinta">
                  Contactanos
                </strong>{" "}
                en cualquiera y te llega el mensaje armado por WhatsApp.
              </p>
            </div>
            <Horarios clases={clases} sinDisciplina />
          </div>
        </section>

        <section
          id="preguntas"
          aria-labelledby="preguntas-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4" data-reveal>
                <p className="kicker text-caramelo">Preguntas frecuentes</p>
                <h2
                  id="preguntas-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Antes de{" "}
                  <em className="text-caramelo not-italic">anotarte.</em>
                </h2>
              </div>
              <ol className="border-t border-cafe/15 lg:col-span-8" data-reveal>
                {clases.length > 0 && (
                  <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-cafe/15 py-6">
                    <span className="kicker text-caramelo">01</span>
                    <div>
                      <h3 className="font-serif text-xl leading-snug sm:text-2xl">
                        ¿Qué días y en qué horario hay clases de {d.nombre}?
                      </h3>
                      <ul className="mt-3 space-y-1 leading-relaxed text-tinta-suave">
                        {clases.map((c) => (
                          <li key={c.id}>{lineaHorario(c)}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                )}
                {d.preguntas.map((f, i) => (
                  <li
                    key={f.q}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-cafe/15 py-6"
                  >
                    <span className="kicker text-caramelo">
                      {String(i + (clases.length > 0 ? 2 : 1)).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl leading-snug sm:text-2xl">
                        {f.q}
                      </h3>
                      <p className="mt-3 leading-relaxed text-tinta-suave">
                        {f.a}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-24">
              <div data-reveal>
                <p className="kicker text-caramelo">Seguí mirando</p>
                <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
                  Otras clases del estudio.
                </h2>
              </div>
              <div className="mt-10" data-reveal>
                <FilasEnlace
                  filas={[
                    ...relacionadas,
                    {
                      href: "/clases",
                      titulo: "Todas las clases",
                      texto:
                        "Las disciplinas del estudio y la grilla semanal completa.",
                    },
                    {
                      href: "/conocenos",
                      titulo: "Conocenos",
                      texto: `Dónde queda el estudio, cómo llegar a ${SITE.address.street} y lo que conviene saber antes de la primera clase.`,
                    },
                  ]}
                />
              </div>
            </div>

            <div className="mt-24" data-reveal>
              <p className="kicker text-caramelo">
                {SITE.address.street} / {SITE.address.locality}
              </p>
              <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
                Vení a probar una clase.
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
                Escribinos por WhatsApp y te contamos si hay lugar, cuál es tu
                grupo y cuánto sale. Estamos en {lugar}.
              </p>
              <Entrada
                href={whatsappLink(
                  `¡Hola! Quiero info sobre las clases de ${d.nombre} de NNeatreros.`,
                )}
                size="lg"
                tono="cafe"
                className="mt-10"
              >
                Contactanos
              </Entrada>
            </div>
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD de la página; se escapa "<" igual que en la home
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
