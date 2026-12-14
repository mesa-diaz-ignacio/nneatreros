import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LatheGeometry,
  type Material,
  MathUtils,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  Path,
  Quaternion,
  RepeatWrapping,
  Shape,
  SRGBColorSpace,
  type Texture,
  Vector2,
  Vector3,
} from "three";
import {
  mergeGeometries,
  toCreasedNormals,
} from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  TRAZO_EDICION,
  TRAZO_LEYENDA,
  TRAZO_LOGO,
  TRAZOS_ALTO,
  TRAZOS_ANCHO,
} from "./placa-trazos";

/**
 * Estatuilla del Martín Fierro de Oro de Danza, modelada a mano con geometría procedural.
 *
 * Las medidas salen de public/img/oro/estatuilla.png, fila por fila, deshaciendo la perspectiva
 * de la foto (cámara a 31 unidades del eje y a 5,5 del piso): 1 unidad = 100 px sobre el plano
 * del eje. Con esa misma cámara, la silueta del modelo calca la de la foto (ver la prueba de
 * superposición en /lab/estatuilla?calce=1). El resto de las referencias está en
 * research/actualizacion-2026-12/estatuilla-3d/notas.md.
 *
 * De abajo hacia arriba: base negra (0 a 4,31), cilindro dorado (4,31 a 6,2) y el gaucho
 * (6,2 a 11,38), facetado como la pieza real. El frente mira a +Z.
 */

export const ALTO = 11.38;
/** Media diagonal del zócalo: el radio que barre la base al girar. */
export const RADIO = 2.09 * Math.SQRT2;
/** Encuadre de la foto de referencia en unidades del modelo, para superponerlas. */
export const FOTO = {
  ancho: 4.55,
  alto: 11.9,
  ejeX: 2.18,
  /** Fila del horizonte de la cámara (593 px), en unidades desde arriba. */
  horizonte: 5.93,
  /** Posición de la cámara respecto del eje y del piso de la estatuilla. */
  camara: { x: 0, y: 5.5, d: 31 },
};

const Y_CILINDRO = 4.31;
const Y_FIGURA = 6.2;

type P2 = [number, number];

/* ---------- Cuerpos facetados ---------- */

/**
 * Sección de un bloque: altura, borde izquierdo y derecho (la silueta de frente), fondo hacia
 * adelante y hacia atrás, y cuánto de la plantilla «b» se mezcla con la «a».
 */
type Corte = {
  y: number;
  l: number;
  r: number;
  zf: number;
  zb: number;
  m: number;
};
const c = (
  y: number,
  l: number,
  r: number,
  zf: number,
  zb: number,
  m = 0,
): Corte => ({ y, l, r, zf, zb, m });

type OpBloque = {
  a: P2[];
  b?: P2[];
  /** Solo estos vértices de la plantilla, sin cerrar (para cáscaras como el poncho). */
  parte?: number[];
  /** Despega la cáscara del bloque que cubre. */
  inflar?: number;
  tapaAbajo?: boolean;
  tapaArriba?: boolean;
};

/**
 * Bloque por cortes: en cada altura apoya un polígono (la plantilla) estirado entre los bordes
 * de la silueta. Con pocos cortes y caras planas da los planos angulosos de la estatuilla.
 */
