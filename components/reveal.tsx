"use client";

import { useEffect } from "react";

/** Activa las apariciones [data-reveal] al entrar en pantalla. Un solo observer para toda la página. */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    document.documentElement.classList.add("reveal-ready");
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
