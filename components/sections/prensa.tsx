import { ArrowIcon } from "../icons";
import { CintaMedios, IndicePrensa, type Nota } from "../indice-prensa";
import { VideoYoutube } from "../video-youtube";

// Las tres son del jurado de Got Talent Argentina (2023), como las frases de la crítica en un
// afiche de teatro. El contexto va una sola vez, al lado del video.
const CITAS = [
  { text: "Esto es arte en estado puro.", who: "Flor Peña" },
  { text: "En todo momento transpiraron amor.", who: "Emir Abdul" },
  { text: "De ustedes no me olvido más.", who: "La Joaqui" },
];

// La foto es de la obra de la que habla cada nota. No hay fotos del programa de Got Talent:
// esas tres usan fotos del elenco de la misma época (2022–2023).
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
  {
    medio: "Vive Click",
    titulo:
      "Últimas dos funciones de Cachivache: quince artistas, cero palabras y un final que nadie olvida",
    fecha: "Octubre 2026",
    url: "https://vive.click/ultimas-dos-funciones-de-cachivache-quince-artistas-cero-palabras-y-un-final-que-nadie-olvida/",
    img: "/img/prensa/cachivache-elenco-el-cubo-2026.jpg",
  },
  {
    medio: "Vive Click",
    titulo: "Cachivache: ¿Quién cuida al que sostiene todo?",
    fecha: "Octubre 2026",
    url: "https://vive.click/cachivache-quien-cuida-al-que-sostiene-todo-la-propuesta-de-danza-teatro-que-llena-el-cubo/",
    img: "/img/compania/cachivache-sillon-rojo.jpg",
  },
  {
    medio: "Moviendo Cultura",
    titulo: "Cachivache está de estreno en Buenos Aires",
    fecha: "Septiembre 2026",
    url: "https://moviendocultura.com.ar/cachivache-esta-de-estreno-en-buenos-aires/",
    img: "/img/eventos/cachivache-el-cubo-2026.jpg",
  },
  {
    medio: "Revista El Abasto",
    titulo: "Una obra de danza teatro que convierte los objetos en memoria",
    fecha: "Septiembre 2026",
    url: "https://cemba.com.ar/cachivache-en-el-cubo-del-abasto-una-obra-de-danza-teatro-que-convierte-los-objetos-en-memoria/",
    img: "/img/compania/cachivache-luz-azul.jpg",
  },
  {
    medio: "El1",
    titulo: "El conjunto Nneatreros se presentará en el Pre Cosquín",
    fecha: "Enero 2026",
    url: "https://el1.com.ar/cultura/el-conjunto-nneatreros-se-presentara-en-el-pre-cosquin",
    img: "/img/eventos/pre-cosquin-final-2026.jpg",
  },
  {
    medio: "El1",
    titulo:
      "NNeatreros, el ballet de danza-teatro que conquistó Got Talent Argentina",
    fecha: "Diciembre 2023",
    url: "https://el1.com.ar/cultura/nneatreros-el-ballet-de-danza-teatro-que-conquisto-got-talent-argentina/",
    img: "/img/historia/urge-dance-world-cup-2023.jpg",
  },
  {
    medio: "Crónica",
    titulo:
      "El baile que emocionó a Flor Peña y pasó a la final de Got Talent Argentina",
    fecha: "Noviembre 2023",
    url: "https://www.cronica.com.ar/diarioshow/farandula/El-baile-que-emociono-a-Flor-Pena-y-paso-a-la-final-de-Got-Talent-Argentina-Tiene-mucho-corazon-20231120-0016.html",
    img: "/img/eventos/dance-world-cup-latam-2023.jpg",
  },
  {
    medio: "El Sol",
    titulo:
      "Got Talent y una coreografía de Nneatreros que quedará en los libros",
    fecha: "Octubre 2023",
    url: "https://www.elsol.com.ar/espectaculos/got-talent-y-una-coreografia-de-nneatreros-que-quedara-en-los-libros/",
    img: "/img/eventos/ovejas-negras-2022.jpg",
  },
];

// La audición en el canal oficial del programa. El poster es el frame que usa YouTube.
const VIDEO = {
  id: "peRRc6V2YuQ",
  titulo: "Nneatreros en las audiciones de Got Talent Argentina 2023",
  poster: "/img/prensa/got-talent-2023.jpg",
  alt: "El elenco de NNeatreros en el escenario de Got Talent Argentina, apilado sobre sillas de madera",
};

const MEDIOS = [...new Set(NOTAS.map((n) => n.medio))];

// «10 notas · 2023–2026»; un solo año si coinciden y nada si no hay notas.
const RESUMEN = (() => {
  if (NOTAS.length === 0) return null;
  const desde = NOTAS.at(-1)?.fecha.slice(-4);
  const hasta = NOTAS[0]?.fecha.slice(-4);
  const años = desde === hasta ? hasta : `${desde}–${hasta}`;
  return `${NOTAS.length} ${NOTAS.length === 1 ? "nota" : "notas"} · ${años}`;
})();

export function Prensa() {
  return (
    <>
      <section
        aria-labelledby="prensa-title"
        className="grain on-dark overflow-hidden bg-cafe-hondo text-papel"
      >
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
          <p className="kicker text-dorado" data-reveal>
            Dijeron de nosotros / Got Talent Argentina
          </p>
          <h2 id="prensa-title" className="sr-only">
            Lo que nos dijo el jurado de Got Talent Argentina
          </h2>

          <ul className="mt-10 grid gap-12 md:grid-cols-3 md:gap-8 lg:mt-14 lg:gap-12">
            {CITAS.map((c, i) => (
              <li
                key={c.who}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Los nombres quedan en una misma línea aunque una cita ocupe más renglones. */}
                <figure className="flex h-full flex-col justify-between">
                  <blockquote className="afiche text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.92] font-black text-balance [overflow-wrap:normal]">
                    <span className="text-dorado">“</span>
                    {c.text}
                    <span className="text-dorado">”</span>
                  </blockquote>
                  <figcaption className="mt-5">
                    <span className="font-semibold">{c.who}</span>
                    <span className="text-papel/70"> · Jurado</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid items-end gap-8 border-t border-papel/15 pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-10 lg:pt-20">
            <div className="lg:col-span-7" data-reveal>
              <VideoYoutube {...VIDEO} />
            </div>
            <div className="lg:col-span-5 lg:pl-6" data-reveal>
              <p className="kicker text-dorado">Finalistas 2023</p>
              <p className="mt-4 text-lg leading-relaxed text-papel/85">
                Llevamos la danza teatro a Got Talent Argentina y llegamos a la
                final. Esta es la audición que los dejó sin palabras.
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${VIDEO.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3.5 -mb-2.5 inline-flex items-center gap-2 py-2.5 font-semibold text-dorado"
              >
                Ver en YouTube
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="medios-title" className="grain bg-papel">
        <div className="pt-24 lg:pt-32">
          <CintaMedios medios={MEDIOS} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-10 lg:pt-20 lg:pb-32">
          <div
            className="flex flex-wrap items-end justify-between gap-6"
            data-reveal
          >
            <div>
              <p className="kicker text-caramelo">En los medios</p>
              {/* h2: abre su propia sección. Conserva la escala de h3 de bloque. */}
              <h2
                id="medios-title"
                className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]"
              >
                Lo que salió en la prensa.
              </h2>
            </div>
            {RESUMEN && <p className="kicker text-tinta-suave">{RESUMEN}</p>}
          </div>
          <div className="mt-12" data-reveal>
            <IndicePrensa notas={NOTAS} />
          </div>
        </div>
      </section>
    </>
  );
}
