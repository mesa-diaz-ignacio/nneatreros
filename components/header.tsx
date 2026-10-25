"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, whatsappLink } from "@/lib/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";

const TRIAL_MSG = "¡Hola! Quiero reservar una clase de prueba en NNeatreros.";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Si se agranda la ventana con el menú abierto, se cierra (el menú es solo mobile).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${
        solid
          ? "bg-papel/95 text-tinta shadow-[0_1px_0_rgba(67,40,24,0.12)] backdrop-blur"
          : "on-dark bg-gradient-to-b from-black/45 to-transparent text-papel"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-10">
        <a
          href="#inicio"
          className="display text-2xl font-semibold tracking-tight lg:text-[1.7rem]"
        >
          NNeatreros
          <span className="sr-only"> — inicio</span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(TRIAL_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${
              solid
                ? "bg-cafe text-papel hover:bg-caramelo"
                : "bg-dorado text-cafe-hondo hover:bg-papel"
            }`}
          >
            <WhatsAppIcon className="size-4" />
            Clase de prueba
          </a>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(true)}
          >
            <MenuIcon className="size-6" />
          </button>
        </div>
      </div>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: clic en el fondo para cerrar; con teclado cierra Escape (nativo de <dialog>) */}
      <dialog
        id="menu-mobile"
        ref={dialogRef}
        aria-label="Menú"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-cafe p-0 text-papel backdrop:bg-black/50"
      >
        <div className="grain flex h-full flex-col px-4 pt-3 pb-8 sm:px-6">
          <div className="flex h-12 items-center justify-between">
            <span className="display text-2xl font-semibold">NNeatreros</span>
            <button
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-full"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="size-6" />
            </button>
          </div>
          <nav aria-label="Principal (móvil)" className="mt-10 flex-1">
            <ul className="space-y-1">
              {NAV.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline gap-4 py-3 text-4xl"
                  >
                    <span aria-hidden="true" className="kicker text-dorado">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappLink(TRIAL_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-dorado px-6 py-4 font-semibold text-cafe-hondo"
          >
            <WhatsAppIcon className="size-5" />
            Reservá tu clase de prueba
          </a>
        </div>
      </dialog>
    </header>
  );
}
