import type { Metadata, Viewport } from "next";
import {
  Familjen_Grotesk,
  Fraunces,
  Sofia_Sans_Extra_Condensed,
} from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SITE } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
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
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: SITE.name,
    title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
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
      </head>
      <body className="min-h-dvh">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