function bloque(cortes: Corte[], op: OpBloque): BufferGeometry {
  const orden = op.parte ?? op.a.map((_, i) => i);
  const n = orden.length;
  const cerrado = !op.parte;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const y0 = cortes[0].y;
  const alto = cortes[cortes.length - 1].y - y0 || 1;
  const inflar = op.inflar ?? 0;

  const punto = (k: Corte, i: number): [number, number, number] => {
    const pa = op.a[i];
    const pb = op.b ? op.b[i] : pa;
    const px = MathUtils.lerp(pa[0], pb[0], k.m);
    const pz = MathUtils.lerp(pa[1], pb[1], k.m);
    const centro = (k.l + k.r) / 2;
    const semi = (k.r - k.l) / 2;
    const largo = Math.hypot(px, pz) || 1;
    return [
      centro + px * semi + (px / largo) * inflar,
      k.y,
      pz * (pz >= 0 ? k.zf : k.zb) + (pz / largo) * inflar,
    ];
  };

  for (const k of cortes) {
    for (let j = 0; j <= (cerrado ? n : n - 1); j++) {
      pos.push(...punto(k, orden[j % n]));
      uv.push(j / (cerrado ? n : n - 1), (k.y - y0) / alto);
    }
  }
  const porAnillo = cerrado ? n + 1 : n;
  for (let f = 0; f < cortes.length - 1; f++) {
    for (let j = 0; j < porAnillo - 1; j++) {
      const a = f * porAnillo + j;
      const b = a + 1;
      const d = a + porAnillo;
      idx.push(a, d, b, b, d, d + 1);
    }
  }
  const tapa = (k: Corte, arriba: boolean) => {
    const borde = pos.length / 3;
    for (let j = 0; j < n; j++) {
      pos.push(...punto(k, orden[j]));
      uv.push(j / n, arriba ? 1 : 0);
    }
    const centro = pos.length / 3;
    pos.push((k.l + k.r) / 2, k.y, 0);
    uv.push(0.5, 0.5);
    for (let j = 0; j < n; j++) {
      const sig = borde + ((j + 1) % n);
      if (arriba) idx.push(centro, sig, borde + j);
      else idx.push(centro, borde + j, sig);
    }
  };
  if (op.tapaAbajo) tapa(cortes[0], false);
  if (op.tapaArriba) tapa(cortes[cortes.length - 1], true);

  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * Banda recta entre puntos (brazos, mástil): sección a dos aguas, ancha de lado y con una arista
 * al medio que mira al frente.
 */
function banda(
  puntos: Vector3[],
  semiancho: (f: number) => number,
  lomo: (f: number) => number,
  canto = 0.3,
  surco?: (f: number) => number,
): BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const tg = new Vector3();
  const frente = new Vector3();
  const lado = new Vector3();
  // Con surcos, el lomo lleva tres muescas angostas a lo largo (los dedos insinuados); el valor
  // del surco es cuánto se hunden, en fracción del lomo.
  const MUESCAS = [-0.5, 0, 0.5];
  const xs = surco ? MUESCAS.flatMap((m) => [m - 0.18, m, m + 0.18]) : [0];
  const techo = (x: number) => canto + (1 - canto) * (1 - Math.abs(x));
  const seccion: P2[] = [
    [-1, -1],
    [-1, canto],
    ...xs.map((x): P2 => [x, techo(x)]),
    [1, canto],
    [1, -1],
    [-1, -1],
  ];
  const hundir = seccion.map(
    ([x], i) => surco && i > 1 && i < seccion.length - 3 && MUESCAS.includes(x),
  );
  const ultimo = puntos.length - 1;
  puntos.forEach((p, j) => {
    const f = j / ultimo;
    tg.copy(puntos[Math.min(j + 1, ultimo)])
      .sub(puntos[Math.max(j - 1, 0)])
      .normalize();
    frente.set(0, 0, 1).addScaledVector(tg, -tg.z).normalize();
    lado.crossVectors(tg, frente);
    const w = semiancho(f);
    const h = lomo(f);
    const hondo = surco ? surco(f) : 0;
    seccion.forEach(([sx, alto], i) => {
      const sz = hundir[i] ? alto - hondo : alto;
      pos.push(
        p.x + lado.x * sx * w + frente.x * sz * h,
        p.y + lado.y * sx * w + frente.y * sz * h,
        p.z + lado.z * sx * w + frente.z * sz * h,
      );
      uv.push(i / (seccion.length - 1), f);
    });
  });
  const n = seccion.length;
  for (let j = 0; j < ultimo; j++) {
    for (let i = 0; i < n - 1; i++) {
      const a = j * n + i;
      const d = a + n;
      idx.push(a, a + 1, d, a + 1, d + 1, d);
    }
  }
  // Tapas en las dos puntas: sin ellas la banda es un caño abierto y se ve el hueco.
  const fin = ultimo * n;
  for (let i = 1; i < n - 2; i++) {
    idx.push(0, i + 1, i, fin, fin + i, fin + i + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Placa poligonal con espesor (caja de la guitarra, pañuelo, pliegues sueltos). */
function lamina(
  puntos: P2[],
  espesor: number,
  bisel = 0.02,
  huecos: P2[][] = [],
): BufferGeometry {
  const trazar = <T extends Path>(t: T, pts: P2[]) => {
    pts.forEach(([x, y], i) => {
      if (i === 0) t.moveTo(x, y);
      else t.lineTo(x, y);
    });
    t.closePath();
    return t;
  };
  const s = trazar(new Shape(), puntos);
  for (const h of huecos) s.holes.push(trazar(new Path(), h));
  return new ExtrudeGeometry(s, {
    depth: espesor,
    bevelEnabled: bisel > 0,
    bevelSize: bisel,
    bevelThickness: bisel,
    bevelSegments: 1,
  });
}

const ejeX = new Vector3(1, 0, 0);
const ejeY = new Vector3(0, 1, 0);
const ejeZ = new Vector3(0, 0, 1);
/** Ubica una geometría: posición, rotación (X, después Y, después Z, en radianes) y escala. */
function poner<T extends BufferGeometry>(
  g: T,
  p: [number, number, number],
  r: [number, number, number] = [0, 0, 0],
  s: [number, number, number] = [1, 1, 1],
): T {
  const q = new Quaternion()
    .setFromAxisAngle(ejeZ, r[2])
    .premultiply(new Quaternion().setFromAxisAngle(ejeY, r[1]))
    .premultiply(new Quaternion().setFromAxisAngle(ejeX, r[0]));
  g.applyMatrix4(
    new Matrix4().compose(new Vector3(...p), q, new Vector3(...s)),
  );
  return g;
}

/** Caja para piezas chicas: la textura de relieve la cruza a su escala, no entera en cada cara. */
function caja(ancho: number, alto: number, fondo: number): BufferGeometry {
  const g = new BoxGeometry(ancho, alto, fondo);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) * ancho * 0.6, uv.getY(i) * alto * 0.6);
  return g;
}

/** Deja solo posición, normal y uv, sin índice, para poder fundir piezas de distinto origen. */
function normalizar(g: BufferGeometry): BufferGeometry {
  const n = g.index ? g.toNonIndexed() : g;
  if (n !== g) g.dispose();
  for (const nombre of Object.keys(n.attributes)) {
    if (!["position", "normal", "uv"].includes(nombre))
      n.deleteAttribute(nombre);
  }
  return n;
}

/* ---------- El gaucho ---------- */

// Plantillas de 14 vértices, en el mismo orden: costado derecho, frente, costado izquierdo, espalda.
// «Derecha» es la de quien mira (x positivo).
const TORSO: P2[] = [
  [1, -0.5],
  [1, 0.4],
  [0.8, 0.86],
  [0.42, 0.97],
  [0.3, 1],
  [0.05, 0.92],
  [-0.2, 1.03],
  [-0.5, 0.93],
  [-0.8, 0.84],
  [-1, 0.4],
  [-1, -0.5],
  [-0.6, -0.9],
  [0, -1.04],
  [0.6, -0.9],
];
// Chiripá: los mismos vértices, con el frente quebrado en paños.
const PANOS: P2[] = [
  [1, -0.5],
  [1, 0.42],
  [0.74, 0.78],
  [0.45, 1.02],
  [0.3, 0.72],
  [0.06, 1.06],
  [-0.2, 0.74],
  [-0.5, 1.02],
  [-0.8, 0.84],
  [-1, 0.4],
  [-1, -0.5],
  [-0.6, -0.86],
  [0, -1.04],
  [0.6, -0.9],
];

// Cortes del cuerpo: y = (523 - fila de la foto) / 100; l y r, los bordes de la silueta en esa fila.
const CUERPO: Corte[] = [
  c(0, -0.63, 0.56, 0.44, 0.4, 1),
  c(0.13, -0.6, 0.53, 0.43, 0.39, 1),
  c(0.33, -0.52, 0.51, 0.41, 0.37, 1),
  c(0.63, -0.45, 0.49, 0.4, 0.36, 1),
  c(0.93, -0.43, 0.47, 0.39, 0.35, 1),
  c(1.13, -0.47, 0.49, 0.39, 0.35, 1),
  c(1.33, -0.45, 0.49, 0.39, 0.35, 1),
  c(1.78, -0.43, 0.46, 0.38, 0.34, 1),
  c(2.03, -0.45, 0.48, 0.38, 0.34, 1),
  c(2.33, -0.48, 0.51, 0.38, 0.34, 1),
  c(2.53, -0.45, 0.51, 0.37, 0.33, 0.8),
  c(2.68, -0.41, 0.49, 0.36, 0.32, 0.4),
  c(2.83, -0.41, 0.5, 0.35, 0.31, 0),
  c(2.93, -0.41, 0.53, 0.35, 0.31, 0),
  c(3.03, -0.44, 0.56, 0.345, 0.305, 0),
  c(3.23, -0.51, 0.61, 0.34, 0.3, 0),
  c(3.43, -0.58, 0.63, 0.335, 0.295, 0),
  c(3.63, -0.66, 0.66, 0.33, 0.29, 0),
  c(3.83, -0.71, 0.7, 0.32, 0.28, 0),
  c(3.93, -0.73, 0.72, 0.31, 0.27, 0),
  c(4.03, -0.725, 0.705, 0.3, 0.26, 0),
  c(4.11, -0.7, 0.67, 0.28, 0.25, 0),
  c(4.17, -0.6, 0.58, 0.25, 0.22, 0),
  c(4.23, -0.37, 0.45, 0.22, 0.2, 0),
  c(4.28, -0.25, 0.32, 0.2, 0.18, 0),
];

// Silueta de la cabeza: el ancho de cada fila de la foto, centrado sobre el eje de la figura. La
// cabeza real es recta y simétrica; la inclinación que se ve en la foto es del ángulo y los reflejos.
const TESTA: Corte[] = [
  // Debajo de la mandíbula la cabeza se cierra dentro del cuello, que queda como una sola columna.
  c(4.33, -0.13, 0.13, 0.13, 0.13),
  c(4.4, -0.21, 0.21, 0.19, 0.23),
  c(4.48, -0.238, 0.238, 0.265, 0.25),
  c(4.55, -0.26, 0.26, 0.29, 0.27),
  c(4.65, -0.28, 0.28, 0.3, 0.28),
  c(4.75, -0.28, 0.28, 0.3, 0.28),
  c(4.9, -0.268, 0.268, 0.29, 0.28),
  c(5.0, -0.25, 0.25, 0.28, 0.27),
  c(5.08, -0.22, 0.22, 0.25, 0.25),
  c(5.15, -0.16, 0.16, 0.19, 0.19),
  c(5.19, -0.075, 0.075, 0.09, 0.09),
];

/** Sección redonda, con los vértices en el mismo sentido que las otras plantillas. */
const REDONDA: P2[] = Array.from({ length: 24 }, (_, i): P2 => {
  const t = (i / 24) * Math.PI * 2;
  return [Math.cos(t), Math.sin(t)];
});

const campana = (d: number) => Math.exp(-d * d);
const escalon = (v: number, a: number, b: number) =>
  MathUtils.smoothstep(v, a, b);

/**
 * Rasgos del rostro: cuánto sale (o se hunde) la superficie en cada punto de la cara. Se modela
 * media cara y se espeja sobre el eje: ojos redondos y saltones dentro de su cuenca, caballete que
 * crece hasta una nariz ancha con aletas, cejas, pómulos, boca y mentón.
 */
function rostro(xReal: number, y: number): number {
  const x = Math.abs(xReal);
  let h = 0;
  // Ojo: la cuenca amplia y, adentro, el globo.
  const ojo = Math.hypot((x - 0.118) / 0.082, (y - 4.83) / 0.064);
  h += 0.036 * campana(ojo * 2.1) - 0.03 * campana(ojo);
  // Nariz chica: caballete corto desde debajo de los ojos (4,84) hasta una punta redonda (4,63),
  // con poca salida, y debajo vuelve a la cara enseguida.
  if (y > 4.52 && y < 4.88) {
    const t = MathUtils.clamp((4.84 - y) / 0.21, 0, 1);
    const alto =
      y >= 4.63
        ? MathUtils.lerp(0.008, 0.062, t ** 1.4)
        : 0.062 * escalon(y, 4.56, 4.63);
    h += alto * campana(x / MathUtils.lerp(0.018, 0.04, t ** 1.4));
  }
  // Aleta y pómulo.
  h += 0.013 * campana(Math.hypot((x - 0.045) / 0.022, (y - 4.635) / 0.022));
  h += 0.016 * campana(Math.hypot((x - 0.14) / 0.07, (y - 4.66) / 0.08));
  // Ceja, apenas un arco sobre el ojo.
  h += 0.008 * campana(Math.hypot((x - 0.12) / 0.09, (y - 4.92) / 0.03));
  // Boca: una línea; mentón redondo.
  h -= 0.006 * campana((y - 4.5) / 0.012) * escalon(0.075 - x, 0, 0.04);
  h += 0.016 * campana(Math.hypot(x / 0.1, (y - 4.45) / 0.04));
  return h;
}

/**
 * Cabeza: un volumen liso que sigue la silueta de la foto, con el rostro esculpido en la malla y
 * el pelo como un reborde que lo rodea.
 */
function cabeza(): BufferGeometry {
  const NT = 112;
  const NY = 96;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const y0 = TESTA[0].y;
  const y1 = TESTA[TESTA.length - 1].y;
  for (let j = 0; j <= NY; j++) {
    const y = MathUtils.lerp(y0, y1, j / NY);
    let k = 0;
    while (k < TESTA.length - 2 && TESTA[k + 1].y < y) k++;
    const a = TESTA[k];
    const b = TESTA[k + 1];
    const f = (y - a.y) / (b.y - a.y);
    const l = MathUtils.lerp(a.l, b.l, f);
    const r = MathUtils.lerp(a.r, b.r, f);
    const zf = MathUtils.lerp(a.zf, b.zf, f);
    const zb = MathUtils.lerp(a.zb, b.zb, f);
    for (let i = 0; i <= NT; i++) {
      // La costura de la malla queda en la nuca.
      const t = (i / NT) * Math.PI * 2 - Math.PI / 2;
      const [ct, st] = [Math.cos(t), Math.sin(t)];
      let x = (l + r) / 2 + (ct * (r - l)) / 2;
      let z = st * (st >= 0 ? zf : zb);
      // Hacia afuera, en planta.
      const largo = Math.hypot(Math.cos(t), Math.sin(t) * 1.05) || 1;
      const [ox, oz] = [Math.cos(t) / largo, (Math.sin(t) * 1.05) / largo];
      // La cara es un óvalo al frente; fuera de él, el pelo sobresale apenas.
      const frente = escalon(Math.sin(t), 0.05, 0.5);
      const ovalo =
        frente *
        (1 - escalon(Math.hypot(x / 0.215, (y - 4.72) / 0.4), 0.9, 1.04));
      const sale = rostro(x, y) * ovalo + 0.012 * (1 - ovalo) - 0.01;
      x += ox * sale * (1 - ovalo * 0.7);
      z += oz * sale + (ovalo * sale * 0.3 * Math.abs(ox)) / 1;
      pos.push(x, y, z);
      uv.push(i / NT, j / NY);
    }
  }
  const anillo = NT + 1;
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NT; i++) {
      const a = j * anillo + i;
      const d = a + anillo;
      idx.push(a, d, a + 1, a + 1, d, d + 1);
    }
  }
  // La coronilla.
  const centro = pos.length / 3;
  pos.push(0, y1 + 0.004, 0);
  uv.push(0.5, 1);
  for (let i = 0; i < NT; i++)
    idx.push(centro, NY * anillo + i + 1, NY * anillo + i);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Valor a la altura `y` de una curva dada por puntos (altura, valor). */
