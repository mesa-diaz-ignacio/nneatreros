import Image from "next/image";
import Link from "next/link";
import { Cronologia } from "@/components/cronologia";
import { Entrada } from "@/components/entrada";
import { ArrowIcon } from "@/components/icons";
import { ListaFunciones } from "@/components/lista-funciones";
import { PageShell } from "@/components/page-shell";
import { type Evento, splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import {
  absoluta,
  DIRECTORES,
  esFuncionMarcable,
  ID_COMPANIA,
  ID_ESTUDIO,
  theaterEvent,
} from "@/lib/funciones";
import { IMG } from "@/lib/images";
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { instagramUrl, SITE, whatsappLink } from "@/lib/site";

const PATH = "/compania-nnea";
const CACHIVACHE = `${PATH}/cachivache`;
const TITLE = "NNEA Danza Teatro: compañía de danza teatro de Morón";
const DESCRIPTION =
  "NNEA Danza Teatro es la compañía profesional de NNeatreros, con dirección de Natividad Figueroa y Natanael Viltes. Obras, funciones y convocatoria.";

// La foto para compartir es `opengraph-image.jpg` de esta carpeta (con su alt en el .txt).
const OG = {
  url: `${PATH}/opengraph-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "La compañía NNEA Danza Teatro con sus directores, Natividad Figueroa y Natanael Viltes, en el centro, frente a una pared antigua",
};

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: OG,
});

// Todo lo que se cuenta acá sale de la pestaña Eventos, de research/ (prensa, Instagram y
// actualización de diciembre 2026) y de la sección Compañía de la home. Lo que no está
// confirmado (elenco, cuándo pasó a llamarse NNEA, fechas de 2027) no va.
const EQUIPO = {
  src: "/img/historia/equipo-nnea-2026.jpg",
  alt: "La compañía NNEA en 2026: bailarinas y bailarines alrededor de Natividad Figueroa y Natanael Viltes, frente a una pared antigua",
};

const FICHA = [
  { rotulo: "Dirección", dato: "Natividad Figueroa y Natanael Viltes" },
  { rotulo: "Lenguaje", dato: "Danza teatro" },
  { rotulo: "Desde", dato: "2023, primero como Ovejas Negras" },
  { rotulo: "Casa", dato: "NNeatreros, Morón" },
];

// Los mismos textos y fotos que las tarjetas de la sección Compañía de la home.
const OBRAS = [
  {
    key: "cachivache",
    title: "Cachivache",
    meta: "2026 · Playa del Carmen y Teatro El Cubo",
    text: "Una familia intenta ordenar una vieja casa y los recuerdos se mueven entre muebles, vestidos y objetos. Quince intérpretes, cero palabras.",
    foto: {
      src: IMG.compania.cachivache.src,
      alt: "Los intérpretes de «Cachivache» apilados unos sobre otros encima de un sillón rojo, sobre una alfombra y frente a una pared antigua",
    },
    href: CACHIVACHE,
  },
  {
    key: "vestigio",
    title: "Vestigio",
    meta: "2025 · Teatro Luxor · Pre Cosquín 2026",
    text: "Lo que queda cuando algo termina. Danza teatro con raíz folclórica, pensada para un elenco grande.",
    foto: IMG.compania.vestigio,
    href: null,
  },
  {
    key: "cuerpos",
    title: "Cuerpos",
    meta: "2026 · Concurso Internacional de Coreografía, México",
    text: "La pieza con la que representamos a Argentina en Playa del Carmen, y ganamos.",
    foto: IMG.compania.cuerpos,
    href: null,
  },
] as const;

// El camino de la compañía, en orden: filas de la pestaña Eventos (si una se da de baja, no sale).
const CAMINO = [
  "ovejas-negras-2022",
  "compania-ovejas-negras-2023",
  "vestigio-luxor-2025",
  "cachivache-estreno-mexico-2026",
  "mes-de-la-danza-2026",
  "cachivache-el-cubo-2026",
];
const CONVOCATORIA = "convocatoria-nnea-2027";

const linkClaro =
  "group -mb-2.5 inline-flex min-h-11 items-center gap-2 py-2.5 font-semibold text-caramelo hover:underline";

export default async function CompaniaPage() {
  const { eventos, today } = await getContent();
  const { proximos } = splitEventos(eventos, today);
  const funciones = proximos.filter((e) => e.categoria === "obra");
  const camino = CAMINO.flatMap((id) => eventos.find((e) => e.id === id) ?? []);
  const convocatoria = proximos.find((e) => e.id === CONVOCATORIA);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      NODO_ESTUDIO,
      {
        "@type": "DanceGroup",
        "@id": ID_COMPANIA,
        name: "NNEA Danza Teatro",
        alternateName: ["NNEA", "Compañía NNEA"],
        description: DESCRIPTION,
        url: absoluta(PATH),
        mainEntityOfPage: absoluta(PATH),
        image: [absoluta(OG.url), absoluta(EQUIPO.src)],
        foundingDate: "2023",
        founder: DIRECTORES.map((p) => ({ "@id": p["@id"] })),
        parentOrganization: { "@id": ID_ESTUDIO },
        location: {
          "@type": "Place",
          name: SITE.name,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${SITE.address.street}, ${SITE.address.floor}`,
            addressLocality: SITE.address.locality,
            addressRegion: "Provincia de Buenos Aires",
            postalCode: SITE.address.postalCode,
            addressCountry: SITE.address.country,
          },
        },
        knowsAbout: ["Danza teatro"],
        sameAs: [instagramUrl(SITE.instagramCompania)],
      },
      ...DIRECTORES.map((p) => ({
        ...p,
        jobTitle: "Dirección y coreografía",
        worksFor: { "@id": ID_ESTUDIO },
      })),
      // Solo las funciones que vienen, confirmadas y con día cierto y sala.
      ...funciones
        .filter(esFuncionMarcable)
        .map((e: Evento) =>
          theaterEvent(e, { url: `${absoluta(PATH)}#funciones` }),
        ),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "NNEA Danza Teatro",
            item: absoluta(PATH),
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <article>
        <section
          id="nnea"
          aria-labelledby="nnea-title"
          className="on-dark grain bg-cafe-hondo text-papel"
        >
          {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
          <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
            <header data-reveal>
              <p className="kicker text-dorado">
                La compañía <span className="text-dorado/60">/</span> Morón
              </p>
              <h1
                id="nnea-title"
                className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
              >
                NNEA
                <br />
                <em className="text-dorado not-italic">Danza Teatro</em>
              </h1>
            </header>

            <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7" data-reveal>
                <p className="text-lg leading-relaxed text-papel/85">
                  NNEA Danza Teatro es la compañía profesional de NNeatreros,
                  nuestro estudio de danza, teatro y acrobacia en Morón. La
                  dirigen Natividad Figueroa y Natanael Viltes. Su obra
                  «Cachivache» se estrenó en Playa del Carmen, México, y tuvo
                  temporada en el Teatro El Cubo, en Buenos Aires.
                </p>
                <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
                  {FICHA.map((f) => (
                    <div key={f.rotulo} className="min-w-0">
                      <dt className="kicker text-dorado">{f.rotulo}</dt>
                      <dd className="mt-3 font-serif text-2xl leading-tight">
                        {f.dato}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5" data-reveal>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cafe ring-1 ring-papel/10 sm:max-w-md lg:max-w-none">
                  <Image
                    src={EQUIPO.src}
                    alt={EQUIPO.alt}
                    fill
                    sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="obras"
          aria-labelledby="obras-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">Las obras</p>
                <h2
                  id="obras-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Danza teatro{" "}
                  <em className="text-caramelo not-italic">de autor.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Las creaciones de la compañía: de la raíz folclórica de
                «Vestigio» a la memoria y los objetos de «Cachivache».
              </p>
            </div>

            <div className="mt-16 grid gap-6 lg:grid-cols-12">
              {OBRAS.map((o, i) => {
                const big = i === 0;
                return (
                  <article
                    key={o.key}
                    className={`muescas group relative overflow-hidden bg-cafe-hondo text-papel on-dark ${
                      big
                        ? "min-h-[34rem] lg:col-span-7 lg:row-span-2"
                        : "min-h-[22rem] lg:col-span-5"
                    }`}
                    data-reveal
                  >
                    <Image
                      src={o.foto.src}
                      alt={o.foto.alt}
                      fill
                      sizes={
                        big
                          ? "(min-width: 1024px) 58vw, 100vw"
                          : "(min-width: 1024px) 42vw, 100vw"
                      }
                      className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo via-cafe-hondo/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="kicker text-dorado">{o.meta}</p>
                      <h3
                        className={`afiche mt-3 font-black ${big ? "text-7xl sm:text-8xl" : "text-6xl"}`}
                      >
                        {o.title}
                      </h3>
                      <p className="mt-3 max-w-lg leading-relaxed text-papel/85">
                        {o.text}
                      </p>
                      {o.href && (
                        <Link
                          href={o.href}
                          className="group/link mt-2 -mb-2.5 inline-flex min-h-11 items-center gap-2 py-2.5 font-semibold text-dorado hover:underline"
                        >
                          Conocé «{o.title}»
                          <ArrowIcon className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="camino"
          aria-labelledby="camino-title"
          className="grain bg-crema"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">El camino / Desde 2022</p>
                <h2
                  id="camino-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  De Ovejas Negras{" "}
                  <em className="text-caramelo not-italic">a NNEA.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                La compañía nació dentro del estudio. Primero fue una muestra
                anual, después un elenco con audición propia, y hoy lleva sus
                obras a teatros de Buenos Aires y de México.
              </p>
            </div>

            <div className="mt-16">
              <Cronologia eventos={camino} />
            </div>
          </div>
        </section>

        <section
          id="funciones"
          aria-labelledby="funciones-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">En escena</p>
                <h2
                  id="funciones-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Lo que <em className="text-caramelo not-italic">viene.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Las funciones de la compañía y cómo sumarte al elenco. Lo que se
                va confirmando lo contamos primero en Instagram.
              </p>
            </div>

            <div
              className="muescas mt-16 grid gap-10 bg-cafe p-7 text-papel sm:p-10 lg:grid-cols-12 on-dark"
              data-reveal
            >
              <div className="lg:col-span-6">
                <h3 className="afiche text-4xl font-black">
                  Próximas funciones
                </h3>
                {funciones.length > 0 ? (
                  <ListaFunciones funciones={funciones} />
                ) : (
                  <p className="mt-3 text-papel/80">
                    Estamos preparando lo que viene. Seguinos en Instagram para
                    enterarte primero.
                  </p>
                )}
              </div>
              <div className="border-t border-papel/15 pt-10 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <h3 className="afiche text-4xl font-black">
                  ¿Querés ser parte?
                </h3>
                {convocatoria ? (
                  <>
                    <p className="kicker mt-4 text-dorado">
                      Convocatoria abierta
                      {convocatoria.fechaTexto && (
                        <>
                          {" "}
                          <span className="text-dorado/60">/</span>{" "}
                          {convocatoria.fechaTexto}
                        </>
                      )}
                    </p>
                    <p className="mt-3 text-papel/80">
                      {convocatoria.descripcion}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-papel/80">
                    La compañía abre audiciones para sus nuevas creaciones.
                    Dejanos tu contacto y te avisamos.
                  </p>
                )}
                <Entrada
                  href={whatsappLink(
                    convocatoria
                      ? "¡Hola! Vi la convocatoria de NNEA Danza Teatro y quiero más info."
                      : "¡Hola! Quiero que me avisen de las próximas audiciones de NNEA Danza Teatro.",
                  )}
                  size="sm"
                  className="mt-6"
                >
                  Contactanos
                </Entrada>
              </div>
            </div>

            <div className="mt-24" data-reveal>
              <p className="kicker text-caramelo">
                {SITE.address.street} / {SITE.address.locality}
              </p>
              <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
                La compañía trabaja en el estudio.
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
                NNEA trabaja en NNeatreros, en {SITE.address.street},{" "}
                {SITE.address.floor}, {SITE.address.locality}: el mismo lugar
                donde damos clases de danza, teatro y acrobacia para chicos,
                adolescentes y adultos.
              </p>
              <div className="mt-4 flex flex-col items-start gap-x-10 sm:flex-row sm:flex-wrap">
                <a
                  href={instagramUrl(SITE.instagramCompania)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClaro}
                >
                  Seguí a @{SITE.instagramCompania} en Instagram
                  <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
                <Link href="/#clases" className={linkClaro}>
                  Ver las clases del estudio
                  <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD; se escapa "<" para que ningún dato de la planilla cierre el script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
