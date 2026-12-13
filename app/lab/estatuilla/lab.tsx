"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Estatuilla3D } from "@/components/estatuilla-3d";
import { FOTO as ENCUADRE, PLACA_ESQUINAS } from "@/lib/estatuilla-3d/modelo";

const FOTO = "/img/oro/estatuilla.png";
const ANCHO = 455;
const ALTO = 1190;

/** Opacidad de cada píxel de una imagen o lienzo, llevado al tamaño de la foto de referencia. */
function silueta(origen: CanvasImageSource): Uint8ClampedArray {
  const c = document.createElement("canvas");
  c.width = ANCHO;
  c.height = ALTO;
  const x = c.getContext("2d", { willReadFrequently: true });
  if (!x) return new Uint8ClampedArray(ANCHO * ALTO * 4);
  x.drawImage(origen, 0, 0, ANCHO, ALTO);
  return x.getImageData(0, 0, ANCHO, ALTO).data;
}

/** Recortes de la foto para mirar de cerca, con `?calce=1&zona=cara`. */
const ZONAS: Record<
  string,
  { x: number; y: number; ancho: number; alto: number }
> = {
  cara: { x: 172, y: 0, ancho: 92, alto: 112 },
  busto: { x: 118, y: 0, ancho: 200, alto: 170 },
  manos: { x: 148, y: 225, ancho: 140, alto: 120 },
  figura: { x: 95, y: 0, ancho: 256, alto: 530 },
  torso: { x: 110, y: 90, ancho: 220, alto: 200 },
  piernas: { x: 120, y: 300, ancho: 200, alto: 240 },
  caja: { x: 125, y: 395, ancho: 140, alto: 135 },
  hombros: { x: 118, y: 80, ancho: 200, alto: 110 },
  base: { x: 0, y: 690, ancho: 455, alto: 500 },
};

type Punto = [number, number];

/** La recta de la guitarra en la foto (de la caja al cuello), en px, para marcarla con `?recta=1`. */
const RECTA = { x1: 193.1, y1: 500, x2: 231.2, y2: 95 };
function Recta({
  zona,
}: {
  zona?: { x: number; y: number; ancho: number; alto: number };
}) {
  const v = zona ?? { x: 0, y: 0, ancho: ANCHO, alto: ALTO };
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`${v.x} ${v.y} ${v.ancho} ${v.alto}`}
      preserveAspectRatio="none"
    >
      <line {...RECTA} stroke="#38e8ff" strokeWidth={v.ancho / 300} />
    </svg>
  );
}
/** Recorte de la placa ya rectificada: tamaño del lienzo de comparación. */
const PW = 256;
const PH = 272;
/** La placa en la foto (abajo izquierda, abajo derecha, arriba izquierda, arriba derecha), en px. */
const PLACA_FOTO: Punto[] = [
  [123.8, 1079],
  [344.2, 1079],
  [154.7, 832],
  [300.1, 832],
];
/** La placa del modelo, vista por la cámara calibrada, en px de la foto. */
const PLACA_MODELO: Punto[] = PLACA_ESQUINAS.map(([x, y, z]) => {
  const k = ENCUADRE.camara.d / (ENCUADRE.camara.d - z);
  return [
    (ENCUADRE.ejeX + x * k) * 100,
    (ENCUADRE.horizonte - (y - ENCUADRE.camara.y) * k) * 100,
  ];
});

/** Homografía que lleva cuatro puntos a otros cuatro. */
function homografia(src: Punto[], dst: Punto[]) {
  const A: number[][] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u]);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++)
      if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  const h = A.map((r, i) => r[8] / r[i]);
  return (x: number, y: number): Punto => {
    const w = h[6] * x + h[7] * y + 1;
    return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w];
  };
}

