import { whatsappLink } from "@/lib/site";
import { HeroVideo } from "../hero-video";
import { ArrowIcon, WhatsAppIcon } from "../icons";

const LOGROS = [
  { label: "Campeones", detail: "Danza Tu Danza Mundial 2022" },
  { label: "Finalistas", detail: "Got Talent Argentina 2023" },
  { label: "Golden Ticket", detail: "World of Dance Argentina 2023" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cafe-hondo text-papel"
    >
      <div className="absolute inset-0 -z-10">
        <HeroVideo
          posterDesktop="/video/hero-desktop-poster.jpg"
          posterMobile="/video/hero-mobile-poster.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-hondo via-cafe-hondo/45 to-cafe-hondo/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-hondo/70 via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-28 pb-10 sm:px-6 lg:px-10 lg:pb-14">
        <p className="kicker text-dorado">
          Danza · Teatro · Acrobacia — Morón, desde 2007
        </p>
        <h1
          id="hero-title"
          className="display mt-5 max-w-5xl text-[clamp(3.2rem,11vw,9.5rem)] font-medium"
        >
          Creamos para <em className="font-normal text-dorado">conmover.</em>
        </h1>
        <p className="display mt-3 text-[clamp(1.6rem,4.4vw,3.4rem)] font-light text-papel/85 italic">
          Para incomodar. Para recordar.
        </p>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-papel/85">
          Un estudio-casa donde chicos, adolescentes y adultos se forman como
          intérpretes: jazz contemporáneo, teatro físico, acrobacia en telas,
          folclore y comedia musical.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              "¡Hola! Quiero reservar una clase de prueba en NNeatreros.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-dorado px-7 py-4 font-semibold text-cafe-hondo transition-colors hover:bg-papel"
          >
            <WhatsAppIcon className="size-5" />
            Reservá tu clase de prueba
          </a>
          <a
            href="#horarios"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-papel/40 px-7 py-4 font-semibold transition-colors hover:border-papel hover:bg-papel/10"
          >
            Ver horarios
            <ArrowIcon className="size-5" />
          </a>
        </div>

        <ul className="mt-14 grid gap-4 border-t border-papel/20 pt-6 sm:grid-cols-3 sm:gap-8">
          {LOGROS.map((l) => (
            <li key={l.detail} className="flex items-baseline gap-3 sm:block">
              <p className="display text-2xl text-dorado sm:text-3xl">
                {l.label}
              </p>
              <p className="text-sm text-papel/75 sm:mt-1">{l.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
