import type { ReactNode } from "react";
import { GA_ID } from "@/lib/analytics";
import { instagramUrl, NAV, SITE, whatsappLink } from "@/lib/site";
import { BotonCookies } from "../aviso-cookies";
import { Enlace } from "../enlace";
import { Entrada } from "../entrada";
import {
  ArrowUpIcon,
  InstagramIcon,
  LogoIcon,
  PinIcon,
  WhatsAppIcon,
} from "../icons";

const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`;

/**
 * Footer convencional, pensado para quien no navega mucho: columnas con título, textos que dicen
 * qué hace cada link y áreas de toque grandes. Cierra con la marca gigante cortada por el borde.
 */
export function Footer() {
  return (
    <footer className="on-dark grain overflow-hidden bg-cafe-hondo text-papel">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-10 lg:pt-24">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <p className="afiche flex items-center gap-2 text-[2.2rem] font-black">
              <LogoIcon className="h-10 w-auto shrink-0" />
              {SITE.name}
            </p>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-papel/80">
              Estudio de danza, teatro y acrobacia en {SITE.address.locality}{" "}
              desde {SITE.foundedYear}.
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

          <Columna titulo="Secciones">
            {NAV.map((item) => (
              <li key={item.href}>
                <Enlace href={item.href} pagina={item.pagina} className={LINK}>
                  {item.label}
                </Enlace>
              </li>
            ))}
          </Columna>

          <Columna titulo="Contacto">
            <li>
              <Externo href={mapLink} icono={<PinIcon className="size-5" />}>
                {SITE.address.street}, {SITE.address.floor}
                <span className="block text-base text-papel/65">
                  {SITE.address.locality}, {SITE.address.region}
                </span>
              </Externo>
            </li>
            <li>
              <Externo
                href={whatsappLink(
                  "¡Hola! Quiero info sobre las clases de NNeatreros.",
                )}
                icono={<WhatsAppIcon className="size-5" />}
              >
                WhatsApp
                <span className="block text-base whitespace-nowrap text-papel/65">
                  {SITE.whatsappDisplay}
                </span>
              </Externo>
            </li>
          </Columna>

          <Columna titulo="Seguinos">
            <li>
              <Externo
                href={instagramUrl(SITE.instagram)}
                icono={<InstagramIcon className="size-5" />}
              >
                Instagram del estudio
                <span className="block text-base text-papel/65">
                  @{SITE.instagram}
                </span>
              </Externo>
            </li>
            <li>
              <Externo
                href={instagramUrl(SITE.instagramCompania)}
                icono={<InstagramIcon className="size-5" />}
              >
                Instagram de la compañía
                <span className="block text-base text-papel/65">
                  @{SITE.instagramCompania}
                </span>
              </Externo>
            </li>
          </Columna>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-papel/15 py-6 text-sm text-papel/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.legalName}. {SITE.address.locality}, desde{" "}
            {SITE.foundedYear}.
          </p>
          <div className="-my-2 flex items-center gap-6 self-start sm:self-auto">
            {GA_ID && (
              <BotonCookies className="inline-flex min-h-11 items-center text-base text-papel/80 transition-colors hover:text-dorado" />
            )}
            {/* #contenido existe en todas las páginas y Lenis lo lleva con scroll suave. */}
            <a
              href="#contenido"
              className="inline-flex min-h-11 items-center gap-2 text-base text-papel transition-colors hover:text-dorado"
            >
              Volver arriba
              <ArrowUpIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="afiche pointer-events-none -mb-[0.23em] select-none whitespace-nowrap bg-linear-to-b from-caramelo/45 to-cafe-hondo bg-clip-text text-center text-[22vw] font-black text-transparent"
      >
        {SITE.name}
      </p>
    </footer>
  );
}

const LINK =
  "inline-flex min-h-11 items-center py-1 text-lg leading-snug text-papel/90 transition-colors hover:text-dorado";

function Columna({
  titulo,
  className = "",
  children,
}: {
  titulo: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={titulo} className={className}>
      <h2 className="kicker text-dorado">{titulo}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </nav>
  );
}

function Externo({
  href,
  icono,
  children,
}: {
  href: string;
  icono: ReactNode;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-11 gap-3 py-1.5 text-lg leading-snug text-papel/90 transition-colors hover:text-dorado"
    >
      <span className="mt-0.5 shrink-0 text-dorado">{icono}</span>
      <span className="min-w-0">{children}</span>
    </a>
  );
}
