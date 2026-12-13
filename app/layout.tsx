import type { Metadata, Viewport } from "next";
import {
  Familjen_Grotesk,
  Fraunces,
  Sofia_Sans_Extra_Condensed,
} from "next/font/google";
import Script from "next/script";
import { AvisoCookies, MedicionClics } from "@/components/aviso-cookies";
import { SmoothScroll } from "@/components/smooth-scroll";
import { GA_ID, scriptInicial } from "@/lib/analytics";
import { OG_BASE } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
  // No está en la primera pantalla y sus dos archivos pesan ~270 KB: precargados competían en
  // mobile con lo que sí se ve primero. Se descarga sola cuando aparece texto en serif.
  preload: false,
});

// Condensada de afiche: todos los títulos, navbar y entradas.
const condensada = Sofia_Sans_Extra_Condensed({
  variable: "--font-condensada",
  subsets: ["latin"],
  display: "swap",
});

// Grotesca con remates de afiche: párrafos, kickers y botones.
const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  display: "swap",
});

const title = `${SITE.name} · Estudio de danza, teatro y acrobacia en Morón`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  keywords: [
    "clases de danza Morón",
    "estudio de danza Morón",
    "danza teatro",
    "jazz contemporáneo",
    "acrobacia en telas Morón",
    "clases de baile para chicos",
    "comedia musical",
    "NNeatreros",
    "NNEA Danza Teatro",
    "Martín Fierro de la Danza",
  ],
  alternates: { canonical: "/" },
  // La imagen la pone Next desde app/opengraph-image.jpg. Las páginas propias arman su Open Graph
  // con pageMeta() (lib/seo.ts), que repite esta base porque Next no mezcla objetos anidados.
  openGraph: {
    ...OG_BASE,
    url: "/",
    title,
    description: SITE.description,
  },
  // Sin title ni description: Next los toma del Open Graph de cada página (si no, las páginas
  // propias se compartirían en X con el título de la home).
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#432818",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      // el script inline agrega "js" antes de hidratar
      suppressHydrationWarning
      className={`${fraunces.variable} ${condensada.variable} ${familjen.variable} antialiased`}
    >
      <head>
        {/* Marca que hay JS antes del primer pintado: habilita las animaciones de aparición. */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: script estático propio
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {/* Consentimiento por defecto antes que gtag.js (lib/analytics.ts). */}
        {GA_ID && (
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: script estático propio
            dangerouslySetInnerHTML={{ __html: scriptInicial(GA_ID) }}
          />
        )}
      </head>
      <body className="min-h-dvh">
        {/* Filtro del grano de las entradas (components/entrada.tsx). Sin display:none: así
            algunos navegadores dejan de resolver url(#grano). */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="grano">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".9"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix values="0 0 0 0 .26 0 0 0 0 .16 0 0 0 0 .09 0 0 0 .08 0" />
          </filter>
        </svg>
        <SmoothScroll />
        {children}
        {GA_ID && (
          <>
            {/* lazyOnload: Google se descarga cuando la página ya terminó de cargar. */}
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="lazyOnload"
            />
            <AvisoCookies />
            <MedicionClics />
          </>
        )}
      </body>
    </html>
  );
}
