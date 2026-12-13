import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SpotLight,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { ALTO, crearEstatuilla, FOTO, RADIO } from "./modelo";

/**
 * Escena de la estatuilla: renderer transparente, entorno generado (un teatro a oscuras con
 * paneles cálidos, sin nada descargado), cañón cenital y contraluz. No anima sola: quien la usa
 * llama a `dibujar` con el estado de cada cuadro.
 */

export type Estado = {
  /** 0 = abajo y a oscuras, 1 = arriba e iluminada. */
  sube: number;
  /** Giro sobre su eje, en radianes. 0 = de frente. */
  giro: number;
  /** Balanceo con el puntero, de -1 a 1 en cada eje. */
  punteroX: number;
  punteroY: number;
  /** Avance general (0 a 1): hace correr los reflejos del entorno. */
  avance: number;
  /** Cuánto baja a oscuras cuando `sube` es 0, en fracción de su alto. 0 = no se mueve. */
  ascenso: number;
};

/** Una parte de la foto de referencia, en píxeles de la foto. */
export type Recorte = { x: number; y: number; ancho: number; alto: number };

export type EscenaEstatuilla = {
  medir: (ancho: number, alto: number) => void;
  dibujar: (e: Estado) => void;
  triangulos: number;
  dispose: () => void;
};

const FOV = 20;
const MARGEN = 1.035;
/**
 * Intensidades con todo encendido: el detalle de la foto sobre el oro (0 a 1), el entorno, los
 * reflejos de la laca y las tres luces.
 */
const AJUSTES = {
  relieve: 1,
  entorno: 1,
  laca: 0.3,
  canon: 7,
  contra: 5,
  calle: 2.2,
};

/** Teatro a oscuras: lo que el oro refleja. Paneles con valores por encima de 1 (HDR). */
function entorno(renderer: WebGLRenderer) {
  const sala = new Scene();
  const caja = new BoxGeometry(1, 1, 1);
  const materiales: MeshBasicMaterial[] = [];
  const panel = (
    color: number,
    fuerza: number,
    pos: [number, number, number],
    escala: [number, number, number],
  ) => {
    const mat = new MeshBasicMaterial({
      color: new Color(color).multiplyScalar(fuerza),
    });
    materiales.push(mat);
    const m = new Mesh(caja, mat);
    m.position.set(...pos);
    m.scale.set(...escala);
    m.lookAt(0, 0, 0);
    sala.add(m);
  };
  const paredes = new MeshBasicMaterial({ color: 0x070402, side: BackSide });
  materiales.push(paredes);
  const cuarto = new Mesh(caja, paredes);
  cuarto.scale.setScalar(40);
  sala.add(cuarto);

  // Mucho contraste, como en la foto: paneles casi blancos sobre una sala negra, para que cada
  // faceta del oro refleje o un brillo o una sombra.
  // Cañón cenital, apenas adelantado.
  panel(0xfff3dc, 15, [0, 17, 5], [8, 8, 0.2]);
  // Luces de calle: tiras verticales que dibujan los cantos de la figura.
  panel(0xffecc8, 16, [-13, 3, 9], [1.7, 18, 0.2]);
  panel(0xffe6bc, 11, [14, 1, 7], [1.2, 16, 0.2]);
  // Tres tubos angostos y muy intensos: las franjas casi blancas del cilindro y los destellos
  // de las facetas.
  panel(0xfff4e0, 26, [-6.5, 2, 17], [0.4, 15, 0.2]);
  panel(0xfff4e0, 20, [2.5, 3, 18], [0.3, 15, 0.2]);
  panel(0xfff0d8, 24, [8.5, 1, 15.5], [0.4, 14, 0.2]);
  // Cajas de luz amplias y cálidas, con huecos oscuros entre una y otra: el oro pasa del
  // brillo casi blanco al marrón de una faceta a la siguiente.
  panel(0xffd9a8, 3.4, [-11, 5, 14], [7, 9, 0.2]);
  panel(0xffe2b8, 4.2, [5, 13, 12], [8, 5, 0.2]);
  panel(0xffcf98, 2.2, [9, -4, 15], [5, 7, 0.2]);
  // Relleno apenas perceptible, para que la sombra sea marrón y no negra.
  panel(0xd9a468, 0.32, [0, -2, 18], [26, 16, 0.2]);
  panel(0xb07a44, 0.3, [-17, -3, -2], [16, 14, 0.2]);
  panel(0xb07a44, 0.26, [17, -3, -4], [16, 14, 0.2]);
  // Contraluz.
  panel(0xffe6b8, 14, [0, 9, -16], [14, 3, 0.2]);
  panel(0xffd9a0, 8, [-9, 2, -15], [1.6, 12, 0.2]);
  // El piso del escenario devuelve un resplandor cálido.
  panel(0xb07434, 1.5, [0, -17, 2], [24, 24, 0.2]);

  // Dos versiones: nítida para el oro y muy difusa para la laca, que es lisa y si no devuelve
  // cada panel como una raya dura.
  const pmrem = new PMREMGenerator(renderer);
  const nitido = pmrem.fromScene(sala, 0.035);
  const difuso = pmrem.fromScene(sala, 0.28);
  pmrem.dispose();
  caja.dispose();
  for (const m of materiales) m.dispose();
  return { nitido, difuso };
}

