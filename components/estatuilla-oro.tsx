"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { Estatuilla3D } from "./estatuilla-3d";

const ALT =
  "La estatuilla dorada del Martín Fierro de Oro de la Danza, con su placa de APTRA";
const MOTION_MQ = "(prefers-reduced-motion: no-preference)";

const suscribir = (aviso: () => void) => {
  const mq = window.matchMedia(MOTION_MQ);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
};
const conMovimiento = () => window.matchMedia(MOTION_MQ).matches;
const sinMovimiento = () => false;

/**
 * La estatuilla de la escena del Oro (components/sections/oro.tsx): va dentro de `.oro-estatuilla`.
 *
 * Arranca con la foto recortada, con la sombra y el brillo que usan su silueta. Si hay movimiento
 * permitido se monta la estatuilla 3D encima; con su primer cuadro la foto se va con un fundido y
 * se desmonta (la sombra y el brillo no calzan con la figura girando). Con movimiento reducido,
 * sin WebGL o si el 3D falla, queda la foto.
 */
export function EstatuillaOro() {
  const movimiento = useSyncExternalStore(
    suscribir,
    conMovimiento,
    sinMovimiento,
  );
  const [fallo, setFallo] = useState(false);
  const [lista, setLista] = useState(false);
  const [fotoFuera, setFotoFuera] = useState(false);
  const con3d = movimiento && !fallo;
  const cruzada = con3d && lista;

  return (
    <>
      {cruzada && fotoFuera ? null : (
        <div
          aria-hidden={cruzada || undefined}
          className={`absolute inset-0 transition-opacity duration-700 ${cruzada ? "opacity-0" : ""}`}
          onTransitionEnd={(ev) => {
            if (ev.target === ev.currentTarget && cruzada) setFotoFuera(true);
          }}
        >
          <Image
            src="/img/oro/estatuilla.png"
            alt={ALT}
            fill
            sizes="(min-width: 1024px) 34vh, 28vh"
            className="object-contain drop-shadow-[0_0_40px_color-mix(in_oklab,var(--dorado)_22%,transparent)]"
          />
          <div aria-hidden="true" className="oro-sombra absolute inset-0" />
          <div aria-hidden="true" className="oro-brillo absolute inset-0" />
        </div>
      )}
      {con3d ? (
        <Estatuilla3D
          alt={ALT}
          fallback={null}
          onLista={() => setLista(true)}
          onFallback={() => {
            setFallo(true);
            setLista(false);
            setFotoFuera(false);
          }}
          className="h-full w-full"
        />
      ) : null}
    </>
  );
}
