import Image from "next/image";
import { Entrada } from "@/components/entrada";
import { FilasEnlace } from "@/components/filas-enlace";
import { Horarios } from "@/components/horarios";
import { PageShell } from "@/components/page-shell";
import { GRUPOS } from "@/lib/content";
import { getContent } from "@/lib/data";
import { clasesDe, DISCIPLINAS_HUB } from "@/lib/disciplinas";
import { NODO_ESTUDIO, pageMeta } from "@/lib/seo";
import { SITE, whatsappLink } from "@/lib/site";

const PATH = "/clases";
const TITLE = "Clases de baile, teatro y acrobacia en Morón";
const DESCRIPTION =
  "Clases de baile en Morón para chicos, adolescentes y adultos: jazz contemporáneo, danza contemporánea, clásica, folclore, street dance, teatro y telas.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const FOTO = {
  src: "/img/clases/clase-docente-y-grupo.jpg",
  alt: "Docente marcando el paso al frente de un grupo numeroso de alumnos en el salón del estudio",
};

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default async function ClasesPage() {
  const { clases } = await getContent();
  const abs = (p: string) => `${SITE.url}${p}`;
  const lugar = `${SITE.address.street}, ${SITE.address.floor}, ${SITE.address.locality}`;

  const filas = DISCIPLINAS_HUB.map((d) => {
    const suyas = clasesDe(d.slug, clases);
    const grupos = GRUPOS.filter((g) => suyas.some((c) => c.grupo === g));
    const cuantas =
      suyas.length === 1
        ? "1 clase por semana"
        : `${suyas.length} clases por semana`;
    return {
      href: `${PATH}/${d.slug}`,
      titulo: mayuscula(d.nombre),
      texto: d.resumen,
      meta: suyas.length > 0 ? [cuantas, ...grupos].join(" · ") : undefined,
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      NODO_ESTUDIO,
      {
        "@type": "ItemList",
        "@id": `${abs(PATH)}#disciplinas`,
        name: "Clases de NNeatreros",
        itemListElement: DISCIPLINAS_HUB.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: mayuscula(d.nombre),
          url: abs(`${PATH}/${d.slug}`),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Clases",
            item: abs(PATH),
          },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <section
        id="clases"
        aria-labelledby="clases-title"
        className="on-dark grain bg-cafe-hondo text-papel"
      >
        {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
        <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
          <header data-reveal>
            <p className="kicker text-dorado">
              {SITE.address.street} <span className="text-dorado/60">/</span>{" "}
              {SITE.address.locality}
            </p>
            <h1
              id="clases-title"
              className="afiche mt-6 text-[clamp(3.4rem,11vw,9.5rem)] font-black"
            >
              Clases de baile,
              <br />
              <em className="text-dorado not-italic">teatro y acrobacia</em>
              <span className="mt-3 block text-[0.4em] leading-none text-papel/85">
                en {SITE.address.locality}
              </span>
            </h1>
          </header>

          <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7" data-reveal>
              <p className="text-lg leading-relaxed text-papel/85">
                En {lugar}, damos clases de danza, teatro y acrobacia para
                chicos, adolescentes y adultos desde {SITE.foundedYear}. Somos
                el estudio que recibió el Martín Fierro de Oro de la Danza 2026.
                Elegí una disciplina para ver de qué se trata, quién la da y en
                qué horarios, o bajá directo a la grilla de la semana.
              </p>
            </div>
            <div className="lg:col-span-5" data-reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cafe ring-1 ring-papel/10 sm:max-w-md lg:max-w-none">
                <Image
                  src={FOTO.src}
                  alt={FOTO.alt}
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
        id="disciplinas"
        aria-labelledby="disciplinas-title"
        className="grain bg-papel"
      >
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="kicker text-caramelo">Disciplinas</p>
              <h2
                id="disciplinas-title"
                className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black text-balance"
              >
                Elegí <em className="text-caramelo not-italic">tu clase.</em>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
              Cada disciplina tiene su página, con los grupos por edad, los
              docentes y los horarios que salen de la grilla del estudio.
            </p>
          </div>
          <div className="mt-16" data-reveal>
            <FilasEnlace filas={filas} />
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
                Grilla <em className="text-caramelo not-italic">semanal.</em>
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-tinta-suave lg:col-span-5">
              Tocá{" "}
              <strong className="font-semibold text-tinta">Contactanos</strong>{" "}
              en cualquier clase y te llega el mensaje armado por WhatsApp.
            </p>
          </div>
          <Horarios clases={clases} />

          <div className="mt-24" data-reveal>
            <p className="kicker text-caramelo">
              {SITE.address.street} / {SITE.address.locality}
            </p>
            <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] text-balance">
              ¿No sabés por dónde empezar?
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-tinta-suave">
              Contanos la edad y qué te gustaría hacer, y te decimos qué grupo
              te conviene y cuánto sale. Estamos en {lugar}.
            </p>
            <Entrada
              href={whatsappLink(
                "¡Hola! Quiero info sobre las clases de NNeatreros.",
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
