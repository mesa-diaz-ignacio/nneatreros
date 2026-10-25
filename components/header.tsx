"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { Entrada } from "./entrada";
import { CloseIcon, LogoIcon } from "./icons";
import { getLenis } from "./smooth-scroll";

const TRIAL_MSG = "¡Hola! Quiero reservar una clase de prueba en NNeatreros.";
const CONTACTO_MSG = "¡Hola! Quiero hacer una consulta en NNeatreros.";

/** Altura (en px desde arriba) donde se mira qué sección queda detrás del header. */
const LINEA_HEADER = 32;
/** Respaldo por si no llega el animationend al cerrar el menú (un poco más que la animación). */
const CIERRE_MS = 600;

/** En la home las anclas van como <a> plano: <Link> hace preventDefault y Lenis no se entera del clic. */
function Enlace(props: React.ComponentProps<"a"> & { href: string }) {
  const enHome = usePathname() === "/";
  return enHome && props.href.startsWith("#") ? (
    <a {...props} />
  ) : (
    <Link {...props} />
  );
}

export function Header() {
  const pathname = usePathname();
  const enHome = pathname === "/";
  const [solid, setSolid] = useState(false);
  // Si detrás del header hay una sección oscura (section.on-dark): decide el tono.
  const [oscuro, setOscuro] = useState(true);
  const [open, setOpen] = useState(false);
  const [activo, setActivo] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activoRef = useRef(activo);

  // biome-ignore lint/correctness/useExhaustiveDependencies: las secciones cambian con la ruta
  useEffect(() => {
    const oscuras = Array.from(document.querySelectorAll("section.on-dark"));
    let frame = 0;
    const medir = () => {
      frame = 0;
      setSolid(window.scrollY > 30);
      setOscuro(
        oscuras.some((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= LINEA_HEADER && r.bottom > LINEA_HEADER;
        }),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Marca en la nav la sección de la home que cruza la franja media de la pantalla.
  useEffect(() => {
    if (!enHome) {
      setActivo(null);
      return;
    }
    const secciones = NAV.filter((n) => n.href.startsWith("#"))
      .map((n) => document.querySelector(n.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        // El ref se actualiza acá mismo: en un batch [entra B, sale A] el render todavía no pasó.
        for (const e of entries) {
          const id = `#${e.target.id}`;
          if (e.isIntersecting) activoRef.current = id;
          else if (id === activoRef.current) activoRef.current = null;
        }
        setActivo(activoRef.current);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of secciones) io.observe(s);
    return () => io.disconnect();
  }, [enHome]);

  // Fuera de la home, las anclas apuntan a "/#seccion"; en la home quedan "#seccion" para el scroll suave.
  const hrefDe = (href: string) =>
    href.startsWith("#") && !enHome ? `/${href}` : href;
  const esActivo = (href: string) =>
    href.startsWith("#") ? activo === href : pathname.startsWith(href);

  // Abre con la animación de CSS (dialog[open]); al cerrar marca data-cerrando, espera que termine
  // y recién ahí cierra. Lenis se frena con el menú abierto para que la rueda no mueva el fondo.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      delete dialog.dataset.cerrando;
      if (!dialog.open) dialog.showModal();
      // El foco inicial va al propio panel y no a la X: si no, Safari le pinta el anillo al abrir con un toque.
      dialog.focus();
      getLenis()?.stop();
      return;
    }
    getLenis()?.start();
    if (!dialog.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.dataset.cerrando = "";
    const cerrar = () => {
      if (dialog.dataset.cerrando === undefined) return;
      delete dialog.dataset.cerrando;
      dialog.close();
    };
    const onFin = (e: AnimationEvent) => e.target === dialog && cerrar();
    dialog.addEventListener("animationend", onFin);
    const respaldo = window.setTimeout(cerrar, CIERRE_MS);
    return () => {
      dialog.removeEventListener("animationend", onFin);
      window.clearTimeout(respaldo);
    };
  }, [open]);

  // Con cacheComponents la página que se deja queda oculta (Activity) en vez de desmontarse: el menú
  // se cierra ya, sin animación, para que su <dialog open> no deje trabado el scroll de la ruta nueva.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        delete dialog.dataset.cerrando;
        dialog.close();
        getLenis()?.start();
      }
      setOpen(false);
    };
  }, []);

  // Si se agranda la ventana con el menú abierto, se cierra (el menú es solo mobile).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        !oscuro
          ? "bg-papel/50 text-tinta backdrop-blur-sm"
          : solid
            ? "on-dark bg-cafe-hondo/50 text-papel backdrop-blur-sm"
            : "on-dark text-papel"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-10 px-4 sm:px-6 lg:gap-6 lg:px-10 xl:gap-10">
        <Enlace
          href={enHome ? "#inicio" : "/"}
          className="afiche flex h-11 items-center gap-2 whitespace-nowrap text-[1.85rem] font-black tracking-[0.01em]"
        >
          <LogoIcon className="h-9 w-auto shrink-0" />
          NNeatreros
          <span className="sr-only"> — inicio</span>
        </Enlace>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="afiche flex items-center whitespace-nowrap text-[1.2rem] font-semibold [overflow-wrap:normal] xl:text-[1.3rem]">
            {NAV.map((item, i) => (
              <Fragment key={item.href}>
                {i > 0 && (
                  <li
                    aria-hidden="true"
                    className={`px-2.5 font-light ${oscuro ? "text-dorado/70" : "text-caramelo/60"}`}
                  >
                    /
                  </li>
                )}
                <li>
                  <Enlace
                    href={hrefDe(item.href)}
                    aria-current={
                      esActivo(item.href)
                        ? item.href.startsWith("#")
                          ? "location"
                          : "page"
                        : undefined
                    }
                    className={`inline-flex h-11 items-center underline-offset-[5px] decoration-2 transition-colors hover:underline ${
                      esActivo(item.href)
                        ? oscuro
                          ? "text-dorado"
                          : "text-caramelo"
                        : ""
                    }`}
                  >
                    {item.label}
                  </Enlace>
                </li>
              </Fragment>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <div className="hidden sm:block">
            <Entrada
              href={whatsappLink(CONTACTO_MSG)}
              size="sm"
              tono={oscuro ? "dorado" : "cafe"}
            >
              Contactanos
            </Entrada>
          </div>
          <button
            type="button"
            className="afiche -mr-1 inline-flex h-11 items-center whitespace-nowrap px-1 text-[1.3rem] font-bold underline decoration-2 underline-offset-[5px] lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(true)}
          >
            Menú
          </button>
        </div>
      </div>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: clic en el fondo para cerrar; con teclado cierra Escape (nativo de <dialog>) */}
      <dialog
        id="menu-mobile"
        ref={dialogRef}
        aria-label="Menú"
        data-lenis-prevent
        tabIndex={-1}
        onClose={() => setOpen(false)}
        // Escape: se cierra con la misma animación que el resto
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="menu on-dark m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-cafe-hondo p-0 text-papel outline-none backdrop:bg-black/50"
      >
        <div className="grain flex min-h-full flex-col px-4 pb-8 sm:px-6">
          <div className="flex h-16 items-center justify-between border-b border-papel/15">
            <span className="afiche flex items-center gap-2 text-[1.85rem] font-black">
              <LogoIcon className="h-9 w-auto shrink-0" />
              NNeatreros
            </span>
            <button
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="size-6" />
            </button>
          </div>
          <nav aria-label="Principal (móvil)" className="flex-1 pt-4">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="border-b border-papel/15">
                  <Enlace
                    href={hrefDe(item.href)}
                    aria-current={
                      !item.href.startsWith("#") && esActivo(item.href)
                        ? "page"
                        : undefined
                    }
                    onClick={() => setOpen(false)}
                    className="afiche block py-3 text-[3.4rem] font-black active:text-dorado aria-[current=page]:text-dorado"
                  >
                    {/* Sube como las líneas del titular del hero, una tras otra. */}
                    <span className="linea">
                      <span style={{ "--i": i } as React.CSSProperties}>
                        {item.label}
                      </span>
                    </span>
                  </Enlace>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mb-5 text-sm text-papel/70">
            {SITE.address.street}, {SITE.address.floor} ·{" "}
            {SITE.address.locality}
          </p>
          <Entrada
            href={whatsappLink(TRIAL_MSG)}
            size="lg"
            detalle="Escribinos por WhatsApp"
            className="w-full"
          >
            Reservá tu clase de prueba
          </Entrada>
        </div>
      </dialog>
    </header>
  );
}
