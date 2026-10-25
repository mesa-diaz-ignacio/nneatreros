import Image from "next/image";
import { type Docente, isDireccion, isDocenteBase } from "@/lib/content";
import { IMG } from "@/lib/images";
import { instagramUrl } from "@/lib/site";
import { InstagramIcon } from "../icons";
import { SmartImage } from "../smart-image";

const CAPITULOS = [
  {
    year: "2007",
    title: "Nace en Morón",
    text: "Natividad Figueroa y Natanael Viltes abren un espacio para formar intérpretes, no solo bailarines: cuerpos que cuentan historias.",
  },
  {
    year: "2018",
    title: "El Semillero",
    text: "Llegan el taller de formación y los seminarios con maestros invitados. Semillas, raíces, tallos y frutos: así nombramos cada etapa del camino.",
  },
  {
    year: "2020",
    title: "Una casa nueva, en plena pandemia",
    text: "En febrero estrenamos sede en Av. Eva Perón. Semanas después seguimos bailando en pantallas, con clases y una muestra virtual.",
  },
  {
    year: "2022",
    title: "Danza teatro de autor",
    text: "Con “Ovejas Negras” encontramos un lenguaje propio. La obra creció tanto que se volvió compañía.",
  },
  {
    year: "2023",
    title: "Del estudio a la tele",
    text: "Finalistas de Got Talent Argentina y Golden Ticket en World of Dance. Más de veinte bailarines de Morón frente a todo el país.",
  },
  {
    year: "2024",
    title: "Belgrano 129",
    text: "Nos mudamos al centro de Morón: más salas, más grupos y la misma idea de siempre, que el camino es el proceso.",
  },
  {
    year: "2026",
    title: "NNEA sale al mundo",
    text: "“Cachivache” se estrena en Playa del Carmen, México, y hace temporada en el Teatro El Cubo, en Buenos Aires.",
  },
];

export function Historia({ docentes }: { docentes: Docente[] }) {
  const directores = docentes.filter(isDireccion);
  const equipo = docentes.filter((d) => !isDireccion(d));

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="grain bg-papel"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="kicker text-caramelo">Nuestra historia</p>
            <h2
              id="historia-title"
              className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]"
            >
              Una familia que <em className="text-caramelo">se mueve</em> desde
              2007.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-tinta-suave">
              NNeatreros nació en Morón como un estudio de danza y se convirtió
              en una casa de danza teatro: un lugar donde la técnica está al
              servicio de lo que queremos contar. Hoy formamos a alumnos de 3 a
              más de 30 años, tenemos una compañía profesional y llevamos
              nuestras obras a escenarios de Argentina y de afuera.
            </p>
            <figure className="mt-10 border-l-2 border-dorado pl-6">
              <blockquote className="font-serif text-2xl leading-snug italic">
                “Me genera orgullo cuando un chico de doce años me dice que se
                quiere dedicar al baile.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-tinta-suave">
                Natividad Figueroa, directora
              </figcaption>
            </figure>
          </div>

          <div className="relative lg:col-span-7" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4]">
              <Image
                src={IMG.historia.principal.src}
                alt={IMG.historia.principal.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 hidden w-48 overflow-hidden rounded-2xl ring-8 ring-papel sm:block lg:-left-10 lg:w-60">
              <div className="relative aspect-[3/4]">
                <Image
                  src={IMG.historia.secundaria.src}
                  alt={IMG.historia.secundaria.alt}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-24 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
          {CAPITULOS.map((c, i) => (
            <li
              key={c.year}
              className="border-t border-cafe/20 pt-5"
              data-reveal
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              <p className="display text-5xl text-caramelo">{c.year}</p>
              <h3 className="mt-3 font-serif text-xl">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-tinta-suave">{c.text}</p>
            </li>
          ))}
        </ol>

        {directores.length > 0 && (
          <div className="mt-28 lg:mt-36">
            <p className="kicker text-caramelo" data-reveal>
              Dirección
            </p>
            <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
              {directores.map((d, i) => (
                <article
                  key={d.id}
                  className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-[12rem_minmax(0,1fr)]"
                  data-reveal
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-arena">
                    {d.foto ? (
                      <SmartImage
                        src={d.foto}
                        alt={d.nombre}
                        sizes="200px"
                        className="object-cover"
                      />
                    ) : (
                      <Image
                        src={IMG.historia.directores.src}
                        alt={IMG.historia.directores.alt}
                        fill
                        sizes="200px"
                        className={`object-cover ${i === 0 ? "object-left" : "object-right"}`}
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="display text-4xl">{d.nombre}</h3>
                    {d.disciplinas && (
                      <p className="mt-2 text-sm font-medium text-caramelo">
                        {d.disciplinas}
                      </p>
                    )}
                    {d.bio && (
                      <p className="mt-4 leading-relaxed text-tinta-suave">
                        {d.bio}
                      </p>
                    )}
                    {d.instagram && <InstagramLink handle={d.instagram} />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {equipo.length > 0 && (
          <div className="mt-24">
            <div
              className="flex flex-wrap items-end justify-between gap-4"
              data-reveal
            >
              <div>
                <p className="kicker text-caramelo">Equipo docente</p>
                <h3 className="display mt-3 text-4xl">
                  Quienes te acompañan en cada clase
                </h3>
              </div>
            </div>
            {/* Formato compacto: la mayoría del equipo no tiene foto cargada y una grilla de recuadros vacíos se ve pobre. */}
            <ul className="mt-10 grid grid-cols-1 gap-x-8 border-t border-cafe/15 sm:grid-cols-2 lg:grid-cols-3">
              {equipo.map((d) => (
                <li
                  key={d.id}
                  className="flex min-w-0 items-center gap-4 border-b border-cafe/15 py-4"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-arena">
                    {d.foto ? (
                      <SmartImage
                        src={d.foto}
                        alt=""
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="display absolute inset-0 grid place-items-center text-xl text-caramelo"
                      >
                        {initials(d.nombre)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-lg leading-tight">
                      {d.nombre}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-tinta-suave">
                      {[d.disciplinas, !isDocenteBase(d) ? d.rol : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {d.instagram && (
                      <InstagramLink handle={d.instagram} compact />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function initials(nombre: string): string {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function InstagramLink({
  handle,
  compact,
}: {
  handle: string;
  compact?: boolean;
}) {
  return (
    <a
      href={instagramUrl(handle)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-caramelo hover:underline ${compact ? "mt-1 text-xs" : "mt-4 text-sm font-medium"}`}
    >
      <InstagramIcon className={compact ? "size-3.5" : "size-4"} />@{handle}
    </a>
  );
}
