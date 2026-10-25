import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal";
import { Footer } from "@/components/sections/footer";

/** Lo que comparten todas las páginas: salto al contenido, header y footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cafe focus:px-4 focus:py-2 focus:text-papel"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      {/* Va por página (no en el layout) para que vuelva a montarse en cada navegación. */}
      <RevealObserver />
    </>
  );
}
