import Link from "next/link";
import { EscenaOro } from "../escena-oro";
import { EstatuillaOro } from "../estatuilla-oro";
import { ArrowIcon } from "../icons";

const FILA_A = Array.from({ length: 4 });
const FILA_B = Array.from({ length: 4 });

/**
 * Martín Fierro de Oro de la Danza 2026. Una escena de teatro: la estatuilla (en 3D, EstatuillaOro)
 * sube desde la oscuridad hacia un cañón de luz y da una vuelta hasta quedar de frente, mientras
 * detrás corren dos filas de afiche. Abajo, el link a la página del premio. El movimiento lo
 * maneja EscenaOro; el estilo, `.oro` en globals.css.
 */
export function Oro() {
  return (
    <section
      id="oro"
      data-ancla-plena
      aria-labelledby="oro-title"
      className="on-dark grain relative -scroll-mt-20 bg-cafe-hondo text-papel"
    >
      <EscenaOro>
        <div
          data-sticky
          className="flex flex-col pt-24 group-data-[pin]:h-svh group-data-[pin]:pt-24 group-data-[pin]:pb-3 lg:pt-28"
        >
          <h2
            id="oro-title"
            className="kicker relative z-10 px-4 text-center text-balance text-dorado"
          >
            APTRA <span className="text-dorado/60">/</span> Martín Fierro de Oro
            de la Danza 2026
          </h2>

          <div
            data-escenario
            className="relative mt-6 h-[min(78svh,40rem)] group-data-[pin]:mt-4 group-data-[pin]:h-auto group-data-[pin]:flex-1"
          >
            {/* Cañón de luz desde arriba y su reflejo en el piso */}
            <div
              aria-hidden="true"
              className="oro-luz absolute inset-x-0 -top-28 bottom-0"
            />

            {/* Dos filas de afiche que corren en sentidos opuestos detrás de la estatuilla */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-x-clip"
            >
              <p className="oro-fila oro-fila-a afiche flex w-max text-[clamp(4.5rem,16vw,15rem)] font-black whitespace-nowrap [overflow-wrap:normal]">
                {FILA_A.map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: repetición decorativa fija
                  <span key={i} className="pr-[0.35em]">
                    Martín Fierro <span className="text-dorado">de Oro</span>
                    <span className="pl-[0.35em] text-dorado/50">·</span>
                  </span>
                ))}
              </p>
              <p className="oro-fila oro-fila-b afiche flex w-max text-[clamp(4.5rem,16vw,15rem)] font-black whitespace-nowrap text-papel/[0.12] [overflow-wrap:normal]">
                {FILA_B.map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: repetición decorativa fija
                  <span key={i} className="pr-[0.35em]">
                    De la danza argentina · Desde Morón ·
                  </span>
                ))}
              </p>
            </div>

            {/* La estatuilla en 3D, que gira con el avance; la foto recortada mientras carga y de reemplazo */}
            <div className="oro-estatuilla absolute bottom-0 left-1/2 aspect-[455/1190] h-[94%] -translate-x-1/2">
              <EstatuillaOro />
            </div>
          </div>

          {/* La página del premio: link interno, con la forma del link del hero */}
          <p className="relative z-10 mt-4 mb-20 px-4 text-center group-data-[pin]:mt-1 group-data-[pin]:mb-0">
            <Link
              href="/premios/martin-fierro-de-oro-2026"
              className="group/historia kicker inline-flex min-h-11 items-center gap-2 text-dorado"
            >
              La historia del Oro
              <ArrowIcon className="size-4 transition-transform group-hover/historia:translate-x-1" />
            </Link>
          </p>
        </div>
      </EscenaOro>
    </section>
  );
}
