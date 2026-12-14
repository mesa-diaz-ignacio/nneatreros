import Image from "next/image";
import Link from "next/link";
import { Cronologia } from "@/components/cronologia";
import { Entrada } from "@/components/entrada";
import { ArrowIcon } from "@/components/icons";
import { IndicePrensa, type Nota } from "@/components/indice-prensa";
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
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";

const COMPANIA = "/compania-nnea";
const PATH = `${COMPANIA}/cachivache`;
const TITLE = "Cachivache: obra de danza teatro sin palabras";
const DESCRIPTION =
  "Quince intérpretes, cero palabras: Cachivache, la obra de NNEA Danza Teatro sobre la memoria y los objetos. Estreno en Playa del Carmen y temporada en El Cubo.";

// La foto para compartir es `opengraph-image.jpg` de esta carpeta (con su alt en el .txt).
const OG = {
  url: `${PATH}/opengraph-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "El elenco de Cachivache, la obra de NNEA Danza Teatro, junto a un sillón rojo, un teléfono antiguo y un vestido amarillo",
};

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: OG,
});

// Todo lo que se cuenta acá sale de la pestaña Eventos, de research/press/summary.md (notas y
// ficha del Teatro El Cubo), de research/actualizacion-2026-12/summary.md y de la tarjeta de la
// obra en la home. Lo que no está confirmado (elenco, créditos técnicos, fechas de 2027) no va.
const AFICHE = {
  src: "/img/eventos/cachivache-el-cubo-2026.jpg",
  alt: "Una intérprete recostada en un sillón rojo que el resto del elenco de «Cachivache» sostiene en alto, en el Teatro El Cubo",
};

const FICHA = [
  { rotulo: "Compañía", dato: "NNEA Danza Teatro" },
  { rotulo: "Dirección", dato: "Natividad Figueroa y Natanael Viltes" },
  { rotulo: "En escena", dato: "Quince intérpretes, cero palabras" },
  { rotulo: "Duración", dato: "Unos 60 minutos" },
  {
    rotulo: "Estreno",
    dato: "17 de abril de 2026, Teatro de la Ciudad, Playa del Carmen",
  },
  {
    rotulo: "Temporada",
    dato: "Octubre de 2026, Teatro El Cubo, Buenos Aires",
  },
];

const FOTOS = [
  {
    src: "/img/compania/cachivache-cuerpos-apilados.jpg",
    alt: "El elenco de «Cachivache» posa junto a un sillón rojo, un teléfono antiguo sobre un mueble y un vestido amarillo en un maniquí",
  },
  {
    src: "/img/compania/cachivache-elenco-sillon-rojo.jpg",
    alt: "Los intérpretes de «Cachivache» apilados unos sobre otros encima de un sillón rojo, sobre una alfombra y frente a una pared antigua",
  },
  {
    src: "/img/compania/cachivache-sillon-rojo.jpg",
    alt: "Intérpretes de «Cachivache» de espaldas, reunidos alrededor de un sillón rojo bajo una luz cálida",
  },
  {
    src: "/img/compania/cachivache-luz-azul.jpg",
    alt: "Un intérprete de pie bajo un haz de luz azul, junto a una mesa de madera, en «Cachivache»",
  },
  {
    src: "/img/compania/cachivache-estructura-suspendida.jpg",
    alt: "El elenco de «Cachivache» mira hacia arriba, subido a unas sillas, bajo una estructura suspendida con luz violeta",
  },
  {
    src: "/img/compania/cachivache-elenco-amarillo.jpg",
    alt: "El elenco de «Cachivache» agrupado en el centro del escenario, con ropa en tonos amarillos y naranjas",
  },
];

// Las cuatro notas sobre la obra de «En los medios» (home), con las mismas fotos. `publicada`
// es la fecha de la nota según research/; va al marcado de reseñas.
const NOTAS: (Nota & { publicada: string })[] = [
  {
    medio: "Vive Click",
    titulo:
      "Últimas dos funciones de Cachivache: quince artistas, cero palabras y un final que nadie olvida",
    fecha: "Octubre 2026",
    publicada: "2026-10-20",
    url: "https://vive.click/ultimas-dos-funciones-de-cachivache-quince-artistas-cero-palabras-y-un-final-que-nadie-olvida/",
    img: "/img/prensa/cachivache-elenco-el-cubo-2026.jpg",
  },
  {
    medio: "Vive Click",
    titulo: "Cachivache: ¿Quién cuida al que sostiene todo?",
    fecha: "Octubre 2026",
    publicada: "2026-10-05",
    url: "https://vive.click/cachivache-quien-cuida-al-que-sostiene-todo-la-propuesta-de-danza-teatro-que-llena-el-cubo/",
    img: "/img/compania/cachivache-sillon-rojo.jpg",
  },
  {
    medio: "Moviendo Cultura",
    titulo: "Cachivache está de estreno en Buenos Aires",
    fecha: "Septiembre 2026",
    publicada: "2026-09-28",
    url: "https://moviendocultura.com.ar/cachivache-esta-de-estreno-en-buenos-aires/",
    img: "/img/eventos/cachivache-el-cubo-2026.jpg",
  },
  {
    medio: "Revista El Abasto",
    titulo: "Una obra de danza teatro que convierte los objetos en memoria",
    fecha: "Septiembre 2026",
    publicada: "2026-09-18",
    url: "https://cemba.com.ar/cachivache-en-el-cubo-del-abasto-una-obra-de-danza-teatro-que-convierte-los-objetos-en-memoria/",
    img: "/img/compania/cachivache-luz-azul.jpg",
  },
];

const VIVE_CLICK = NOTAS[0].url;
const MOVIENDO_CULTURA = NOTAS[2].url;

const linkClaro =
  "group -mb-2.5 inline-flex min-h-11 items-center gap-2 py-2.5 font-semibold text-caramelo hover:underline";
const enTexto =
  "font-semibold text-caramelo underline-offset-4 hover:underline";

const esDeCachivache = (e: Evento) =>
  /cachivache/i.test(`${e.obra} ${e.titulo}`);

export default async function CachivachePage() {
  const { eventos, today } = await getContent();
  const { proximos, pasados } = splitEventos(eventos, today);
  // Estreno, temporadas y lo que venga: de la más vieja a la más nueva (lo sin fecha, al final).
  const funciones = [
    ...pasados.filter(esDeCachivache).reverse(),
    ...proximos.filter(esDeCachivache),
  ].filter((e) => e.categoria === "obra" || e.categoria === "gira");
  const vienen = new Set(proximos.map((e) => e.id));

  const OBRA = `${absoluta(PATH)}#obra`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      NODO_ESTUDIO,
      {
        "@type": "CreativeWork",
        "@id": OBRA,
        name: "Cachivache",
        description: DESCRIPTION,
        genre: "Danza teatro",
        url: absoluta(PATH),
        mainEntityOfPage: absoluta(PATH),
        image: [absoluta(OG.url), ...FOTOS.map((f) => absoluta(f.src))],
        dateCreated: "2026",
        creator: DIRECTORES,
        producer: { "@id": ID_COMPANIA },
        // Solo notas publicadas y enlazadas; ninguna puso puntaje, así que no hay rating.
        review: NOTAS.map((n) => ({
          "@type": "Review",
          name: n.titulo,
          url: n.url,
          datePublished: n.publicada,
          author: { "@type": "Organization", name: n.medio },
          itemReviewed: { "@id": OBRA },
        })),
      },
      {
        "@type": "DanceGroup",
        "@id": ID_COMPANIA,
        name: "NNEA Danza Teatro",
        url: absoluta(COMPANIA),
        parentOrganization: { "@id": ID_ESTUDIO },
      },
      // Funciones confirmadas, con día cierto y sala. Las que ya pasaron no llevan entradas.
      ...funciones.filter(esFuncionMarcable).map((e) =>
        theaterEvent(e, {
          url: `${absoluta(PATH)}#funciones`,
          obra: OBRA,
          conEntradas: vienen.has(e.id),
        }),
      ),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "NNEA Danza Teatro",
            item: absoluta(COMPANIA),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Cachivache",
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
          id="cachivache"
          aria-labelledby="cachivache-title"
          className="on-dark grain bg-cafe-hondo text-papel"
        >
          {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
          <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
            <header data-reveal>
              <p className="kicker text-dorado">
                <Link
                  href={COMPANIA}
                  className="-my-3.5 inline-flex min-h-11 items-center hover:underline"
                >
                  NNEA Danza Teatro
                </Link>{" "}
                <span className="text-dorado/60">/</span> 2026
              </p>
              <h1
                id="cachivache-title"
                className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
              >
                <em className="text-dorado not-italic">Cachivache</em>
                <span className="mt-3 block text-[0.4em] leading-none text-papel/85">
                  Danza teatro sin palabras
                </span>
              </h1>
            </header>

            <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7" data-reveal>
                <p className="text-lg leading-relaxed text-papel/85">
                  «Cachivache» es una obra de danza teatro de NNEA, la compañía
                  de NNeatreros. Una familia intenta ordenar una vieja casa y
                  los recuerdos se mueven entre muebles, vestidos y objetos. En
                  escena hay quince intérpretes y ni una sola palabra.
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
                    src={AFICHE.src}
                    alt={AFICHE.alt}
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
          id="la-obra"
          aria-labelledby="la-obra-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">La obra</p>
                <h2
                  id="la-obra-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  La memoria{" "}
                  <em className="text-caramelo not-italic">de los objetos.</em>
                </h2>
              </div>
              <figure className="lg:col-span-5">
                <blockquote
                  cite={MOVIENDO_CULTURA}
                  className="font-serif text-2xl leading-snug italic"
                >
                  <span className="text-dorado">“</span>No es una obra sobre
                  cachivaches. Es una obra sobre todo aquello que decidimos
                  conservar.<span className="text-dorado">”</span>
                </blockquote>
                <figcaption className="mt-3 text-sm">
                  <a
                    href={MOVIENDO_CULTURA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enTexto}
                  >
                    Moviendo Cultura
                  </a>
                  <span className="text-tinta-suave">
                    {" "}
                    · septiembre de 2026
                  </span>
                </figcaption>
              </figure>
            </div>

            <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FOTOS.map((f, i) => (
                <li
                  key={f.src}
                  className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-arena"
                  data-reveal
                  style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                >
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 1280px) 395px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>

            {/* Cita destacada: la voz de la dirección, tomada de la nota de Vive Click. */}
            <figure
              className="mt-24 rounded-[2rem] bg-crema px-6 py-14 text-center sm:px-10 lg:py-20"
              data-reveal
            >
              <span
                aria-hidden="true"
                className="display block text-7xl text-dorado"
              >
                “
              </span>
              <blockquote
                cite={VIVE_CLICK}
                className="mx-auto max-w-3xl font-serif text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug italic text-balance"
              >
                No es un silencio vacío, sino uno lleno de presencia.
              </blockquote>
              <span
                aria-hidden="true"
                className="mx-auto mt-8 block h-px w-10 bg-caramelo"
              />
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">
                  Natividad Figueroa y Natanael Viltes
                </span>
                <span className="text-tinta-suave">
                  {" "}
                  · directores, en{" "}
                  <a
                    href={VIVE_CLICK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enTexto}
                  >
                    Vive Click
                  </a>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="funciones"
          aria-labelledby="funciones-title"
          className="grain bg-crema"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">Funciones / 2026</p>
                <h2
                  id="funciones-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  De Playa del Carmen{" "}
                  <em className="text-caramelo not-italic">al Abasto.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                El estreno fue en México, invitados por Todo por el Arte. En
                Buenos Aires hicimos temporada los sábados de octubre en el
                Teatro El Cubo, en el Abasto.
              </p>
            </div>

            <div className="mt-16">
              <Cronologia eventos={funciones} />
            </div>
          </div>
        </section>

        <section
          id="en-la-prensa"
          aria-labelledby="en-la-prensa-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">En los medios</p>
                <h2
                  id="en-la-prensa-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Lo que dijo{" "}
                  <em className="text-caramelo not-italic">la prensa.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Las notas que acompañaron el estreno en Buenos Aires y la
                temporada de «Cachivache» en El Cubo.
              </p>
            </div>
            <div className="mt-12" data-reveal>
              <IndicePrensa notas={NOTAS} />
            </div>

            <div className="mt-24" data-reveal>
              <p className="kicker text-caramelo">La compañía</p>
              <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
                Detrás de la obra, NNEA.
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
                «Cachivache» es una creación de NNEA Danza Teatro, la compañía
                que nació en NNeatreros, nuestro estudio de{" "}
                {SITE.address.locality}. Si querés saber de las próximas
                funciones, escribinos.
              </p>
              <Link href={COMPANIA} className={`${linkClaro} mt-2`}>
                Conocé la compañía y sus obras
                <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <div>
                <Entrada
                  href={whatsappLink(
                    "¡Hola! Vi la página de Cachivache y quiero saber de las próximas funciones.",
                  )}
                  size="lg"
                  tono="cafe"
                  className="mt-10"
                >
                  Contactanos
                </Entrada>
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