/** Recorta un cuadrilátero de la imagen (455 x 1190, RGBA) y lo endereza a PW x PH. */
function enderezar(d: Uint8ClampedArray, cuad: Punto[]): ImageData {
  const H = homografia(
    [
      [0, PH],
      [PW, PH],
      [0, 0],
      [PW, 0],
    ],
    cuad,
  );
  const out = new ImageData(PW, PH);
  for (let y = 0; y < PH; y++) {
    for (let x = 0; x < PW; x++) {
      const [px, py] = H(x + 0.5, y + 0.5);
      const fx = Math.min(ANCHO - 2, Math.max(0, px - 0.5));
      const fy = Math.min(ALTO - 2, Math.max(0, py - 0.5));
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const ax = fx - x0;
      const ay = fy - y0;
      for (let k = 0; k < 3; k++) {
        const g = (xx: number, yy: number) => d[(yy * ANCHO + xx) * 4 + k];
        out.data[(y * PW + x) * 4 + k] =
          (g(x0, y0) * (1 - ax) + g(x0 + 1, y0) * ax) * (1 - ay) +
          (g(x0, y0 + 1) * (1 - ax) + g(x0 + 1, y0 + 1) * ax) * ay;
      }
      out.data[(y * PW + x) * 4 + 3] = 255;
    }
  }
  return out;
}

/** ¿El píxel cae dentro del cuadrilátero (con un margen)? */
function enCuad(cuad: Punto[], x: number, y: number, margen: number) {
  const [bl, br, tl, tr] = cuad;
  const f = (y - tl[1]) / (bl[1] - tl[1]);
  if (f < -margen / 240 || f > 1 + margen / 240) return false;
  const l = tl[0] + (bl[0] - tl[0]) * f;
  const r = tr[0] + (br[0] - tr[0]) * f;
  return x > l - margen && x < r + margen;
}

const gris = (d: Uint8ClampedArray, i: number) =>
  0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];

/**
 * SSIM en grises, con ventanas de 8 px que caen enteras dentro de la zona. Devuelve también la
 * diferencia media de color (0 a 255) en esa zona.
 */
function comparar(
  a: Uint8ClampedArray,
  b: Uint8ClampedArray,
  ancho: number,
  alto: number,
  dentro: (i: number, x: number, y: number) => boolean,
) {
  const V = 8;
  const C1 = (0.01 * 255) ** 2;
  const C2 = (0.03 * 255) ** 2;
  let suma = 0;
  let ventanas = 0;
  let color = 0;
  const mediaA = [0, 0, 0];
  const mediaB = [0, 0, 0];
  for (let y = 0; y + V <= alto; y += V) {
    for (let x = 0; x + V <= ancho; x += V) {
      let ma = 0;
      let mb = 0;
      let ok = true;
      for (let j = 0; j < V && ok; j++) {
        for (let k = 0; k < V; k++) {
          const i = (y + j) * ancho + x + k;
          if (!dentro(i, x + k, y + j)) {
            ok = false;
            break;
          }
          ma += gris(a, i);
          mb += gris(b, i);
        }
      }
      if (!ok) continue;
      ma /= V * V;
      mb /= V * V;
      let va = 0;
      let vb = 0;
      let cov = 0;
      for (let j = 0; j < V; j++) {
        for (let k = 0; k < V; k++) {
          const i = (y + j) * ancho + x + k;
          const da = gris(a, i) - ma;
          const db = gris(b, i) - mb;
          va += da * da;
          vb += db * db;
          cov += da * db;
          for (let ch = 0; ch < 3; ch++) {
            color += Math.abs(a[i * 4 + ch] - b[i * 4 + ch]) / 3;
            mediaA[ch] += a[i * 4 + ch];
            mediaB[ch] += b[i * 4 + ch];
          }
        }
      }
      const n = V * V - 1;
      suma +=
        ((2 * ma * mb + C1) * ((2 * cov) / n + C2)) /
        ((ma * ma + mb * mb + C1) * (va / n + vb / n + C2));
      ventanas++;
    }
  }
  return {
    ssim: ventanas ? suma / ventanas : 0,
    color: ventanas ? color / (ventanas * V * V) : 0,
    /** Color promedio de cada imagen en la zona: «foto → modelo». */
    medias: [mediaA, mediaB]
      .map((m) =>
        m.map((v) => Math.round(v / (ventanas * V * V) || 0)).join(","),
      )
      .join(" → "),
  };
}

/**
 * La estatuilla en grande sobre cafe-hondo, con el avance de la escena (`--p`) y un giro libre a
 * mano. Acepta `?p=0.5&giro=90&foto=1` para abrirla en un estado dado, y `?calce=1` para la prueba
 * de superposición: de frente, con la cámara calibrada y el encuadre exacto de la foto.
 */
