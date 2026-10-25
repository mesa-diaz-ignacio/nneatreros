"use client";

import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronIcon } from "./icons";

type Opcion = { value: string; label: string };

/*
  Select propio en vidrio, para no depender del menú del sistema operativo.
  Patrón WAI-ARIA "select-only combobox": el foco queda en el botón y la opción resaltada
  se anuncia con aria-activedescendant.
*/
export function Desplegable({
  id,
  labelId,
  opciones,
  value,
  onChange,
}: {
  id: string;
  labelId: string;
  opciones: Opcion[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [abierto, setAbierto] = useState(false);
  const [resaltada, setResaltada] = useState(0);
  const [arriba, setArriba] = useState(false);
  const [alto, setAlto] = useState<number>();
  const rootRef = useRef<HTMLDivElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const elegida = Math.max(
    0,
    opciones.findIndex((o) => o.value === value),
  );

  useEffect(() => {
    if (!abierto) return;
    // `pointerdown` en captura: iOS Safari no dispara `click` al tocar zonas no interactivas y el
    // menú quedaba abierto. Los toques dentro (el botón, las opciones) los resuelve su `click`.
    const fuera = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setAbierto(false);
    };
    // Al rotar o cambiar el ancho la dirección y el alto calculados ya no valen: se cierra.
    // Solo el ancho: en iOS la barra de direcciones cambia el alto al scrollear.
    const ancho = window.innerWidth;
    const alRedimensionar = () => {
      if (window.innerWidth !== ancho) setAbierto(false);
    };
    const alRotar = () => setAbierto(false);
    document.addEventListener("pointerdown", fuera, true);
    window.addEventListener("resize", alRedimensionar);
    window.addEventListener("orientationchange", alRotar);
    return () => {
      document.removeEventListener("pointerdown", fuera, true);
      window.removeEventListener("resize", alRedimensionar);
      window.removeEventListener("orientationchange", alRotar);
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    listRef.current?.children[resaltada]?.scrollIntoView({ block: "nearest" });
  }, [abierto, resaltada]);

  const abrir = (indice = elegida) => {
    // Si abajo no entra, abre hacia donde haya más lugar (arriba descuenta la navbar fija),
    // y nunca más alta que ese lugar.
    const r = rootRef.current?.getBoundingClientRect();
    if (r) {
      const abajo = window.innerHeight - r.bottom - 16;
      const encima = r.top - 80;
      const subir = abajo < 320 && encima > abajo;
      setArriba(subir);
      setAlto(Math.min(320, Math.max(120, subir ? encima : abajo)));
    }
    setResaltada(indice);
    setAbierto(true);
  };

  // Devuelve el foco al botón: con VoiceOver/TalkBack el toque en la opción lo deja perdido.
  const cerrar = () => {
    setAbierto(false);
    botonRef.current?.focus({ preventScroll: true });
  };

  const elegir = (indice: number) => {
    const o = opciones[indice];
    if (o) onChange(o.value);
    cerrar();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const ultima = opciones.length - 1;
    if (!abierto) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        abrir();
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        abrir(e.key === "Home" ? 0 : ultima);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setResaltada((i) => Math.min(i + 1, ultima));
        break;
      case "ArrowUp":
        e.preventDefault();
        setResaltada((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setResaltada(0);
        break;
      case "End":
        e.preventDefault();
        setResaltada(ultima);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        elegir(resaltada);
        break;
      case "Escape":
        e.preventDefault();
        cerrar();
        break;
      case "Tab":
        setAbierto(false);
        break;
      default:
        // Tipear una letra salta a la primera opción que empieza con ella.
        if (e.key.length === 1) {
          const letra = e.key.toLowerCase();
          const i = opciones.findIndex((o) =>
            o.label.toLowerCase().startsWith(letra),
          );
          if (i >= 0) setResaltada(i);
        }
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={botonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={abierto ? `${listId}-${resaltada}` : undefined}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={onKeyDown}
        className="flex w-full items-center justify-between gap-3 rounded-full bg-white/50 px-4 py-2.5 text-left pointer-coarse:min-h-11 text-sm font-medium text-tinta shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_0_1px_rgb(43_25_14/0.08),0_4px_12px_rgb(43_25_14/0.06)] backdrop-blur-xl transition-colors hover:bg-white/70"
      >
        <span className="truncate">{opciones[elegida]?.label}</span>
        <ChevronIcon
          className={`size-4 shrink-0 text-cafe transition-transform duration-300 ${
            abierto ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        // Lenis se come la rueda del mouse: sin esto la lista no scrollea.
        data-lenis-prevent
        style={{ maxHeight: alto }}
        className={`no-scrollbar absolute inset-x-0 z-30 max-h-80 overflow-y-auto overscroll-contain rounded-[22px] bg-white/70 p-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_0_1px_rgb(43_25_14/0.06),0_18px_40px_-8px_rgb(43_25_14/0.25)] backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(.3,.7,.2,1)] ${
          arriba ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"
        } ${
          abierto
            ? "visible scale-100 opacity-100"
            : `pointer-events-none invisible scale-[.97] opacity-0 ${arriba ? "translate-y-1" : "-translate-y-1"}`
        }`}
      >
        {opciones.map((o, i) => {
          const seleccionada = i === elegida;
          return (
            // biome-ignore lint/a11y/useKeyWithClickEvents lint/a11y/useFocusableInteractive: el teclado y el foco los maneja el combobox (aria-activedescendant)
            <div
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={seleccionada}
              onPointerEnter={() => setResaltada(i)}
              onClick={() => elegir(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2 text-sm transition-colors pointer-coarse:min-h-11 ${
                i === resaltada ? "bg-cafe/[0.08]" : ""
              } ${seleccionada ? "font-semibold text-tinta" : "font-medium text-tinta-suave"}`}
            >
              <span>{o.label}</span>
              {seleccionada && (
                <CheckIcon className="size-4 shrink-0 text-caramelo" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
