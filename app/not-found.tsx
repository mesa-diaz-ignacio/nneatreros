import type { Metadata } from "next";
import Link from "next/link";
import { Entrada } from "@/components/entrada";
import { ArrowIcon } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { whatsappLink } from "@/lib/site";

// Next ya agrega un noindex en el 404; el robots propio pisa el «index, follow» del layout para
// que no queden dos directivas opuestas. Sin canonical: el del layout apunta a la home.
export const metadata: Metadata = {
  title: "Página no encontrada",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

const CAMINOS = [
  {
    href: "/#clases",
    label: "Clases y horarios",
    detalle: "Danza, teatro y acrobacia para todas las edades",
  },
  {
    href: "/competencias",
    label: "Premios y trayectoria",
    detalle: "Del Martín Fierro de Oro 2026 a los certámenes de cada año",
  },
  {
    href: "/conocenos",
    label: "Cómo llegar",
    detalle: "La dirección del estudio y las preguntas de antes de venir",
  },
] as const;

/** 404 con la apertura oscura de las páginas propias y los caminos más buscados. */
export default function NotFound() {
  return (
    <PageShell>
      <section
        id="no-encontrada"
        aria-labelledby="no-encontrada-title"
        className="on-dark grain bg-cafe-hondo text-papel"
      >
        {/* Abre su propia página: el padding de arriba deja lugar al header fijo. */}
        <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-10 lg:pt-40 lg:pb-32">
          <div data-reveal>
            <p className="kicker text-dorado">Error 404</p>
            <h1
              id="no-encontrada-title"
              className="afiche mt-6 text-[clamp(4.2rem,14.5vw,13rem)] font-black"
            >
              Esta página
              <br />
              <em className="text-dorado not-italic">no existe.</em>
            </h1>
          </div>

          <div className="mt-14 grid gap-12 border-t border-papel/15 pt-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5" data-reveal>
              <p className="text-lg leading-relaxed text-papel/85">
                Puede que la hayamos movido o que el link tenga un error. Seguí
                por alguno de estos caminos o escribinos y te ayudamos.
              </p>
              <Entrada
                href={whatsappLink(
                  "¡Hola! Quiero hacer una consulta en NNeatreros.",
                )}
                className="mt-8"
              >
                Contactanos
              </Entrada>
            </div>

            <ul className="divide-y divide-papel/15 lg:col-span-7" data-reveal>
              {CAMINOS.map((c) => (
                <li key={c.href} className="py-5 first:pt-0">
                  <Link
                    href={c.href}
                    className="group -my-2.5 inline-flex min-h-11 items-center gap-2 font-semibold text-dorado hover:underline"
                  >
                    {c.label}
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-1 text-sm text-papel/70">{c.detalle}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
