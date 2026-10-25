"use client";

import { useEffect } from "react";

/** Activa las apariciones [data-reveal] al entrar en pantalla. Un solo observer para toda la página. */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const html = document.documentElement;
    // Si la hidratación tardó más que la red de seguridad de globals.css (2,5 s), esa animación ya
    // mostró todo: se deja visible antes de activar, si no vuelve a opacity 0 y parpadea.
    // Solo en la primera carga; en las navegaciones del cliente .reveal-ready ya está puesta.
    if (!html.classList.contains("reveal-ready") && performance.now() > 2500) {
      for (const el of els) el.classList.add("is-visible");
      for (const album of document.querySelectorAll<HTMLElement>(
        "[data-album]",
      ))
        album.dataset.visto = "";
      html.classList.add("reveal-ready");
      return;
    }
    html.classList.add("reveal-ready");
    if (!("IntersectionObserver" in window)) {
      for (const el of els) el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    for (const el of els) io.observe(el);
    // Contenido que el cliente agrega después (filtros) no lleva data-reveal, así que no queda oculto.
    return () => io.disconnect();
  }, []);
  return null;
}
