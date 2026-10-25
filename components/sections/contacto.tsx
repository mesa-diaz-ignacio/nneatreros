import { instagramUrl, SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, PinIcon, PlusIcon, WhatsAppIcon } from "../icons";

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

export function Contacto() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="grain bg-crema"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="kicker text-caramelo">Contacto</p>
            <h2
              id="contacto-title"
              className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]"
            >
              Vení a <em className="text-caramelo">conocernos.</em>
            </h2>
            <address className="mt-8 space-y-5 not-italic">
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 hover:text-caramelo"
              >
                <PinIcon className="mt-1 size-5 shrink-0 text-caramelo" />
                <span>
                  <span className="block font-serif text-2xl">
                    {addressLine}
                  </span>
                  <span className="text-tinta-suave">
                    {SITE.address.locality}, {SITE.address.region}
                  </span>
                </span>
              </a>
              <a
                href={whatsappLink(
                  "¡Hola! Quiero info sobre las clases de NNeatreros.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 hover:text-caramelo"
              >
                <WhatsAppIcon className="mt-1 size-5 shrink-0 text-caramelo" />
                <span>
                  <span className="block font-serif text-2xl">
                    {SITE.whatsappDisplay}
                  </span>
                  <span className="text-tinta-suave">
                    WhatsApp, para clases, cuotas y clase de prueba
                  </span>
                </span>
              </a>
              <a
                href={instagramUrl(SITE.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 hover:text-caramelo"
              >
                <InstagramIcon className="mt-1 size-5 shrink-0 text-caramelo" />
                <span>
                  <span className="block font-serif text-2xl">
                    @{SITE.instagram}
                  </span>
                  <span className="text-tinta-suave">
                    Novedades, audiciones y funciones
                  </span>
                </span>
              </a>
            </address>
            <a
              href={whatsappLink(
                "¡Hola! Quiero reservar una clase de prueba en NNeatreros.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-cafe px-7 py-4 font-semibold text-papel transition-colors hover:bg-caramelo"
            >
              <WhatsAppIcon className="size-5" />
              Reservá tu clase de prueba
            </a>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-arena ring-1 ring-cafe/10">
              <iframe
                title={`Mapa: ${addressLine}, ${SITE.address.locality}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 sepia-[0.35] saturate-[0.8]"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-12" id="preguntas">
          <div className="lg:col-span-4" data-reveal>
            <p className="kicker text-caramelo">Preguntas frecuentes</p>
            <h3 className="display mt-3 text-4xl">Antes de tu primera clase</h3>
          </div>
          <div className="divide-y divide-cafe/15 border-y border-cafe/15 lg:col-span-8">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-serif text-xl">
                  {f.q}
                  <PlusIcon className="size-5 shrink-0 text-caramelo transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-tinta-suave">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
