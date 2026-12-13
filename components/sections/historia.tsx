import type { CSSProperties } from "react";
import { type Docente, isDireccion } from "@/lib/content";
import { ALBUM_HISTORIA } from "@/lib/images";
import { Album, Tipeo } from "../album";
import { Capitulos } from "../capitulos";
import { Direccion } from "../direccion";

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
    year: "2025",
    title: "Cuatro Martín Fierro",
    text: "Nuestros ensambles se llevan cuatro Martín Fierro de la Danza, y con la sede La Plata del Pre Cosquín clasificamos por primera vez a Cosquín.",
  },
  {
    year: "2026",
    title: "De México al Oro",
    text: "“Cachivache” se estrena en Playa del Carmen y hace temporada en El Cubo. En diciembre, APTRA nos entrega el Martín Fierro de Oro de la Danza.",
  },
];

export function Historia({ docentes }: { docentes: Docente[] }) {
  const directores = docentes.filter(isDireccion);

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="grain bg-papel"
    >
      <div className="mx-auto max-w-[100rem] px-4 pt-24 sm:px-6 lg:px-0 lg:pt-20">
        <Album fotos={ALBUM_HISTORIA}>
          <p className="entra kicker text-caramelo">Nuestra historia</p>
          <h2
            id="historia-title"
            aria-label="Una familia que se mueve desde 2007."
            className="afiche mt-5 text-[clamp(3.2rem,6vw,5.75rem)] font-black text-balance"
          >
            <Tipeo texto="Una familia que" />{" "}
            <em className="text-caramelo not-italic">
              <Tipeo texto="se mueve" desde={13} />
            </em>{" "}
            <br className="max-sm:hidden" />
            <Tipeo texto="desde 2007." desde={20} />
          </h2>
          <p
            className="entra mx-auto mt-7 max-w-xl text-lg lg:max-w-lg lg:text-base xl:max-w-xl xl:text-lg leading-relaxed text-tinta-suave"
            style={{ "--d": "1.4s" } as CSSProperties}
          >
            NNeatreros nació en Morón como un estudio de danza y se convirtió en
            una casa de danza teatro: un lugar donde la técnica está al servicio
            de lo que queremos contar. Hoy formamos a alumnos de 3 a más de 30
            años, tenemos una compañía profesional y llevamos nuestras obras a
            escenarios de Argentina y de afuera.
          </p>
        </Album>
      </div>

      <Capitulos items={CAPITULOS} />

      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        {directores.length > 0 && <Direccion directores={directores} />}
      </div>
    </section>
  );
}
