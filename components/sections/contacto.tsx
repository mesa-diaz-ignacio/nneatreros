import type { ReactNode } from "react";
import { IMG } from "@/lib/images";
import { instagramUrl, SITE, whatsappLink } from "@/lib/site";
import { Entrada } from "../entrada";
import { SmartImage } from "../smart-image";

export const FAQ = [
  {
    q: "¿Desde qué edad se puede empezar?",
    a: "Tenemos propuestas desde los 3 años (UPA y Babys) y grupos para chicos, preteens, teens y adultos. Nunca es tarde para empezar.",
  },
  {
    q: "¿Necesito experiencia previa?",
    a: "No. Cada disciplina tiene niveles y te ayudamos a encontrar el grupo justo para vos. Si ya bailás, hacemos una nivelación en la primera clase.",
  },
  {
    q: "¿Puedo tomar una clase de prueba?",
    a: "Sí. Escribinos por WhatsApp con la clase y el horario que te interesan y coordinamos tu primera visita.",
  },
  {
    q: "¿Cuánto cuesta la cuota?",
    a: "Depende de la disciplina y de cuántas clases por semana tomes. Por WhatsApp te pasamos los valores actualizados y las promos vigentes.",
  },
  {
    q: "¿Qué ropa tengo que llevar?",
    a: "Ropa cómoda que te deje moverte, el pelo recogido y una botella de agua. Según la disciplina se baila descalzo o con medias; te lo contamos al reservar.",
  },
  {
    q: "¿Cómo se entra a los grupos de competencia o a la compañía?",
    a: "A través de las audiciones del Preludio, en febrero, y de las convocatorias que publicamos durante el año en Instagram.",
  },
  {
    q: "¿Hay muestra de fin de año?",
    a: "Sí. Cada diciembre todos los grupos suben al escenario de un teatro en la muestra anual del estudio.",
  },
];

const addressLine = `${SITE.address.street}, ${SITE.address.floor}`;
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

/** Apertura de /conocenos: titular de afiche, los datos como los créditos de un programa y el mapa al lado. */
export function Contacto() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="on-dark grain bg-cafe-hondo text-papel"
    >
      {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
      <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-28">
        <div data-reveal>
          <p className="kicker text-dorado">Conocenos</p>
          <h1
            id="contacto-title"
            className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
          >
            Vení a
            <br />
            <em className="text-dorado not-italic">conocernos.</em>
          </h1>
        </div>

        <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6" data-reveal>
            <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              <Credito
                rotulo="Dónde"
                href={mapLink}
                detalle={`${SITE.address.locality}, ${SITE.address.region}`}
              >
                {addressLine}
              </Credito>
              <Credito
                rotulo="Escribinos"
                href={whatsappLink(
                  "¡Hola! Quiero info sobre las clases de NNeatreros.",
                )}
                detalle="WhatsApp, para clases, cuotas y clase de prueba"
              >
                {SITE.whatsappDisplay}
              </Credito>
              <Credito
                rotulo="El estudio"
                href={instagramUrl(SITE.instagram)}
                detalle="Novedades, audiciones y funciones"
              >
                @{SITE.instagram}
              </Credito>
              <Credito
                rotulo="La compañía"
                href={instagramUrl(SITE.instagramCompania)}
                detalle="NNEA Danza Teatro: obras y giras"
              >
                @{SITE.instagramCompania}
              </Credito>
            </dl>
            {/* La misma entrada "Contactanos" del header, en tamaño grande. */}
            <Entrada
              href={whatsappLink(
                "¡Hola! Quiero hacer una consulta en NNeatreros.",
              )}
              size="lg"
              className="mt-12"
            >
              Contactanos
            </Entrada>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <Mapa />
          </div>
        </div>
      </div>
    </section>
  );
}

function Credito({
  rotulo,
  href,
  detalle,
  children,
}: {
  rotulo: string;
  href: string;
  detalle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="kicker text-dorado">{rotulo}</dt>
      <dd className="mt-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <span className="block font-serif text-2xl leading-tight break-words transition-colors lg:text-[1.3rem] xl:text-2xl group-hover:text-dorado">
            {children}
          </span>
          <span className="mt-1.5 block text-sm text-papel/70">{detalle}</span>
        </a>
      </dd>
    </div>
  );
}

/** El mapa virado a la paleta de la casa. Sin la dirección encima: ya está en los créditos de al lado. */
function Mapa() {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cafe ring-1 ring-papel/10 sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[26rem]">
      <iframe
        title={`Mapa: ${addressLine}, ${SITE.address.locality}`}
        src={mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0 grayscale-[1] sepia-[0.55] contrast-[1.05]"
      />
      {/* Tinte caramelo encima: deja pasar el mouse para que el mapa se siga pudiendo mover. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-caramelo/20 mix-blend-multiply"
      />
    </div>
  );
}

/** Preguntas frecuentes como índice de programa: numeradas, en serif, con "Abrir" en texto. */
export function Preguntas() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      className="grain bg-papel"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-32">
        <div className="lg:col-span-4" data-reveal>
          <div className="lg:sticky lg:top-28">
            <p className="kicker text-caramelo">Preguntas frecuentes</p>
            <h2
              id="preguntas-title"
              className="afiche mt-4 text-[clamp(3.2rem,6.4vw,5.5rem)] font-black"
            >
              Antes de tu{" "}
              <em className="text-caramelo not-italic">primera clase.</em>
            </h2>
            <div className="img-frame muescas relative mt-10 hidden aspect-[3/4] w-48 overflow-hidden lg:block">
              <SmartImage
                src={IMG.conocenos.salon.src}
                alt={IMG.conocenos.salon.alt}
                sizes="12rem"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <ol className="border-t border-cafe/15 lg:col-span-8" data-reveal>
          {FAQ.map((f, i) => (
            <li key={f.q} className="border-b border-cafe/15">
              <details className="acordeon group">
                <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="kicker text-caramelo">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-xl leading-snug sm:text-2xl">
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="kicker text-tinta-suave transition-colors group-hover:text-caramelo"
                  >
                    <span className="group-open:hidden">Abrir</span>
                    <span className="hidden group-open:inline">Cerrar</span>
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pl-[3.5rem] leading-relaxed text-tinta-suave">
                  {f.a}
                </p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