function tramo(y: number, puntos: P2[]): number {
  let k = 0;
  while (k < puntos.length - 2 && puntos[k + 1][0] < y) k++;
  const [y0, v0] = puntos[k];
  const [y1, v1] = puntos[k + 1];
  return MathUtils.lerp(v0, v1, MathUtils.clamp((y - y0) / (y1 - y0), 0, 1));
}
// El perfil: el chiripá abre hacia adelante y atrás, la cintura entra y el pecho y los omóplatos
// vuelven a salir. De frente la silueta no cambia.
const FRENTE: P2[] = [
  [0, 0.5],
  [0.6, 0.5],
  [1.5, 0.45],
  [2.4, 0.4],
  [3.0, 0.4],
  [3.6, 0.44],
  [4.0, 0.37],
  [4.17, 0.27],
  [4.28, 0.2],
];
const ESPALDA: P2[] = [
  [0, 0.46],
  [1, 0.44],
  [2.4, 0.36],
  [3.4, 0.4],
  [4.0, 0.35],
  [4.17, 0.26],
  [4.28, 0.19],
];
const frente = (y: number) => tramo(y, FRENTE);
/**
 * La recta de la guitarra, medida en la foto: nace en la caja, sube por el mástil, pasa por el
 * clavijero entre las manos y sigue por el pecho hasta el cuello como la costura del poncho (de un
 * lado liso, del otro martillado). Da la x a cada altura.
 */
