"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Botón flotante: aparece después del hero y se esconde donde ya hay CTAs de WhatsApp. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    // Zonas donde sobra o tapa: el hero y Contacto tienen su CTA y la grilla un botón por clase.
    const zonas = ["contacto", "horarios"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let heroVisible = hero !== null;
    const enZona = new Set<Element>();
    const update = () => setVisible(!heroVisible && enZona.size === 0);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        else if (e.isIntersecting) enZona.add(e.target);
        else enZona.delete(e.target);
      }
      update();
    });
    if (hero) io.observe(hero);
    for (const z of zonas) io.observe(z);
    update();
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink("¡Hola! Quiero info sobre las clases de NNeatreros.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      // oculto = fuera del foco y del árbol de accesibilidad
      inert={!visible}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/25 transition-[opacity,transform] duration-300 hover:scale-105 sm:right-6 sm:bottom-6 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
