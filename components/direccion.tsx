import Image from "next/image";
import type { CSSProperties } from "react";
import type { Docente } from "@/lib/content";
import { FOCO_DIRECTORES, IMG } from "@/lib/images";
import { instagramUrl, SITE } from "@/lib/site";
import { InstagramIcon } from "./icons";
import { SmartImage } from "./smart-image";

/**
 * Dirección como página de créditos de un programa de mano: los nombres en grande y la foto de los dos juntos. Al pasar por la ficha de uno, un cañón de luz lo
 * marca en la foto (CSS con :has, ver .escena en globals.css).
 */
export function Direccion({ directores }: { directores: Docente[] }) {
  const foto = IMG.historia.directores;
  // Solo se iluminan los que tienen posición en la foto; la ficha usa el mismo índice.
  // Sin foco la ficha no lleva data-luz-de: ni luz ni zoom hacia un punto que no es nadie.
  const focos = directores.map((d) => FOCO_DIRECTORES[d.id]);

  return (
    <div className="direccion mt-28 lg:mt-40">
      <div data-reveal>
        <p className="kicker text-caramelo">Dirección</p>
        <h3 className="display mt-3 text-[clamp(3.2rem,10vw,9.5rem)] text-balance">
          <NombresUnidos nombres={directores.map((d) => d.nombre)} />
        </h3>
      </div>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        {/* La foto queda cuadrada como el original (si se estira, object-cover recorta y las luces --x
            no caen sobre nadie); en desktop acompaña al scroll de las fichas. */}
        <figure
          className="min-w-0 lg:sticky lg:top-28 lg:col-span-7 lg:self-start"
          data-reveal
        >
          <div
            className="escena muescas relative aspect-square overflow-hidden bg-arena [--corte:22px]"
            style={
              Object.fromEntries(
                focos.flatMap((x, i) =>
                  x == null ? [] : [[`--x${i}`, `${x}%`]],
                ),
              ) as CSSProperties
            }
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
              className="escena-foto object-cover"
            />
            {directores.map(
              (d, i) =>
                focos[i] != null && (
                  <div
                    key={d.id}
                    aria-hidden
                    className="luz"
                    data-luz={i}
                    style={{ "--x": `${focos[i]}%` } as CSSProperties}
                  >
                    <span className="luz-nombre kicker">
                      {d.nombre.split(" ")[0]}
                    </span>
                  </div>
                ),
            )}
            {foto.credit && (
              <figcaption className="absolute top-4 right-6 text-xs text-papel/85 [text-shadow:0_1px_6px_rgb(0_0_0/0.5)]">
                Foto: {foto.credit}
              </figcaption>
            )}
          </div>
        </figure>

        <div className="min-w-0 lg:col-span-5">
          <p
            className="font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-snug text-balance"
            data-reveal
          >
            Fundaron el estudio en {SITE.foundedYear} y lo dirigen juntos: crean
            las obras, arman los elencos y siguen dando clase.
          </p>

          <ol className="mt-10 space-y-10">
            {directores.map((d, i) => (
              <li
                key={d.id}
                data-luz-de={focos[i] != null ? i : undefined}
                // En touch no hay hover: el toque enfoca la ficha y :focus-within enciende su luz.
                tabIndex={focos[i] != null ? 0 : undefined}
                className="ficha group grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-6"
                data-reveal
              >
                <div className="muescas relative aspect-[4/5] overflow-hidden bg-arena [--corte:10px]">
                  {/* Las iniciales quedan debajo de la foto: si la remota no carga, se ven ellas. */}
                  <span
                    aria-hidden={d.foto ? true : undefined}
                    className="grid size-full place-items-center font-serif text-2xl text-tinta-suave"
                  >
                    {iniciales(d.nombre)}
                  </span>
                  {d.foto && (
                    <SmartImage
                      src={d.foto}
                      alt={d.nombre}
                      sizes="80px"
                      className="object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 group-focus-within:grayscale-0"
                    />
                  )}
                </div>
                <div>
                  <p className="kicker text-tinta-suave tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h4 className="mt-1.5 font-serif text-[1.75rem] leading-tight transition-colors duration-300 group-hover:text-caramelo">
                    {d.nombre}
                  </h4>
                  {d.disciplinas && (
                    <p className="mt-1.5 text-sm font-medium text-caramelo">
                      {d.disciplinas
                        .split(/\s*;\s*/)
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                  {d.bio && (
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-tinta-suave">
                      {d.bio}
                    </p>
                  )}
                  {d.instagram && (
                    <a
                      href={instagramUrl(d.instagram)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mb-3 inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-caramelo hover:underline"
                    >
                      <InstagramIcon className="size-4" />@{d.instagram}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** "Natividad & Natanael": nombres de pila, con el último unido por un ampersand en caramelo. */
function NombresUnidos({ nombres }: { nombres: string[] }) {
  const pilas = nombres.map((n) => n.split(" ")[0]);
  const ultimo = pilas.pop();
  if (pilas.length === 0) return <>{ultimo}</>;
  return (
    <>
      {pilas.join(", ")} <em className="text-caramelo">&amp;</em> {ultimo}
    </>
  );
}

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
