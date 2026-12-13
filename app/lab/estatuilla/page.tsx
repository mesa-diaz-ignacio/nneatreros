import type { Metadata } from "next";
import { LabEstatuilla } from "./lab";

export const metadata: Metadata = {
  title: "Laboratorio · Estatuilla 3D",
  robots: { index: false, follow: false },
};

/** Banco de pruebas de la estatuilla 3D (components/estatuilla-3d.tsx). No se enlaza ni se indexa. */
export default function LabEstatuillaPage() {
  return <LabEstatuilla />;
}
