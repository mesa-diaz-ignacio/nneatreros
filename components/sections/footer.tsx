import { SITE } from "@/lib/site";

export function Footer() {
  return (
    // Sigue el fondo de Contacto: solo la marca gigante en café, cortada por el borde inferior.
    <footer className="grain overflow-hidden bg-crema pt-16 md:pt-24">
      <p className="afiche pointer-events-none -mb-[0.23em] select-none whitespace-nowrap bg-linear-to-t from-cafe-hondo to-cafe bg-clip-text text-center text-[22vw] font-black text-transparent">
        {SITE.name}
      </p>
    </footer>
  );
}
