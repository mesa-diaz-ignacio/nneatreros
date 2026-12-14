import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Probar desde el celular en la red local (http://192.168.x.x:3001): sin esto el dev server
  // bloquea sus assets, la página no hidrata y nada con JS funciona (menú, header).
  allowedDevOrigins: ["192.168.*.*"],
  partialPrefetching: true,
  experimental: {
    // El CSS va en un <style> dentro del HTML y no en un <link> aparte: se ahorra un pedido que
    // bloqueaba el primer pintado (el LCP de la home es texto del hero que sale en ese pintado).
    // Lighthouse mobile: LCP de 1,7 s a 0,9 s en local. El precio: el HTML pesa ~50 KB más
    // (gzip) y el CSS no queda en caché entre visitas. Solo actúa en producción, no en dev.
    inlineCss: true,
  },
  // La página no usa metadata en streaming. Con la lista por defecto, los bots de previews
  // (WhatsApp, Facebook, Twitter…) saltean el HTML estático y fuerzan un render dinámico que
  // vuelve a pedir la planilla: lento, y con la planilla caída, un 500 sin preview del link.
  // Una regex que no matchea nada hace que reciban el mismo HTML cacheado que cualquier visitante.
  htmlLimitedBots: /(?!)/,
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
