"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Botón flotante: aparece después del hero (ahí ya hay un CTA) y se esconde sobre el contacto. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const contacto = document.getElementById("contacto");
    let heroVisible = true;
    let contactoVisible = false;
    const update = () => setVisible(!heroVisible && !contactoVisible);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === contacto) contactoVisible = e.isIntersecting;
      }
      update();
    });
    if (hero) io.observe(hero);
    else heroVisible = false;
    if (contacto) io.observe(contacto);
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
