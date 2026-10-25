import Image from "next/image";
import type { Clase } from "@/lib/content";
import { IMG } from "@/lib/images";
import { whatsappLink } from "@/lib/site";
import { Horarios } from "../horarios";
import { ArrowIcon } from "../icons";

const DISCIPLINAS = [
  "Jazz contemporáneo",
  "Contemporáneo",
  "Clásico",
  "Técnicas mixtas y acrobacia",
  "Acrobacia en telas",
  "Ritmos urbanos",
  "Folclore",
  "Teatro físico",
  "Teatro kids y adultos",
  "Comedia musical",
  "Investigación del movimiento",
  "Canto",
  "Flex y fuerza",
];

const FORMACION = [
  {
    tag: "Febrero",
    title: "Preludio",
    text: "El arranque del año: nivelación, intensivos con maestros invitados y audiciones. Con becas para la Residencia.",
  },
  {
    tag: "Marzo a diciembre",
    title: "Residencia anual",
    text: "La formación integral del estudio, por grupos: Nido (5 a 9 años), Kids y Preteens, y Adultos. El año cierra con la muestra anual en un teatro.",
  },
  {
    tag: "Primera infancia",
    title: "UPA · Universo de Pequeños Artistas",
    text: "Juego, música y movimiento para los más chicos: el primer contacto con la escena, sin presiones.",
  },
  {
    tag: "Intérpretes",
    title: "IEM · Intérpretes en Movimiento",
    text: "Entrenamiento para quienes quieren dedicarse: técnica, creación y escena. Hay versión profesional y versión kids.",
  },
  {
    tag: "Docentes",
    title: "Profesorado de Danza Jazz",
    text: "Para quienes quieren dar el paso a la docencia, con la mirada de danza teatro del estudio.",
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
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="kicker text-caramelo">Clases</p>
            <h2
              id="clases-title"
              className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]"
            >
              Hay un lugar para vos,{" "}
              <em className="text-caramelo">tengas la edad que tengas.</em>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-tinta-suave">
              Desde los 3 años hasta adultos, para quienes recién empiezan y
              para quienes se preparan para competir o audicionar. Elegí tu
              grupo, encontrá el horario y escribinos para probar una clase.
            </p>
          </div>
          <ul
            className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end"
            data-reveal
          >
            {DISCIPLINAS.map((d) => (
              <li
                key={d}
                className="rounded-full border border-cafe/20 bg-papel/60 px-3.5 py-1.5 text-sm"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20" id="formacion">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div
              className="relative min-h-80 overflow-hidden rounded-[2rem] lg:col-span-4"
              data-reveal
            >
              <Image
                src={IMG.formacion.src}
                alt={IMG.formacion.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo/85 via-cafe-hondo/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-papel">
                <p className="kicker text-dorado">Formación</p>
                <p className="display mt-3 text-4xl">
                  El camino es el proceso.
                </p>
              </div>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {FORMACION.map((f, i) => (
                <li
                  key={f.title}
                  className={`rounded-3xl bg-papel p-6 ring-1 ring-cafe/10 sm:p-7 ${i === 0 ? "sm:col-span-2" : ""}`}
                  data-reveal
                >
                  <p className="kicker text-caramelo">{f.tag}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight">
                    {f.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-tinta-suave">
                    {f.text}
                  </p>
                  {i === 0 && (
                    <a
                      href={whatsappLink(
                        "¡Hola! Quiero info sobre el Preludio y las audiciones.",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-caramelo hover:underline"
                    >
                      Consultar por el próximo Preludio
                      <ArrowIcon className="size-4" />
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-24" id="horarios">
          <div
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
            data-reveal
          >
            <div>
              <p className="kicker text-caramelo">Horarios</p>
              <h3 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">
                Grilla semanal
              </h3>
            </div>
            <p className="max-w-sm text-tinta-suave">
              Tocá <strong className="font-semibold text-tinta">Probar</strong>{" "}
              en cualquier clase y te llega el mensaje armado por WhatsApp.
            </p>
          </div>
          <Horarios clases={clases} />
        </div>
      </div>
    </section>
  );
}