const rectaGuitarra = (y: number) => -0.07 + 0.092 * (y - 2.13);
/**
 * El escote del poncho: una V de dos bordes en relieve que salen de los costados de la base del
 * cuello y se juntan casi al centro, a la altura del esternón. La costura sube por la recta de la
 * guitarra, se arrima al vértice y sigue por el borde de la V de su lado.
 */
const ESCOTE = { y0: 3.97, y1: 4.23, x: 0.175, vertice: 0.055, quiebre: 3.58 };
const costura = (y: number) =>
  y <= ESCOTE.quiebre
    ? rectaGuitarra(y)
    : y <= ESCOTE.y0
      ? MathUtils.lerp(
          rectaGuitarra(ESCOTE.quiebre),
          ESCOTE.vertice,
          (y - ESCOTE.quiebre) / (ESCOTE.y0 - ESCOTE.quiebre),
        )
      : MathUtils.lerp(
          ESCOTE.vertice,
          ESCOTE.x,
          Math.min(1, (y - ESCOTE.y0) / (ESCOTE.y1 - ESCOTE.y0)),
        );

const VOLUMEN: Corte[] = CUERPO.map((k) => ({
  ...k,
  zf: frente(k.y),
  zb: tramo(k.y, ESPALDA),
}));

function figura(): {
  oro: BufferGeometry[];
  poncho: BufferGeometry;
  /** Cabeza y cuello: lisos, sin aristas. */
  testa: BufferGeometry[];
} {
  const oro: BufferGeometry[] = [];
  const testa: BufferGeometry[] = [];

  oro.push(
    bloque(VOLUMEN, { a: TORSO, b: PANOS, tapaAbajo: true, tapaArriba: true }),
  );

  // Cuello: una columna recta y apenas cónica, centrada, que nace dentro del torso y sale por su
  // tapa sin muesca.
  testa.push(
    bloque(
      [c(3.95, -0.172, 0.172, 0.2, 0.17), c(4.46, -0.16, 0.16, 0.195, 0.16)],
      { a: REDONDA },
    ),
    cabeza(),
  );

  // Brazos y manos: dos volúmenes largos y gruesos que bajan en V desde los hombros, se cruzan al
  // frente y siguen de corrido en la mano, una forma aplanada con tres surcos bajos que insinúan
  // los dedos y la punta doblada sobre la guitarra. La mano de la izquierda de quien mira va
  // encima y más abajo; la otra, debajo y más arriba. Cada brazo nace dentro del hombro.
  // Las tres tablas van por número de punto del brazo (0 es el arranque, dentro del hombro).
  const SEMI: P2[] = [
    [0, 0.1],
    [1, 0.14],
    [4, 0.12],
    [5, 0.105],
    [6, 0.125],
    [7, 0.13],
    [8, 0.115],
    [9, 0.06],
  ];
  const LOMO: P2[] = [
    [0, 0.09],
    [1, 0.13],
    [4, 0.11],
    [5, 0.09],
    [6, 0.078],
    [7, 0.072],
    [8, 0.06],
    [9, 0.025],
  ];
  const SURCO: P2[] = [
    [0, 0],
    [5, 0],
    [6, 0.1],
    [8, 0.13],
    [9, 0.04],
  ];
  // `mano` afina el brazo de la muñeca en adelante (1 = sin cambio).
  const brazo = (pts: [number, number, number][], mano = 1) => {
    const n = pts.length - 1;
    return banda(
      pts.map((p) => new Vector3(...p)),
      (f) =>
        tramo(f * n, SEMI) * MathUtils.lerp(1, mano, escalon(f * n, 3.5, 5)),
      (f) => tramo(f * n, LOMO),
      0.3,
      (f) => tramo(f * n, SURCO),
    );
  };
  const pulgar = (pts: [number, number, number][]) =>
    banda(
      pts.map((p) => new Vector3(...p)),
      (f) => 0.042 - f * 0.03,
      (f) => 0.04 - f * 0.03,
    );
  // Recorridos calcados sobre la foto con la cámara calibrada. El brazo de la izquierda de quien
  // mira baja derecho al cruce y su mano, angosta, sigue por encima hasta pasar el mástil; el otro
  // dobla el codo más abajo y entra casi acostado, ancho, por debajo.
  oro.push(
    brazo(
      [
        [-0.42, 4.06, 0],
        [-0.59, 3.98, 0.14],
        [-0.56, 3.68, 0.34],
        [-0.48, 3.34, 0.42],
        [-0.37, 3.02, 0.46],
        [-0.19, 2.75, 0.5],
        [-0.08, 2.6, 0.53],
        [0.04, 2.47, 0.55],
        [0.14, 2.36, 0.55],
        [0.2, 2.29, 0.5],
      ],
      0.66,
    ),
    pulgar([
      [-0.07, 2.69, 0.53],
      [0.05, 2.59, 0.585],
      [0.12, 2.51, 0.58],
    ]),
    brazo([
      [0.41, 4.06, 0],
      [0.58, 3.98, 0.14],
      [0.56, 3.68, 0.34],
      [0.53, 3.3, 0.41],
      [0.53, 2.95, 0.44],
      [0.46, 2.76, 0.46],
      [0.3, 2.63, 0.47],
      [0.16, 2.54, 0.48],
      [0.04, 2.46, 0.48],
      [-0.04, 2.4, 0.44],
    ]),
    pulgar([
      [0.31, 2.72, 0.49],
      [0.21, 2.655, 0.535],
      [0.15, 2.615, 0.525],
    ]),
  );

  // Guitarra entera, en diagonal sobre su recta: la caja abajo, cerca de los pies; el mástil con
  // trastes (la «escalera») sube apoyado sobre el cuerpo; y el clavijero termina entre las manos.
  const clavijero = new Vector3(rectaGuitarra(2.6), 2.6, 0.46);
  const pie = new Vector3(rectaGuitarra(0.62), 0.62, 0.56);
  const eje = clavijero.clone().sub(pie);
  const inclinacion = Math.atan2(-eje.x, eje.y);
  oro.push(
    banda(
      [clavijero, clavijero.clone().lerp(pie, 0.5), pie],
      () => 0.105,
      () => 0.075,
      0.78,
    ),
  );
  // Clavijero de guitarra criolla: pala chata, apenas más ancha que el mástil y más larga que
  // ancha, echada hacia atrás respecto de él, con las dos ventanas y tres clavijas por lado. Sale
  // por encima de las manos siguiendo la recta de la guitarra.
  const pala: [number, number, number] = [rectaGuitarra(2.58), 2.58, 0.5];
  const giroPala: [number, number, number] = [-0.21, 0, inclinacion];
  const ventana = (x: number): P2[] => [
    [x - 0.02, 0.11],
    [x + 0.02, 0.11],
    [x + 0.02, 0.31],
    [x - 0.02, 0.31],
  ];
  oro.push(
    poner(
      lamina(
        [
          [-0.105, 0],
          [0.105, 0],
          [0.122, 0.07],
          [0.122, 0.33],
          [0.07, 0.4],
          [0, 0.385],
          [-0.07, 0.4],
          [-0.122, 0.33],
          [-0.122, 0.07],
        ],
        0.045,
        0.012,
        [ventana(-0.055), ventana(0.055)],
      ),
      pala,
      giroPala,
    ),
  );
  // Las clavijas van en el oro pulido y más claro de la cabeza, sin el grano de la fundición, para
  // que se separen de la pala y se lean como botones.
  for (const lado of [-1, 1]) {
    for (const alto of [0.12, 0.21, 0.3]) {
      testa.push(
        poner(
          poner(
            new IcosahedronGeometry(0.044, 1),
            [lado * 0.163, alto, 0.026],
            [0, 0, 0],
            [1.15, 0.85, 0.9],
          ),
          pala,
          giroPala,
        ),
      );
    }
  }
  // Los trastes en relieve, a las alturas de la foto.
  for (const y of [2.09, 1.87, 1.67, 1.44, 1.24, 1.01]) {
    const p = clavijero
      .clone()
      .lerp(pie, (clavijero.y - y) / (clavijero.y - pie.y));
    oro.push(
      poner(
        caja(0.2, 0.035, 0.04),
        [p.x, p.y, p.z + 0.065],
        [0, 0, inclinacion],
      ),
    );
  }
  // Caja con silueta de guitarra, toda en facetas: lóbulo inferior más ancho, cintura marcada y
  // lóbulo superior más chico, con un aro grueso que se ve de perfil y el puente como una barra
  // fina. Sin boca, metida en el chiripá cerca de los pies.
  const MEDIA: P2[] = [
    [0.1, 0],
    [0.2, 0.035],
    [0.255, 0.11],
    [0.27, 0.21],
    [0.26, 0.31],
    [0.225, 0.4],
    [0.165, 0.47],
    [0.14, 0.54],
    [0.15, 0.61],
    [0.18, 0.67],
    [0.19, 0.75],
    [0.175, 0.83],
    [0.135, 0.9],
    [0.07, 0.94],
  ];
  const asiento: [number, number, number] = [rectaGuitarra(0.06), 0.06, 0.44];
  const giroCaja: [number, number, number] = [-0.03, 0, inclinacion];
  oro.push(
    poner(
      lamina(
        [...MEDIA, ...MEDIA.map(([x, y]): P2 => [-x, y]).reverse()],
        0.2,
        0.03,
      ),
      asiento,
      giroCaja,
    ),
  );
  // El puente: una barra de lomo a dos aguas sobre la tapa, para que una de sus caras agarre luz.
  const centroPuente = new Vector3(
    asiento[0] - Math.sin(inclinacion) * 0.21,
    asiento[1] + Math.cos(inclinacion) * 0.21,
    asiento[2] + 0.23 + 0.004,
  );
  const travesPuente = new Vector3(
    Math.cos(inclinacion),
    Math.sin(inclinacion),
    0,
  );
  oro.push(
    banda(
      [-0.14, 0, 0.14].map((d) =>
        centroPuente.clone().addScaledVector(travesPuente, d),
      ),
      () => 0.045,
      () => 0.034,
      0.1,
    ),
  );
  // El facón, paralelo al mástil.
  oro.push(
    poner(
      lamina(
        [
          [0, 0],
          [0.07, 0.05],
          [0.06, 1.1],
          [-0.03, 1.2],
          [-0.05, 0.08],
        ],
        0.04,
        0.02,
      ),
      [0.03, 1.36, 0.45],
      [0, 0, inclinacion * 0.9],
    ),
  );
  // El pliegue en diagonal del pecho izquierdo: una arista que sale de la superficie, con los
  // bordes hundidos en el cuerpo.
  oro.push(
    banda(
      [0, 0.5, 1].map((f) => {
        const y = MathUtils.lerp(3.1, 3.95, f);
        return new Vector3(
          MathUtils.lerp(-0.07, -0.46, f),
          y,
          frente(y) - 0.055,
        );
      }),
      () => 0.15,
      () => 0.09,
      0,
    ),
  );

  // Poncho al hombro (a la derecha de quien mira): cáscara apenas despegada del torso, martillada,
  // desde la costura hasta la espalda. La costura no es vertical: sigue la recta de la guitarra,
  // de las manos al cuello. En cada corte, el borde de la cáscara se corre hasta esa recta
  // mezclando dos plantillas.
  const BORDE_A: P2[] = TORSO.map((p, i) =>
    i === 5 ? [-0.3, 1] : i === 4 ? [0.3, 1] : i === 3 ? [0.42, 0.97] : p,
  );
  const BORDE_B: P2[] = TORSO.map((p, i) =>
    i === 5 ? [0.5, 1] : i === 4 ? [0.56, 1] : i === 3 ? [0.62, 0.97] : p,
  );
  const poncho = bloque(
    VOLUMEN.filter((k) => k.y >= 2.68 && k.y <= 4.24).map((k) => {
      const semi = (k.r - k.l) / 2;
      const x = (costura(k.y) - (k.l + k.r) / 2) / semi;
      return { ...k, m: MathUtils.clamp((x + 0.3) / 0.8, 0, 1) };
    }),
    {
      a: BORDE_A,
      b: BORDE_B,
      parte: [12, 13, 0, 1, 2, 3, 4, 5],
      inflar: 0.022,
    },
  );
  // El borde del poncho que cae: una arista fina en relieve sobre la costura, que arriba dobla
  // por el borde de la V del escote; la otra solapa de la V baja del otro costado del cuello.
  const arista = (pts: P2[]) =>
    banda(
      pts.map(([x, y]) => new Vector3(x, y, frente(y) - 0.016)),
      () => 0.034,
      () => 0.034,
      0.55,
    );
  const vertice: P2 = [ESCOTE.vertice, ESCOTE.y0];
  oro.push(
    arista([
      [rectaGuitarra(2.72), 2.72],
      [rectaGuitarra(ESCOTE.quiebre), ESCOTE.quiebre],
      vertice,
      [costura(4.1), 4.1],
      [ESCOTE.x, ESCOTE.y1],
    ]),
    arista([
      [vertice[0] + 0.02, vertice[1] - 0.03],
      [(vertice[0] - ESCOTE.x) / 2, 4.1],
      [-ESCOTE.x, ESCOTE.y1],
    ]),
  );

  return { oro, poncho, testa };
}

