import { ArrowIcon } from "../icons";

const CITAS = [
  {
    text: "Esto es arte en estado puro.",
    who: "Flor Peña",
    where: "Jurado de Got Talent Argentina",
  },
  {
    text: "En todo momento transpiraron amor.",
    who: "Emir Abdul",
    where: "Jurado de Got Talent Argentina",
  },
  {
    text: "De ustedes no me olvido más.",
    who: "La Joaqui",
    where: "Jurado de Got Talent Argentina",
  },
];

const NOTAS = [
  {
    medio: "Vive Click",
    titulo: "Cachivache: ¿Quién cuida al que sostiene todo?",
    fecha: "Octubre 2026",
    url: "https://vive.click/cachivache-quien-cuida-al-que-sostiene-todo-la-propuesta-de-danza-teatro-que-llena-el-cubo/",
  },
  {
    medio: "Moviendo Cultura",
    titulo: "Cachivache está de estreno en Buenos Aires",
    fecha: "Septiembre 2026",
    url: "https://moviendocultura.com.ar/cachivache-esta-de-estreno-en-buenos-aires/",
  },
  {
    medio: "Revista El Abasto",
    titulo: "Una obra de danza teatro que convierte los objetos en memoria",
    fecha: "Septiembre 2026",
    url: "https://cemba.com.ar/cachivache-en-el-cubo-del-abasto-una-obra-de-danza-teatro-que-convierte-los-objetos-en-memoria/",
  },
  {
    medio: "El1",
    titulo: "El conjunto Nneatreros se presentará en el Pre Cosquín",
    fecha: "Enero 2026",
    url: "https://el1.com.ar/cultura/el-conjunto-nneatreros-se-presentara-en-el-pre-cosquin",
  },
  {
    medio: "El1",
    titulo:
      "NNeatreros, el ballet de danza-teatro que conquistó Got Talent Argentina",
    fecha: "Diciembre 2023",
    url: "https://el1.com.ar/cultura/nneatreros-el-ballet-de-danza-teatro-que-conquisto-got-talent-argentina/",
  },
  {
    medio: "Crónica",
    titulo:
      "El baile que emocionó a Flor Peña y pasó a la final de Got Talent Argentina",
    fecha: "Noviembre 2023",
    url: "https://www.cronica.com.ar/diarioshow/farandula/El-baile-que-emociono-a-Flor-Pena-y-paso-a-la-final-de-Got-Talent-Argentina-Tiene-mucho-corazon-20231120-0016.html",
  },
  {
    medio: "El Sol",
    titulo:
      "Got Talent y una coreografía de Nneatreros que quedará en los libros",
    fecha: "Octubre 2023",
    url: "https://www.elsol.com.ar/espectaculos/got-talent-y-una-coreografia-de-nneatreros-que-quedara-en-los-libros/",
  },
];

export function Prensa() {
  return (
    <section aria-labelledby="prensa-title" className="grain bg-papel">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-28">
        <p className="kicker text-caramelo" data-reveal>
          Dijeron de nosotros
        </p>
        <h2 id="prensa-title" className="sr-only">
          Prensa y citas
        </h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {CITAS.map((c) => (
            <li key={c.who} data-reveal>
              <figure>
                <blockquote className="display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05]">
                  <span className="text-dorado">“</span>
                  {c.text}
                  <span className="text-dorado">”</span>
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold">{c.who}</span>
                  <span className="text-tinta-suave"> · {c.where}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-20 border-t border-cafe/15 pt-10">
          <p className="kicker text-caramelo">En los medios</p>
          <ul className="mt-6 divide-y divide-cafe/15">
            {NOTAS.map((n) => (
              <li key={n.url}>
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="kicker text-caramelo">{n.medio}</span>
                  <span className="font-serif text-xl leading-snug group-hover:text-caramelo">
                    {n.titulo}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-tinta-suave">
                    {n.fecha}
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
