import type { MetadataRoute } from "next";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import { ALBUM_HISTORIA, IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// new URL(path, base) evita dobles barras aunque cambie SITE.url (y deja pasar URLs absolutas).
const url = (path: string) => new URL(path, SITE.url).toString();

/**
 * Último cambio de texto o diseño de cada página que no viene de la planilla. Actualizarlo al
 * publicar un cambio que importe (no por cualquier retoque): Google ignora un lastmod que se
 * mueve sin que cambie el contenido.
 */
const ACTUALIZADO = {
  "/": "2026-12-13",
  "/competencias": "2026-12-13",
  "/conocenos": "2026-12-13",
} as const;

/** La fecha más nueva entre las dadas ("AAAA-MM-DD"), sin contar las vacías. */
const masNueva = (...fechas: (string | null | undefined)[]) =>
  fechas
    .filter((f): f is string => Boolean(f))
    .sort()
    .at(-1);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { eventos, today } = await getContent();
  const { pasados } = splitEventos(eventos, today);
  // Cuando un evento pasa, cambia la trayectoria (y lo que la home muestra de lo que viene).
  const ultimoEvento = masNueva(...pasados.map((e) => e.fechaFin ?? e.fecha));

  const fotosHome = [
    IMG.historia.directores,
    ...ALBUM_HISTORIA,
    ...Object.values(IMG.formacion),
    ...Object.values(IMG.compania),
  ].map((f) => url(f.src));
  const fotosCompetencias = pasados.flatMap((e) =>
    e.imagen ? [url(e.imagen)] : [],
  );

  return [
    {
      url: url("/"),
      lastModified: masNueva(ACTUALIZADO["/"], ultimoEvento),
      changeFrequency: "weekly",
      priority: 1,
      images: [...new Set(fotosHome)],
    },
    {
      url: url("/competencias"),
      lastModified: masNueva(ACTUALIZADO["/competencias"], ultimoEvento),
      changeFrequency: "weekly",
      priority: 0.8,
      images: [...new Set(fotosCompetencias)],
    },
    {
      url: url("/conocenos"),
      lastModified: ACTUALIZADO["/conocenos"],
      changeFrequency: "monthly",
      priority: 0.8,
      images: [url(IMG.conocenos.salon.src)],
    },
  ];
}