/* ---------- Pedestal y base ---------- */

function cilindro(): BufferGeometry {
  const alto = Y_FIGURA - Y_CILINDRO;
  const perfil = [
    [0, 0],
    [0.775, 0],
    [0.78, 0.04],
    [0.745, 0.1],
    [0.73, 0.16],
    [0.725, alto - 0.12],
    [0.722, alto - 0.05],
    [0.7, alto - 0.01],
    [0.655, alto + 0.02],
    [0, alto + 0.02],
  ].map(([r, y]) => new Vector2(r, y));
  const g = new LatheGeometry(perfil, 80);
  // La coordenada vertical de la textura, por altura y no por punto del perfil.
  for (let i = 0; i < g.attributes.uv.count; i++)
    g.attributes.uv.setY(i, g.attributes.position.getY(i) / alto);
  return poner(g, [0, Y_CILINDRO, 0]);
}

/** Cara del frente de la pirámide: semiancho a cada altura (para apoyar la placa). */
const PIRAMIDE = { y0: 0.9, y1: 3.49, a0: 1.748, a1: 1.317 };
const semiPiramide = (y: number) =>
  MathUtils.mapLinear(y, PIRAMIDE.y0, PIRAMIDE.y1, PIRAMIDE.a0, PIRAMIDE.a1);

