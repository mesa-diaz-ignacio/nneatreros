import Link from "next/link";
import type { Clase } from "@/lib/content";
import { DISCIPLINAS_HUB } from "@/lib/disciplinas";
import { IMG } from "@/lib/images";
import { whatsappLink } from "@/lib/site";
import { type CardApilada, CardsApiladas } from "../cards-apiladas";
import { Horarios } from "../horarios";
import { ArrowIcon } from "../icons";

const FORMACION: CardApilada[] = [
  {
    tag: "Febrero",
    title: "Preludio",
    text: "El arranque del año: nivelación, intensivos con maestros invitados y audiciones. Con becas para la Residencia.",
    img: IMG.formacion.preludio,
    cta: (
      <a
        href={whatsappLink(
          "¡Hola! Quiero info sobre el Preludio y las audiciones.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="-my-3 inline-flex min-h-11 items-center gap-2 py-3 text-sm font-semibold text-dorado hover:underline"
      >
        Consultar por el próximo Preludio
        <ArrowIcon className="size-4" />
      </a>
    ),
  },
  {
    tag: "Marzo a diciembre",
    title: "Residencia anual",
    text: "La formación integral del estudio, por grupos: Nido (5 a 9 años), Kids y Preteens, y Adultos. El año cierra con la muestra anual en un teatro.",
    img: IMG.formacion.residencia,
  },
  {
    tag: "Primera infancia",
    title: "UPA · Universo de Pequeños Artistas",
    text: "Juego, música y movimiento para los más chicos: el primer contacto con la escena, sin presiones.",
    img: IMG.formacion.upa,
  },
  {
    tag: "Intérpretes",
    title: "IEM · Intérpretes en Movimiento",
    text: "Entrenamiento para quienes quieren dedicarse: técnica, creación y escena. Hay versión profesional y versión kids.",
    img: IMG.formacion.iem,
  },
  {
    tag: "Docentes",
    title: "Profesorado de Danza Jazz",
    text: "Para quienes quieren dar el paso a la docencia, con la mirada de danza teatro del estudio.",
    img: IMG.formacion.profesorado,
  },
];

export function Clases({ clases }: { clases: Clase[] }) {
  return (
    <section
      id="clases"
      aria-labelledby="clases-title"
      className="grain bg-crema"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div id="formacion">
          <div data-reveal>
            <p className="kicker text-caramelo">Formación</p>
            <h2
              id="clases-title"
              className="afiche mt-3 text-[clamp(2.8rem,6vw,4.75rem)] font-black"
            >
              El camino es el proceso.
            </h2>
          </div>
          <div className="mt-6">
            <CardsApiladas cards={FORMACION} />
          </div>
        </div>

        <div className="mt-24" id="horarios">
          <div
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
            data-reveal
          >
            <div>
              <p className="kicker text-caramelo">Horarios</p>
              <h3 className="afiche mt-3 text-[clamp(2.8rem,6vw,4.75rem)] font-black">
                Grilla semanal
              </h3>
            </div>
            <p className="max-w-sm text-tinta-suave">
              Tocá{" "}
              <strong className="font-semibold text-tinta">Contactanos</strong>{" "}
              en cualquier clase y te llega el mensaje armado por WhatsApp.
            </p>
          </div>
          <Horarios clases={clases} />
          {/* Links a las páginas de cada disciplina: les dan enlace interno desde la home. */}
          <nav aria-label="Clases por disciplina" className="mt-10" data-reveal>
            <p className="kicker text-caramelo">Cada clase en detalle</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {DISCIPLINAS_HUB.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/clases/${d.slug}`}
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-caramelo hover:underline"
                  >
                    {d.nombre.charAt(0).toUpperCase() + d.nombre.slice(1)}
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/clases"
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-tinta hover:underline"
                >
                  Todas las clases
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
