import { instagramUrl, NAV, SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "../icons";

export function Footer({ credits }: { credits: string[] }) {
  return (
    <footer className="on-dark bg-cafe-hondo text-papel">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="display text-[clamp(3rem,9vw,6.5rem)] leading-none">
              NNeatreros
            </p>
            <p className="mt-4 max-w-md text-papel/75">
              Estudio de danza, teatro y acrobacia. Dirección de Natividad
              Figueroa y Natanael Viltes.
            </p>
          </div>
          <nav aria-label="Pie de página" className="lg:col-span-3">
            <ul className="space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-papel/80 hover:text-dorado">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 lg:col-span-3">
            <p>
              {SITE.address.street}, {SITE.address.floor}
              <br />
              {SITE.address.locality}, {SITE.address.region}
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-papel/80 hover:text-dorado"
            >
              <WhatsAppIcon className="size-4" />
              {SITE.whatsappDisplay}
            </a>
            <a
              href={instagramUrl(SITE.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-papel/80 hover:text-dorado"
            >
              <InstagramIcon className="size-4" />@{SITE.instagram}
            </a>
            <a
              href={instagramUrl(SITE.instagramCompania)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-papel/80 hover:text-dorado"
            >
              <InstagramIcon className="size-4" />@{SITE.instagramCompania}
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-papel/15 pt-6 text-xs text-papel/55 sm:flex-row sm:justify-between">
          <p>© {SITE.name}. Morón, Buenos Aires.</p>
          {credits.length > 0 && <p>Fotografía: {credits.join(", ")}.</p>}
        </div>
      </div>
    </footer>
  );
}