/**
 * Base: de abajo hacia arriba, zócalo de canto redondo, tronco de pirámide, losa gruesa de canto
 * redondo y platina. Las caras son planas de verdad (cuadrado con esquinas de radio chico) y las
 * normales se calculan a mano: planas en las caras, continuas en los cantos redondos. Así la laca
 * no dibuja marcos ni bandas que no existen.
 */
function base(): BufferGeometry {
  // Perfil: altura, semiancho y, en los cantos redondos, la normal del perfil (radial, vertical).
  type Punto = { y: number; a: number; n?: P2 };
  const perfil: Punto[] = [{ y: 0, a: 1.9 }];
  // Zócalo: bajo y achatado (en la foto, 85 px de canto contra 76 de la losa de arriba y 270 del
  // tronco), con el canto abombado en toda su altura y la tapa más angosta.
  for (let i = 0; i <= 20; i++) {
    const t = MathUtils.lerp(-0.66, Math.PI / 2, i / 20);
    const nr = Math.cos(t) / 0.27;
    const ny = Math.sin(t) / 0.49;
    const largo = Math.hypot(nr, ny);
    perfil.push({
      y: 0.3 + Math.sin(t) * 0.49,
      a: 1.82 + Math.cos(t) * 0.27,
      n: [nr / largo, ny / largo],
    });
  }
  /** Canto redondo: un cuarto de círculo de radio r alrededor de (yc, ac). */
  const canto = (yc: number, ac: number, r: number, desde: number) => {
    for (let i = 0; i <= 8; i++) {
      const t = desde + (i / 8) * (Math.PI / 2);
      perfil.push({
        y: yc + Math.sin(t) * r,
        a: ac + Math.cos(t) * r,
        n: [Math.cos(t), Math.sin(t)],
      });
    }
  };
  // Un escalón fino donde apoya el tronco de pirámide.
  perfil.push(
    { y: 0.79, a: 1.84 },
    { y: PIRAMIDE.y0, a: 1.84 },
    { y: PIRAMIDE.y0, a: PIRAMIDE.a0 },
    { y: PIRAMIDE.y1, a: PIRAMIDE.a1 },
    { y: PIRAMIDE.y1, a: 1.47 },
  );
  // Losa de arriba: tapa plana, cantos redondos y una línea fina a media altura.
  canto(3.65, 1.45, 0.16, -Math.PI / 2);
  perfil.push(
    { y: 3.8, a: 1.61 },
    { y: 3.81, a: 1.585 },
    { y: 3.84, a: 1.585 },
    { y: 3.85, a: 1.61 },
  );
  canto(3.98, 1.38, 0.23, 0);
  // Platina cuadrada, más chica, debajo del cilindro.
  perfil.push({ y: 4.21, a: 1.0 }, { y: Y_CILINDRO, a: 1.0 });

  const ARCO = 8;
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  /** Un anillo: cuatro lados planos y cuatro esquinas de radio chico. */
  const anillo = ({ y, a }: Punto, [nr, ny]: P2) => {
    const inicio = pos.length / 3;
    const rc = Math.min(0.09, a * 0.3);
    const m = a - rc;
    const vertice = (cx: number, cz: number, ang: number) => {
      pos.push(cx + Math.cos(ang) * rc, y, cz + Math.sin(ang) * rc);
      nor.push(Math.cos(ang) * nr, ny, Math.sin(ang) * nr);
    };
    for (let lado = 0; lado < 4; lado++) {
      const t = (lado * Math.PI) / 2;
      const [dx, dz] = [Math.cos(t), Math.sin(t)];
      // Las direcciones de los lados vecinos.
      const [ax, az] = [dz, -dx];
      const [sx, sz] = [-dz, dx];
      vertice(m * (dx + ax), m * (dz + az), t);
      vertice(m * (dx + sx), m * (dz + sz), t);
      for (let j = 1; j < ARCO; j++)
        vertice(m * (dx + sx), m * (dz + sz), t + (j / ARCO) * (Math.PI / 2));
    }
    // Cierre.
    pos.push(pos[inicio * 3], y, pos[inicio * 3 + 2]);
    nor.push(nor[inicio * 3], ny, nor[inicio * 3 + 2]);
    return inicio;
  };
  const porAnillo = 4 * (ARCO + 1) + 1;
  for (let f = 0; f < perfil.length - 1; f++) {
    const p = perfil[f];
    const q = perfil[f + 1];
    // Tramo recto: una sola normal. Tramo de canto redondo: la del arco en cada extremo.
    const largo = Math.hypot(q.y - p.y, q.a - p.a) || 1;
    const recta: P2 = [(q.y - p.y) / largo, -(q.a - p.a) / largo];
    const curvo = p.n && q.n;
    const abajo = anillo(p, curvo && p.n ? p.n : recta);
    const arriba = anillo(q, curvo && q.n ? q.n : recta);
    for (let i = 0; i < porAnillo - 1; i++) {
      idx.push(
        abajo + i,
        arriba + i,
        abajo + i + 1,
        abajo + i + 1,
        arriba + i,
        arriba + i + 1,
      );
    }
  }
  for (const arriba of [false, true]) {
    const borde = anillo(perfil[arriba ? perfil.length - 1 : 0], [
      0,
      arriba ? 1 : -1,
    ]);
    const centro = pos.length / 3;
    pos.push(0, arriba ? Y_CILINDRO : 0, 0);
    nor.push(0, arriba ? 1 : -1, 0);
    for (let i = 0; i < porAnillo - 1; i++) {
      if (arriba) idx.push(centro, borde + i + 1, borde + i);
      else idx.push(centro, borde + i, borde + i + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

/** Placa del frente: centrada en la cara, con el mismo margen a cada lado arriba y abajo. */
const MARGEN_PLACA = 0.65;
const PLACA_Y = [0.95, 3.22] as const;
/**
 * Las cuatro esquinas de la placa (abajo izquierda, abajo derecha, arriba izquierda, arriba
 * derecha), para que el laboratorio pueda recortarla del render y compararla con la de la foto.
 */
export const PLACA_ESQUINAS = [
  PLACA_Y[0],
  PLACA_Y[0],
  PLACA_Y[1],
  PLACA_Y[1],
].map((y, i): [number, number, number] => [
  (semiPiramide(y) - MARGEN_PLACA) * (i % 2 ? 1 : -1),
  y,
  semiPiramide(y) + 0.02,
]);

/** Ancho del borde de arriba de la placa respecto del de abajo. */
const TOPE_PLACA =
  (semiPiramide(PLACA_Y[1]) - MARGEN_PLACA) /
  (semiPiramide(PLACA_Y[0]) - MARGEN_PLACA);

/** Un trapecio que sigue la pendiente de la pirámide y ocupa casi toda la cara. */
function placa(): BufferGeometry {
  const filas = 12;
  const MARGEN = MARGEN_PLACA;
  const [yA, yB] = PLACA_Y;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= filas; j++) {
    const f = j / filas;
    const y = MathUtils.lerp(yA, yB, f);
    const z = semiPiramide(y) + 0.02;
    const semi = semiPiramide(y) - MARGEN;
    pos.push(-semi, y, z, semi, y, z);
    // La textura no se estira con el trapecio: arriba se recorta, así el grabado queda derecho.
    const u = semi / (semiPiramide(yA) - MARGEN) / 2;
    uv.push(0.5 - u, f, 0.5 + u, f);
    if (j < filas) {
      const a = j * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ---------- Texturas generadas ---------- */

/**
 * Placa grabada sobre latón satinado. El lienzo es la placa vista de frente y sin perspectiva:
 * abajo ocupa todo el ancho y arriba se angosta con la cara de la pirámide. El logo de APTRA es el
 * de la placa real, vectorizado desde la foto; la leyenda va en DIN Condensed (viene con macOS e
 * iOS), calzada renglón por renglón sobre la de la foto, y donde esa fuente no está se usa el
 * trazo vectorizado de la foto.
 */
function texturaPlaca(fuente: string, edicion: string): Texture {
  const W = 1024;
  const H = 1080;
  const lienzo = document.createElement("canvas");
  lienzo.width = W;
  lienzo.height = H;
  const x = lienzo.getContext("2d");
  if (x) {
    x.fillStyle = "#e9c99a";
    x.fillRect(0, 0, W, H);
    // Satinado: vetas verticales muy suaves y manchas amplias, como el latón de la foto.
    for (let i = 0; i < 26; i++) {
      const cx = Math.random() * W;
      const cy = Math.random() * H;
      const r = 140 + Math.random() * 260;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      const claro = Math.random() > 0.5;
      g.addColorStop(
        0,
        claro ? "rgba(255,236,190,0.16)" : "rgba(150,96,36,0.14)",
      );
      g.addColorStop(1, claro ? "rgba(255,236,190,0)" : "rgba(150,96,36,0)");
      x.fillStyle = g;
      x.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    for (let i = 0; i < 900; i++) {
      x.globalAlpha = 0.03 + Math.random() * 0.05;
      x.fillStyle = Math.random() > 0.5 ? "#fff0cc" : "#8a5c22";
      x.fillRect(
        Math.random() * W,
        Math.random() * H,
        1 + Math.random() * 2,
        80 + Math.random() * 380,
      );
    }
    x.globalAlpha = 1;

    const tinta = "#140c05";
    x.fillStyle = tinta;
    const trazo = (d: string) => {
      x.save();
      x.translate(0, H);
      x.scale(W / TRAZOS_ANCHO, -H / TRAZOS_ALTO);
      x.fill(new Path2D(d));
      x.restore();
    };
    trazo(TRAZO_LOGO);

    const ancho = (familia: string) => {
      x.font = `700 80px ${familia}`;
      return x.measureText("MARTÍN FIERRO").width;
    };
    const din = ancho(`"DIN Condensed", monospace`) !== ancho("monospace");
    /** Un renglón calzado en su caja: de x0 a x1, apoyado en `base` y con mayúsculas de `alto`. */
    const renglon = (
      texto: string,
      x0: number,
      x1: number,
      base: number,
      alto: number,
    ) => {
      const familia = din ? `"DIN Condensed"` : fuente;
      x.font = `700 100px ${familia}`;
      const cuerpo = (100 * alto) / x.measureText("H").actualBoundingBoxAscent;
      x.font = `700 ${cuerpo}px ${familia}`;
      const m = x.measureText(texto);
      x.save();
      x.translate(x0, base);
      x.scale(
        (x1 - x0) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
        1,
      );
      x.textAlign = "left";
      x.fillText(texto, m.actualBoundingBoxLeft, 0);
      x.restore();
    };
    if (din) {
      renglon("MARTÍN FIERRO", 242, 776, 548, 69);
      renglon("de ORO", 382, 636, 668, 69);
      renglon("de DANZA", 332, 682, 796, 71);
    } else trazo(TRAZO_LEYENDA);
    if (din || edicion !== "2026")
      renglon(`EDICIÓN ${edicion}`, 308, 713, 1018, 57);
    else trazo(TRAZO_EDICION);

    // El canto de la placa, apenas en sombra.
    x.strokeStyle = "rgba(60,36,10,0.55)";
    x.lineWidth = 7;
    const m = (W * (1 - TOPE_PLACA)) / 2;
    x.beginPath();
    x.moveTo(m, 0);
    x.lineTo(W - m, 0);
    x.lineTo(W, H);
    x.lineTo(0, H);
    x.closePath();
    x.stroke();
  }
  const t = new CanvasTexture(lienzo);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/**
 * Rayas finas del cilindro pulido: marcas de uso cortas, casi todas a lo largo, sobre gris neutro.
 * Se repite alrededor sin costura.
 */
function texturaRayado(): Texture {
  const N = 512;
  const lienzo = document.createElement("canvas");
  lienzo.width = N;
  lienzo.height = N;
  const x = lienzo.getContext("2d");
  if (x) {
    x.fillStyle = "#808080";
    x.fillRect(0, 0, N, N);
    x.lineCap = "round";
    for (let i = 0; i < 420; i++) {
      const px = Math.random() * N;
      const py = Math.random() * N;
      // La mayoría, casi verticales; algunas cruzadas.
      const ang =
        Math.PI / 2 + (Math.random() - 0.5) * (Math.random() > 0.8 ? 2.2 : 0.5);
      const largo = 8 + Math.random() ** 2 * 90;
      const claro = Math.random() > 0.4;
      x.strokeStyle = claro
        ? `rgba(255,255,255,${0.1 + Math.random() * 0.3})`
        : `rgba(0,0,0,${0.08 + Math.random() * 0.2})`;
      x.lineWidth = 0.5 + Math.random() * 1.1;
      for (const dx of [-N, 0, N]) {
        x.beginPath();
        x.moveTo(px + dx, py);
        x.lineTo(px + dx + Math.cos(ang) * largo, py + Math.sin(ang) * largo);
        x.stroke();
      }
    }
  }
  const t = new CanvasTexture(lienzo);
  t.wrapS = RepeatWrapping;
  t.wrapT = RepeatWrapping;
  t.repeat.set(3, 1);
  t.anisotropy = 4;
  return t;
}

/** Martillado del poncho: golpes al azar, para usar de relieve. */
function texturaMartillado(): Texture {
  const N = 256;
  const lienzo = document.createElement("canvas");
  lienzo.width = N;
  lienzo.height = N;
  const x = lienzo.getContext("2d");
  if (x) {
    x.fillStyle = "#808080";
    x.fillRect(0, 0, N, N);
    for (let i = 0; i < 700; i++) {
      const px = Math.random() * N;
      const py = Math.random() * N;
      const r = 4 + Math.random() * 8;
      const claro = Math.random() > 0.45;
      // Se repite en los bordes para que la textura no muestre costura.
      for (const dx of [-N, 0, N]) {
        for (const dy of [-N, 0, N]) {
          const g = x.createRadialGradient(
            px + dx,
            py + dy,
            0,
            px + dx,
            py + dy,
            r,
          );
          g.addColorStop(
            0,
            claro ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)",
          );
          g.addColorStop(1, "rgba(128,128,128,0)");
          x.fillStyle = g;
          x.fillRect(px + dx - r, py + dy - r, r * 2, r * 2);
        }
      }
    }
  }
  const t = new CanvasTexture(lienzo);
  t.wrapS = RepeatWrapping;
  t.wrapT = RepeatWrapping;
  t.repeat.set(2.4, 2.4);
  return t;
}

/** Ondas suaves de la fundición: para que cada plano del oro no refleje como un espejo perfecto. */
function texturaFundicion(): Texture {
  const N = 256;
  const lienzo = document.createElement("canvas");
  lienzo.width = N;
  lienzo.height = N;
  const x = lienzo.getContext("2d");
  if (x) {
    x.fillStyle = "#808080";
    x.fillRect(0, 0, N, N);
    for (let i = 0; i < 60; i++) {
      const px = Math.random() * N;
      const py = Math.random() * N;
      const r = 26 + Math.random() * 44;
      const claro = Math.random() > 0.5;
      for (const dx of [-N, 0, N]) {
        for (const dy of [-N, 0, N]) {
          const g = x.createRadialGradient(
            px + dx,
            py + dy,
            0,
            px + dx,
            py + dy,
            r,
          );
          g.addColorStop(
            0,
            claro ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)",
          );
          g.addColorStop(1, "rgba(128,128,128,0)");
          x.fillStyle = g;
          x.fillRect(px + dx - r, py + dy - r, r * 2, r * 2);
        }
      }
    }
  }
  const t = new CanvasTexture(lienzo);
  t.wrapS = RepeatWrapping;
  t.wrapT = RepeatWrapping;
  return t;
}

/* ---------- Armado ---------- */

export type Estatuilla = {
  grupo: Group;
  /** La laca de la base: la escena le pone un entorno más difuso que el del oro. */
  laca: MeshPhysicalMaterial;
  /** Los materiales, para ajustarlos en vivo desde el laboratorio. */
  materiales: Record<string, MeshPhysicalMaterial>;
  /** Peso y exponente del rayado del cilindro. */
  rayas: { uRelieve: { value: number }; uGama: { value: number } };
  triangulos: number;
  dispose: () => void;
};

export function crearEstatuilla({
  fuente = `"Helvetica Neue", Helvetica, Arial, sans-serif`,
  edicion = "2026",
}: {
  fuente?: string;
  edicion?: string;
} = {}): Estatuilla {
  const grupo = new Group();
  const desechables: { dispose: () => void }[] = [];

  const fundicion = texturaFundicion();
  const ORO = 0xffc060;
  // El cuerpo, un punto más hondo que la cabeza y el cilindro: el promedio de la foto.
  const ORO_CUERPO = 0xf0b054;
  // El gaucho va con caras planas; el cilindro, torneado y liso.
  const oroFacetado = new MeshPhysicalMaterial({
    color: ORO_CUERPO,
    metalness: 1,
    roughness: 0.18,
    bumpMap: fundicion,
    bumpScale: 2.4,
  });
  const oroLiso = new MeshPhysicalMaterial({
    color: ORO,
    metalness: 1,
    roughness: 0.14,
  });
  const martillado = texturaMartillado();
  const oroMartillado = new MeshPhysicalMaterial({
    color: ORO_CUERPO,
    metalness: 1,
    roughness: 0.3,
    bumpMap: martillado,
    bumpScale: 3,
  });
  // Laca negra lisa, sin mapas ni relieve: lo único que se ve en ella son los reflejos del entorno.
  const laca = new MeshPhysicalMaterial({
    color: 0x0b0807,
    metalness: 0,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const mapaPlaca = texturaPlaca(fuente, edicion);
  const laton = new MeshPhysicalMaterial({
    color: 0xfff8ea,
    metalness: 1,
    roughness: 0.34,
    map: mapaPlaca,
    // Apoyada sobre la cara de la pirámide: que nunca pelee con ella por la profundidad.
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  desechables.push(
    oroFacetado,
    oroLiso,
    oroMartillado,
    laca,
    laton,
    martillado,
    fundicion,
    mapaPlaca,
  );

  const piezas = figura();
  // Planos con aristas: las normales se suavizan solo entre caras casi coplanares, así los
  // cortes de la silueta no se leen como bandas y los quiebres grandes quedan vivos.
  const PLIEGUE = 0.5;
  // De perfil la pieza real es algo más honda que lo que da el calce de frente.
  const FONDO = 1.14;
  const fundido = mergeGeometries(piezas.oro.map(normalizar), false);
  fundido.scale(1, 1, FONDO);
  piezas.poncho.scale(1, 1, FONDO);
  const gaucho = toCreasedNormals(fundido, PLIEGUE);
  fundido.dispose();
  gaucho.translate(0, Y_FIGURA, 0);
  // La cabeza no se quiebra en planos: conserva sus normales suaves.
  for (const g of piezas.testa) {
    g.scale(1, 1, FONDO);
    g.computeVertexNormals();
  }
  const cabezaLisa = mergeGeometries(piezas.testa.map(normalizar), false);
  cabezaLisa.translate(0, Y_FIGURA, 0);
  const poncho = toCreasedNormals(piezas.poncho, PLIEGUE);
  piezas.poncho.dispose();
  poncho.translate(0, Y_FIGURA, 0);

  /**
   * El mapa del material no es color: es un detalle en gris (0,5 = neutro) que aclara u oscurece
   * el oro, igual en toda la vuelta.
   */
  const detallar = (
    m: MeshPhysicalMaterial,
    uniformes: { uRelieve: { value: number }; uGama: { value: number } },
  ) => {
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniformes);
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float uRelieve;\nuniform float uGama;",
        )
        .replace(
          "#include <map_fragment>",
          "float detalle = texture2D( map, vMapUv ).g * 2.0;\ndiffuseColor.rgb *= mix( vec3( 1.0 ), vec3( pow( detalle, uGama ) ), uRelieve );",
        );
    };
    m.customProgramCacheKey = () => "detalle";
  };
  // La cabeza no lleva nada de la foto: es geometría lisa y simétrica, y la luz la pone la escena.
  const oroCabeza = new MeshPhysicalMaterial({
    color: ORO,
    metalness: 1,
    roughness: 0.22,
  });
  desechables.push(oroCabeza);
  // El cilindro pulido lleva rayas finas de uso en toda la vuelta, no solo al frente.
  const torneado = cilindro();
  const rayado = texturaRayado();
  oroLiso.map = rayado;
  oroLiso.bumpMap = rayado;
  oroLiso.bumpScale = 0.6;
  const rayas = { uRelieve: { value: 1 }, uGama: { value: 1.1 } };
  detallar(oroLiso, rayas);
  desechables.push(rayado);

  const mallas: [BufferGeometry, Material][] = [
    [gaucho, oroFacetado],
    [cabezaLisa, oroCabeza],
    [poncho, oroMartillado],
    [torneado, oroLiso],
    [base(), laca],
    [placa(), laton],
  ];
  let triangulos = 0;
  for (const [geo, mat] of mallas) {
    desechables.push(geo);
    triangulos +=
      (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    grupo.add(new Mesh(geo, mat));
  }

  return {
    grupo,
    laca,
    materiales: { oroFacetado, oroLiso, oroMartillado, oroCabeza, laca, laton },
    rayas,
    triangulos,
    dispose: () => {
      for (const d of desechables) d.dispose();
    },
  };
}
