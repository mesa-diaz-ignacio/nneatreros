import Image from "next/image";
import Link from "next/link";
import { Entrada } from "@/components/entrada";
import { ArrowIcon } from "@/components/icons";
import { IndicePrensa, type Nota } from "@/components/indice-prensa";
import { PageShell } from "@/components/page-shell";
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";

const PATH = "/premios/martin-fierro-de-oro-2026";
const TITLE = "Martín Fierro de Oro de la Danza 2026";
const DESCRIPTION =
  "APTRA entregó el Martín Fierro de Oro de la Danza 2026 a NNeatreros, estudio de Morón. La gala, la apertura y casi 20 años de trabajo independiente.";
const PUBLICADO = "2026-12-13T00:00:00-03:00";

// La foto para compartir es `opengraph-image.jpg` de esta carpeta (con su alt en el .txt).
const OG = {
  url: `${PATH}/opengraph-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Natividad Figueroa y Natanael Viltes, directores de NNeatreros, con la estatuilla del Martín Fierro de Oro de la Danza 2026",
};

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: OG,
});

// Todo lo que se cuenta acá sale de research/actualizacion-2026-12/summary.md (con sus fuentes)
// y de la pestaña Eventos. Lo que no está confirmado (obra premiada, categorías 2026) no va.
const FOTOS = {
  estatuilla: {
    src: "/img/eventos/martin-fierro-oro-2026.jpg",
    alt: "La estatuilla del Martín Fierro de Oro de Danza sobre la alfombra roja, delante del cartel de APTRA",
  },
  apertura: {
    src: "/img/eventos/apertura-martin-fierro-2026.jpg",
    alt: "Bailarinas y bailarines de NNeatreros en escena, a contraluz, durante la apertura de la gala del Martín Fierro de la Danza 2026",
  },
  oro: {
    src: "/img/prensa/martin-fierro-oro-2026-estatuilla.jpg",
    alt: "Natividad Figueroa y Natanael Viltes sonríen con la estatuilla del Martín Fierro de Oro en la mano, en el auditorio después de la gala",
  },
  alfombra: {
    src: "/img/prensa/martin-fierro-oro-2026-gala.jpg",
    alt: "Natividad Figueroa y Natanael Viltes en la alfombra roja de los Martín Fierro de la Danza 2026",
  },
  estatuillas2025: {
    src: "/img/eventos/martin-fierro-danza-2025.jpg",
    alt: "Bailarinas y bailarines del estudio, de gala, posan con las cuatro estatuillas del Martín Fierro de la Danza 2025 en el piso",
  },
};

const FICHA = [
  { rotulo: "Premio", dato: "Martín Fierro de Oro de la Danza 2026" },
  { rotulo: "Lo entrega", dato: "APTRA" },
  { rotulo: "Cuándo", dato: "7 de diciembre de 2026" },
  { rotulo: "Dónde", dato: "Palacio Libertad, Buenos Aires" },
];

const CATEGORIAS_2025 = [
  "Ensamble Infantil Destacado en Danza Académica",
  "Ensamble Juvenil Destacado en Danza Escénica y Académica",
  "Ensamble Juvenil Destacado en Danza Libre",
  "Ensamble Mixto Destacado en Danza Libre",
];

const HITOS = [
  {
    kicker: "2022",
    titulo: "Campeones del Mundial Danza Tu Danza",
    texto:
      "«Vibra» se consagró campeona del Mundial de Danza Jazz en Villa Carlos Paz.",
  },
  {
    kicker: "2023",
    titulo: "Finalistas de Got Talent Argentina",
    texto:
      "Pasamos las audiciones con «Urge» y llegamos a la final con «Trotamundos».",
  },
  {
    kicker: "2026",
    titulo: "Final del Pre Cosquín",
    texto:
      "Llegamos por primera vez a la final, en la Plaza Próspero Molina, con «Naufragio».",
  },
];

// Las mismas dos notas (y fotos) que abren «En los medios» en la home.
const NOTAS: Nota[] = [
  {
    medio: "El1",
    titulo: "Martín Fierro de Danza 2026: una escuela de Morón obtuvo el oro",
    fecha: "Diciembre 2026",
    url: "https://el1.com.ar/cultura/martin-fierro-de-danza-2026-una-escuela-de-moron-obtuvo-el-oro/",
    img: "/img/prensa/martin-fierro-oro-2026-estatuilla.jpg",
  },
  {
    medio: "Viví el Oeste",
    titulo:
      "El Martín Fierro de Oro de Danza fue para una escuela de Morón: “Estamos muy felices”",
    fecha: "Diciembre 2026",
    url: "https://www.vivieloeste.com.ar/noticias/2026/12/09/84630-el-martin-fierro-de-oro-de-la-danza-fue-para-una-escuela-de-moron-estamos-muy-felices",
    img: "/img/prensa/martin-fierro-oro-2026-gala.jpg",
  },
];

const VIVI_EL_OESTE = NOTAS[1].url;
const LA_NACION =
  "https://www.lanacion.com.ar/espectaculos/homenaje-a-cibrian-doble-ceremonia-y-lourdes-sanchez-y-marcelo-iripino-en-la-conduccion-como-seran-nid26112026/";
const DIARIO_DE_CULTURA =
  "https://www.diariodecultura.com.ar/teatro-y-danza/ganadores-emocion-y-perlitas-del-primer-martin-fierro-de-la-danza-eleonora-cassano-y-julio-bocca-ausente-se-llevaron-el-oro/";

const linkClaro =
  "group -mb-2.5 inline-flex min-h-11 items-center gap-2 py-2.5 font-semibold text-caramelo hover:underline";
const enTexto =
  "font-semibold text-caramelo underline-offset-4 hover:underline";

export default function MartinFierroDeOroPage() {
  const abs = (path: string) => `${SITE.url}${path}`;
  const ESTUDIO = { "@id": `${SITE.url}/#estudio` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      NODO_ESTUDIO,
      {
        "@type": "Article",
        "@id": `${abs(PATH)}#articulo`,
        headline: `${TITLE}: el Oro fue para NNeatreros, de Morón`,
        description: DESCRIPTION,
        inLanguage: "es-AR",
        datePublished: PUBLICADO,
        dateModified: PUBLICADO,
        mainEntityOfPage: abs(PATH),
        image: [
          abs(OG.url),
          abs(FOTOS.estatuilla.src),
          abs(FOTOS.oro.src),
          abs(FOTOS.estatuillas2025.src),
        ],
        author: ESTUDIO,
        publisher: ESTUDIO,
        about: ESTUDIO,
        citation: NOTAS.map((n) => n.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Premios y trayectoria",
            item: abs("/competencias"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Martín Fierro de Oro 2026",
            item: abs(PATH),
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <article>
        <section
          id="oro-2026"
          aria-labelledby="oro-2026-title"
          className="on-dark grain bg-cafe-hondo text-papel"
        >
          {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
          <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
            <header data-reveal>
              <p className="kicker text-dorado">
                APTRA <span className="text-dorado/60">/</span> 2026
              </p>
              <h1
                id="oro-2026-title"
                className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
              >
                Martín Fierro
                <br />
                <em className="text-dorado not-italic">de Oro</em>
                <span className="mt-3 block text-[0.4em] leading-none text-papel/85">
                  de la Danza 2026
                </span>
              </h1>
            </header>

            <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7" data-reveal>
                <p className="text-lg leading-relaxed text-papel/85">
                  El 7 de diciembre de 2026, en la Gala de Honor del Palacio
                  Libertad, APTRA nos entregó el Martín Fierro de Oro de la
                  Danza: el premio mayor de los Martín Fierro de la Danza, que
                  se define entre los ganadores de cada categoría. Se vino a
                  Morón, a un estudio de danza, teatro y acrobacia que trabaja
                  de manera independiente desde 2007.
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
                    src={FOTOS.estatuilla.src}
                    alt={FOTOS.estatuilla.alt}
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
          id="las-dos-noches"
          aria-labelledby="las-dos-noches-title"
          className="grain bg-papel"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">6 y 7 de diciembre</p>
                <h2
                  id="las-dos-noches-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Dos noches,{" "}
                  <em className="text-caramelo not-italic">un Oro.</em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Los Martín Fierro de la Danza 2026 tuvieron doble ceremonia: la
                gala de categorías y, al día siguiente, la Gala de Honor en la
                que se entregó el Oro. Estuvimos en las dos.
              </p>
            </div>

            <ol className="mt-16 divide-y divide-cafe/15 border-y border-cafe/15">
              <Noche
                kicker="6 de diciembre"
                lugar="Goldencenter, Buenos Aires"
                titulo="Abrimos la gala"
                foto={FOTOS.apertura}
                link={{
                  href: "https://www.instagram.com/p/DgpH2Hlh2sJ/",
                  texto: "Ver la apertura en Instagram",
                }}
              >
                La gala de categorías se hizo en Goldencenter, con la conducción
                de Lourdes Sánchez y Marcelo Iripino, transmisión de Ciudad
                Magazine y homenajes a Pepe Cibrián, Iñaki Urlezaga y Aníbal
                Pachano. La noche la abrimos nosotros: subimos al escenario
                invitados por Jony Lazarte y Mal Cattalini.
              </Noche>
              <Noche
                kicker="7 de diciembre"
                lugar="Palacio Libertad, Buenos Aires"
                titulo="El Oro"
                foto={FOTOS.oro}
                link={{
                  href: "https://www.instagram.com/p/Dgr-d52IONs/",
                  texto: "Ver el anuncio en Instagram",
                }}
              >
                La Gala de Honor fue en el Auditorio Nacional del Palacio
                Libertad, la sala Ballena Azul, con emisión de Canal A. Los
                ganadores de cada categoría compitieron por el premio mayor, y
                el Martín Fierro de Oro de la Danza 2026 fue para NNeatreros.
              </Noche>
              <Noche
                kicker="El premio"
                lugar="APTRA"
                titulo="Qué es el Martín Fierro de Oro de la Danza"
                foto={FOTOS.alfombra}
                link={{
                  href: LA_NACION,
                  texto: "Leer sobre la edición 2026 en La Nación",
                }}
              >
                Los Martín Fierro de la Danza los organiza APTRA, con idea y
                producción de Karina Armendáriz y Mahyra Saad. El Oro es su
                distinción más alta y 2026 fue su segunda edición: en 2025 lo
                recibieron Eleonora Cassano y Julio Bocca. Según La Nación, este
                año se votaron más de 400 coreografías.
              </Noche>
            </ol>

            {/* Cita destacada: la voz de la dirección, tomada de la nota de Viví el Oeste. */}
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
                cite={VIVI_EL_OESTE}
                className="mx-auto max-w-3xl font-serif text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug italic text-balance"
              >
                Sentimos que este premio abraza a todos los que construimos
                durante todos los años.
              </blockquote>
              <span
                aria-hidden="true"
                className="mx-auto mt-8 block h-px w-10 bg-caramelo"
              />
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">Natanael Viltes</span>
                <span className="text-tinta-suave">
                  {" "}
                  · codirector del estudio, en{" "}
                  <a
                    href={VIVI_EL_OESTE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enTexto}
                  >
                    Viví el Oeste
                  </a>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="el-camino"
          aria-labelledby="el-camino-title"
          className="grain bg-crema"
        >
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div
              className="grid gap-10 lg:grid-cols-12 lg:items-end"
              data-reveal
            >
              <div className="lg:col-span-7">
                <p className="kicker text-caramelo">El camino / 2025</p>
                <h2
                  id="el-camino-title"
                  className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
                >
                  Antes del Oro,{" "}
                  <em className="text-caramelo not-italic">
                    cuatro estatuillas.
                  </em>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
                Un año antes, el 7 de diciembre de 2025, nuestros ensambles
                ganaron cuatro categorías en la primera entrega de los Martín
                Fierro de la Danza, en Goldencenter.
              </p>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7" data-reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-arena">
                  <Image
                    src={FOTOS.estatuillas2025.src}
                    alt={FOTOS.estatuillas2025.alt}
                    fill
                    sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-5" data-reveal>
                <h3 className="kicker text-caramelo">
                  Martín Fierro de la Danza 2025
                </h3>
                <ol className="mt-4 divide-y divide-cafe/15 border-y border-cafe/15">
                  {CATEGORIAS_2025.map((c) => (
                    <li
                      key={c}
                      className="py-4 font-serif text-2xl leading-tight"
                    >
                      {c}
                    </li>
                  ))}
                </ol>
                <a
                  href={DIARIO_DE_CULTURA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClaro} mt-3`}
                >
                  Ver los ganadores 2025 en Diario de Cultura
                  <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="mt-24">
              <div data-reveal>
                <p className="kicker text-caramelo">Trayectoria / Desde 2007</p>
                <h3 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">
                  Casi veinte años desde Morón.
                </h3>
                <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
                  El Oro llegó después de muchos escenarios. Estos son tres de
                  los que más nos marcaron; la lista completa, año por año, está
                  en la página de premios y trayectoria.
                </p>
              </div>
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {HITOS.map((h, i) => (
                  <li
                    key={h.titulo}
                    className="rounded-2xl bg-papel p-6 ring-1 ring-cafe/10 sm:p-7"
                    data-reveal
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <p className="kicker text-caramelo">{h.kicker}</p>
                    <h4 className="mt-3 font-serif text-2xl leading-tight">
                      {h.titulo}
                    </h4>
                    <p className="mt-3 leading-relaxed text-tinta-suave">
                      {h.texto}
                    </p>
                  </li>
                ))}
              </ul>
              <Link href="/competencias" className={`${linkClaro} mt-6`}>
                Ver todos los premios y la trayectoria
                <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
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
                Las notas que contaron el Martín Fierro de Oro de la Danza 2026.
                Si escribís sobre el premio, esta es la página del estudio para
                enlazar.
              </p>
            </div>
            <div className="mt-12" data-reveal>
              <IndicePrensa notas={NOTAS} />
            </div>

            <div className="mt-24" data-reveal>
              <p className="kicker text-caramelo">
                {SITE.address.street} / {SITE.address.locality}
              </p>
              <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
                Vení a bailar con nosotros.
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
                Damos clases de danza, teatro y acrobacia para chicos,
                adolescentes y adultos en {SITE.address.street},{" "}
                {SITE.address.floor}, {SITE.address.locality}.
              </p>
              <Entrada
                href={whatsappLink(
                  "¡Hola! Vi lo del Martín Fierro de Oro y quiero info sobre las clases de NNeatreros.",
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
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático de la página; se escapa "<" igual que en la home
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}

/** Una fila de la cronología: fecha y lugar, lo que pasó y la foto de esa noche. */
function Noche({
  kicker,
  lugar,
  titulo,
  foto,
  link,
  children,
}: {
  kicker: string;
  lugar: string;
  titulo: string;
  foto: { src: string; alt: string };
  link: { href: string; texto: string };
  children: React.ReactNode;
}) {
  return (
    <li
      className="grid gap-x-10 gap-y-6 py-10 sm:grid-cols-12 sm:items-start lg:py-12"
      data-reveal
    >
      <div className="sm:col-span-8 lg:col-span-3">
        <p className="kicker text-caramelo">{kicker}</p>
        <p className="mt-2 text-sm text-tinta-suave">{lugar}</p>
      </div>
      <div className="sm:col-span-8 sm:col-start-1 lg:col-span-6 lg:col-start-auto">
        <h3 className="font-serif text-3xl leading-tight">{titulo}</h3>
        <p className="mt-4 leading-relaxed text-tinta-suave">{children}</p>
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClaro} mt-2`}
        >
          {link.texto}
          <ArrowIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
      <div className="sm:col-span-4 sm:col-start-9 sm:row-span-2 sm:row-start-1 lg:col-span-3 lg:col-start-auto lg:row-span-1 lg:row-start-auto">
        <div className="relative aspect-[4/5] w-full max-w-[18rem] overflow-hidden rounded-2xl bg-arena">
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            sizes="(min-width: 640px) 288px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </li>
  );
}
