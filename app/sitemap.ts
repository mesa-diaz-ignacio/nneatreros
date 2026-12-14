import type { MetadataRoute } from "next";
import { splitEventos } from "@/lib/content";
import { getContent } from "@/lib/data";
import { DISCIPLINAS } from "@/lib/disciplinas";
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
  "/premios/martin-fierro-de-oro-2026": "2026-12-13",
  "/clases": "2026-12-13",
  "/compania-nnea": "2026-12-13",
  "/compania-nnea/cachivache": "2026-12-13",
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
    {
      url: url("/clases"),
      lastModified: ACTUALIZADO["/clases"],
      changeFrequency: "weekly",
      priority: 0.9,
      images: [url("/img/clases/clase-docente-y-grupo.jpg")],
    },
    ...DISCIPLINAS.map((d) => ({
      url: url(`/clases/${d.slug}`),
      lastModified: ACTUALIZADO["/clases"],
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(d.foto ? { images: [url(d.foto.src)] } : {}),
    })),
    {
      url: url("/compania-nnea"),
      lastModified: masNueva(ACTUALIZADO["/compania-nnea"], ultimoEvento),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        url("/img/historia/equipo-nnea-2026.jpg"),
        ...Object.values(IMG.compania).map((f) => url(f.src)),
        url("/img/eventos/ovejas-negras-2022.jpg"),
        url("/img/eventos/vestigio-luxor-2025.jpg"),
      ],
    },
    {
      url: url("/compania-nnea/cachivache"),
      lastModified: masNueva(
        ACTUALIZADO["/compania-nnea/cachivache"],
        ultimoEvento,
      ),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        url("/img/eventos/cachivache-el-cubo-2026.jpg"),
        url("/img/eventos/cachivache-estreno-mexico-2026.jpg"),
        url("/img/compania/cachivache-cuerpos-apilados.jpg"),
        url("/img/compania/cachivache-elenco-sillon-rojo.jpg"),
        url("/img/compania/cachivache-sillon-rojo.jpg"),
        url("/img/compania/cachivache-luz-azul.jpg"),
        url("/img/compania/cachivache-estructura-suspendida.jpg"),
        url("/img/compania/cachivache-elenco-amarillo.jpg"),
      ],
    },
    {
      url: url("/premios/martin-fierro-de-oro-2026"),
      lastModified: ACTUALIZADO["/premios/martin-fierro-de-oro-2026"],
      changeFrequency: "yearly",
      priority: 0.9,
      images: [
        url("/img/eventos/martin-fierro-oro-2026.jpg"),
        url("/img/prensa/martin-fierro-oro-2026-estatuilla.jpg"),
        url("/img/prensa/martin-fierro-oro-2026-gala.jpg"),
        url("/img/eventos/apertura-martin-fierro-2026.jpg"),
        url("/img/eventos/martin-fierro-danza-2025.jpg"),
      ],
    },
  ];
}
