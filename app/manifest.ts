import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Para «Agregar a inicio». Colores de app/globals.css: papel de fondo y cafe (el themeColor del
// layout) en la barra.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} · Estudio de danza, teatro y acrobacia en Morón`,
    short_name: SITE.name,
    description: SITE.description,
    lang: "es-AR",
    start_url: "/",
    display: "browser",
    background_color: "#fbf7f1",
    theme_color: "#432818",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon1.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