export function LabEstatuilla() {
  const [p, setP] = useState(1);
  const [giro, setGiro] = useState(0);
  const [foto, setFoto] = useState(false);
  const [calce, setCalce] = useState(false);
  const [estado, setEstado] = useState("cargando");
  const [iou, setIou] = useState("");
  const marco = useRef<HTMLDivElement>(null);
  const diferencia = useRef<HTMLCanvasElement>(null);
  const placas = useRef<HTMLCanvasElement>(null);
  const [zona, setZona] = useState("");
  const [recta, setRecta] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.has("p")) setP(Number(q.get("p")));
    if (q.has("giro")) setGiro(Number(q.get("giro")));
    if (q.has("foto")) setFoto(true);
    if (q.has("calce")) setCalce(true);
    if (q.has("zona")) setZona(q.get("zona") ?? "");
    if (q.has("recta")) setRecta(true);
  }, []);

  /** Compara la silueta del render con la de la foto, píxel a píxel (intersección sobre unión). */
  const medir = async () => {
    const lienzo = marco.current?.querySelector("canvas");
    if (!lienzo) return;
    const img = new window.Image();
    img.src = FOTO;
    await img.decode();
    const a = silueta(img);
    const b = silueta(lienzo);
    let ambos = 0;
    let alguno = 0;
    let color = 0;
    const salida = new ImageData(ANCHO, ALTO);
    for (let i = 0; i < ANCHO * ALTO; i++) {
      const enFoto = a[i * 4 + 3] > 128;
      const enModelo = b[i * 4 + 3] > 128;
      if (enFoto && enModelo) {
        ambos++;
        // Diferencia de color: promedio de los tres canales, de 0 a 255.
        for (let k = 0; k < 3; k++)
          color += Math.abs(a[i * 4 + k] - b[i * 4 + k]) / 3;
      }
      if (enFoto || enModelo) alguno++;
      // Gris: coinciden. Rojo: solo la foto. Celeste: solo el modelo.
      const [r, g, bl] =
        enFoto && enModelo
          ? [90, 80, 70]
          : enFoto
            ? [255, 60, 60]
            : enModelo
              ? [60, 220, 255]
              : [0, 0, 0];
      salida.data.set([r, g, bl, enFoto || enModelo ? 255 : 0], i * 4);
    }
    diferencia.current?.getContext("2d")?.putImageData(salida, 0, 0);

    // Las dos siluetas a la vez: toda la pieza, solo la figura y solo la base (sin la placa).
    const comun = (i: number) => a[i * 4 + 3] > 128 && b[i * 4 + 3] > 128;
    const todo = comparar(a, b, ANCHO, ALTO, comun);
    const figura = comparar(
      a,
      b,
      ANCHO,
      ALTO,
      (i, _x, y) => y < 523 && comun(i),
    );
    const base = comparar(
      a,
      b,
      ANCHO,
      ALTO,
      (i, x, y) =>
        y >= 716 &&
        comun(i) &&
        !enCuad(PLACA_FOTO, x, y, 5) &&
        !enCuad(PLACA_MODELO, x, y, 5),
    );
    // La placa, recorte contra recorte: cada una enderezada desde su propio cuadrilátero.
    const placaFoto = enderezar(a, PLACA_FOTO);
    const placaModelo = enderezar(b, PLACA_MODELO);
    const placa = comparar(
      placaFoto.data,
      placaModelo.data,
      PW,
      PH,
      () => true,
    );
    const lienzoPlacas = placas.current?.getContext("2d");
    lienzoPlacas?.putImageData(placaModelo, 0, 0);
    lienzoPlacas?.putImageData(placaFoto, PW, 0);
    setIou(
      `silueta ${((ambos / alguno) * 100).toFixed(1)} % · color ${(color / ambos).toFixed(1)} · SSIM ${todo.ssim.toFixed(3)} · figura ${figura.ssim.toFixed(3)} (${figura.color.toFixed(1)}) · base ${base.ssim.toFixed(3)} (${base.color.toFixed(1)}) · placa ${placa.ssim.toFixed(3)} (${placa.color.toFixed(1)}) · medias figura ${figura.medias} · base ${base.medias} · placa ${placa.medias}`,
    );
  };

  // Con `?zona=cara` las dos cajas muestran solo ese recorte de la foto, ampliado.
  const recorte = calce ? ZONAS[zona] : undefined;
  const caja = "relative shrink-0";
  const medida = {
    height: "calc(100svh - 11rem)",
    aspectRatio: recorte ? `${recorte.ancho} / ${recorte.alto}` : "455 / 1190",
  };

  return (
    <main className="flex min-h-svh flex-col bg-cafe-hondo text-papel">
      <div className="flex min-h-0 flex-1 items-end justify-center gap-[3vw] overflow-hidden px-4 pt-6">
        <div ref={marco} className={caja} style={medida}>
          <Estatuilla3D
            progreso={calce ? 1 : p}
            giroExtra={calce && !recorte ? 0 : giro}
            calce={recorte ?? calce}
            sangre={calce ? 0 : undefined}
            puntero={!calce}
            onLista={() => setEstado("3D")}
            onFallback={() => setEstado("sin WebGL: foto")}
            className="h-full w-full"
          />
          {recta && calce ? <Recta zona={recorte} /> : null}
        </div>
        {foto || calce ? (
          recorte ? (
            <div
              className={caja}
              role="img"
              aria-label="Recorte de la foto de referencia"
              style={{
                ...medida,
                backgroundImage: `url(${FOTO})`,
                backgroundSize: `${(ANCHO / recorte.ancho) * 100}% ${(ALTO / recorte.alto) * 100}%`,
                backgroundPosition: `${(recorte.x / (ANCHO - recorte.ancho || 1)) * 100}% ${(recorte.y / (ALTO - recorte.alto || 1)) * 100}%`,
              }}
            >
              {recta ? <Recta zona={recorte} /> : null}
            </div>
          ) : (
            <div className={caja} style={medida}>
              <Image
                src={FOTO}
                alt="Foto de referencia de la estatuilla"
                fill
                sizes="100vh"
                unoptimized
                className="object-contain"
              />
            </div>
          )
        ) : null}
        {calce && !recorte ? (
          <canvas
            ref={placas}
            id="placas"
            width={PW * 2}
            height={PH}
            className="h-60 shrink-0 self-end"
            aria-label="La placa enderezada: a la izquierda el modelo, a la derecha la foto"
            role="img"
          />
        ) : null}
        {calce && !recorte ? (
          <canvas
            ref={diferencia}
            width={ANCHO}
            height={ALTO}
            className={caja}
            style={medida}
            aria-label="Diferencia de siluetas: rojo, solo la foto; celeste, solo el modelo"
            role="img"
          />
        ) : null}
      </div>

      <form
        className="mx-auto grid w-full max-w-3xl gap-3 px-4 py-5 text-sm sm:grid-cols-2"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="flex items-center gap-3">
          <span className="w-28 shrink-0 text-papel/70">
            Avance {p.toFixed(2)}
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.005}
            value={p}
            disabled={calce}
            onChange={(e) => setP(Number(e.target.value))}
            className="w-full accent-dorado"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="w-28 shrink-0 text-papel/70">Giro {giro}°</span>
          <input
            type="range"
            min={-180}
            max={180}
            step={1}
            value={giro}
            disabled={calce && !recorte}
            id="giro"
            onChange={(e) => setGiro(Number(e.target.value))}
            className="w-full accent-dorado"
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={foto}
              onChange={(e) => setFoto(e.target.checked)}
              className="accent-dorado"
            />
            <span>Comparar con la foto</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={calce}
              onChange={(e) => {
                setCalce(e.target.checked);
                setIou("");
              }}
              className="accent-dorado"
            />
            <span>Superponer siluetas</span>
          </label>
        </div>
        <p className="flex items-center gap-3 text-papel/70 sm:justify-end">
          {calce ? (
            <button
              type="button"
              id="medir"
              onClick={medir}
              className="rounded-2xl border border-papel/15 px-3 py-1 text-papel"
            >
              Medir coincidencia{iou ? `: ${iou}` : ""}
            </button>
          ) : null}
          <span>Estado: {estado}</span>
        </p>
      </form>
    </main>
  );
}
