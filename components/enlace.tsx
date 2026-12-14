"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Link a una entrada de NAV. En la home las anclas van como <a> plano ("#seccion"): <Link> hace
 * preventDefault y Lenis no se entera del clic. Fuera de la home apuntan a su `pagina` si la
 * tienen y, si no, a "/#seccion".
 */
export function Enlace({
  href,
  pagina,
  ...props
}: React.ComponentProps<"a"> & { href: string; pagina?: string }) {
  const enHome = usePathname() === "/";
  if (!href.startsWith("#")) return <Link href={href} {...props} />;
  return enHome ? (
    <a href={href} {...props} />
  ) : (
    <Link href={pagina ?? `/${href}`} {...props} />
  );
}
