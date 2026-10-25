import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Contenido de la Google Sheet: se revisa cada hora. `expire` largo para que, si la
    // planilla falla, se siga sirviendo la última versión buena en vez de una página de error.
    sheet: {
      stale: 300,
      revalidate: 3600,
      expire: 60 * 60 * 24 * 365,
    },
  },
  // Los CSV semilla se leen con fs en el servidor: hay que incluirlos en el bundle de Vercel.
  outputFileTracingIncludes: {
    "/*": ["./data/seed/**/*.csv"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