export function crearEscena(
  canvas: HTMLCanvasElement,
  op: {
    fuente?: string;
    edicion?: string;
    dprMax?: number;
    /** Para la prueba de superposición del laboratorio: la cámara calibrada con la foto y lienzo legible desde 2D. */
    calce?: boolean | Recorte;
    /** Avisa cuando llega algo que cambia la imagen sin que cambie el estado (una textura). */
    alCambiar?: () => void;
  } = {},
): EscenaEstatuilla {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: !!op.calce,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const ajustes = { ...AJUSTES };
  const escena = new Scene();
  const reflejos = entorno(renderer);
  escena.environment = reflejos.nitido.texture;

  const camara = new PerspectiveCamera(FOV, 1, 1, 200);
  if (op.calce) {
    // La cámara de la foto: a media altura, cerca y apenas a la izquierda, con el plano de la
    // imagen paralelo al frente. El encuadre es el del recorte (455 x 1190), medido sobre el
    // plano del eje de la estatuilla.
    const { x, y, d } = FOTO.camara;
    const k = 1 / d;
    // Con un recorte, la misma cámara encuadra solo esa parte de la foto (para mirar de cerca).
    const r =
      typeof op.calce === "object"
        ? op.calce
        : { x: 0, y: 0, ancho: FOTO.ancho * 100, alto: FOTO.alto * 100 };
    camara.position.set(x, y - ALTO / 2, d);
    camara.projectionMatrix.makePerspective(
      (r.x / 100 - FOTO.ejeX - x) * k,
      ((r.x + r.ancho) / 100 - FOTO.ejeX - x) * k,
      (FOTO.horizonte - r.y / 100) * k,
      (FOTO.horizonte - (r.y + r.alto) / 100) * k,
      1,
      200,
    );
    camara.projectionMatrixInverse.copy(camara.projectionMatrix).invert();
  }

  const estatuilla = crearEstatuilla({
    fuente: op.fuente,
    edicion: op.edicion,
  });
  estatuilla.laca.envMap = reflejos.difuso.texture;
  // El detalle de la foto llega aparte: mientras tanto la figura se ve sin él.
  let vivo = true;
  let conDetalle = false;
  const detalle = new TextureLoader().load(
    "/img/oro/estatuilla-relieve.webp",
    (t) => {
      if (!vivo) return;
      conDetalle = true;
      estatuilla.relieve(t, 0);
      op.alCambiar?.();
    },
  );
  // El grupo exterior sube y baja; el interior gira sobre el eje de la estatuilla.
  const viaje = new Group();
  const giro = new Group();
  estatuilla.grupo.position.y = -ALTO / 2;
  giro.add(estatuilla.grupo);
  viaje.add(giro);
  escena.add(viaje);

  const canon = new SpotLight(0xffdcae, 0, 0, 0.3, 0.7, 0);
  canon.position.set(1.5, 24, 9);
  canon.target.position.set(0, 0, 0);
  escena.add(canon, canon.target);
  const contra = new DirectionalLight(0xffb870, 0);
  contra.position.set(-7, 6, -10);
  escena.add(contra);
  const calle = new DirectionalLight(0xffe6c4, 0);
  calle.position.set(8, 2, 6);
  escena.add(calle);

  const medir = (ancho: number, alto: number) => {
    if (ancho < 2 || alto < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, op.dprMax ?? 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(ancho, alto, false);
    if (op.calce) return;
    camara.aspect = ancho / alto;
    // Que entre de alto (de frente) y de ancho (la diagonal de la base, al girar).
    const tan = Math.tan(MathUtils.degToRad(FOV / 2));
    const porAlto = (ALTO * MARGEN) / 2 / tan;
    const porAncho = (RADIO * 2 * MARGEN) / 2 / (tan * camara.aspect);
    const d = Math.max(porAlto + 2.09, porAncho + RADIO);
    camara.position.set(0, 0.25, d);
    camara.lookAt(0, 0, 0);
    camara.updateProjectionMatrix();
  };

  const dibujar = (e: Estado) => {
    ultimo = e;
    const sube = MathUtils.clamp(e.sube, 0, 1);
    const luz = 0.1 + 0.9 * sube * sube;
    viaje.position.y = -(1 - sube) * e.ascenso * ALTO;
    viaje.scale.setScalar(e.ascenso ? 0.92 + 0.08 * sube : 1);
    giro.rotation.y = e.giro + e.punteroX * 0.16;
    giro.rotation.x = e.punteroY * 0.035;
    escena.environmentIntensity = ajustes.entorno * luz;
    // Los reflejos corren un poco con el avance: la luz recorre el oro aunque esté de frente.
    escena.environmentRotation.y = (e.avance - 1) * 1.1 + e.punteroX * 0.25;
    estatuilla.laca.envMapIntensity = ajustes.laca * luz;
    estatuilla.laca.envMapRotation.y = escena.environmentRotation.y;
    // De costado el detalle proyectado se estiraría: se apaga al girar.
    estatuilla.relieve(
      null,
      conDetalle
        ? ajustes.relieve *
            MathUtils.smoothstep(Math.cos(giro.rotation.y), 0.25, 0.8)
        : 0,
    );
    canon.intensity = ajustes.canon * luz;
    contra.intensity = ajustes.contra * luz;
    calle.intensity = ajustes.calle * luz;
    renderer.render(escena, camara);
  };

  let ultimo: Estado | null = null;
  if (op.calce) {
    // Solo en el laboratorio: deja la escena a mano en la consola para ajustar materiales y luces
    // sin recargar. `redibujar()` pinta de nuevo con el último estado.
    Object.assign(window, {
      __estatuilla: {
        estatuilla,
        escena,
        renderer,
        ajustes,
        redibujar: () => ultimo && dibujar(ultimo),
      },
    });
  }

  return {
    medir,
    dibujar,
    triangulos: estatuilla.triangulos,
    dispose: () => {
      vivo = false;
      detalle.dispose();
      estatuilla.dispose();
      reflejos.nitido.dispose();
      reflejos.difuso.dispose();
      renderer.dispose();
    },
  };
}
