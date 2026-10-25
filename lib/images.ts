// Fotos fijas de las secciones. Origen y crédito de cada una en data/media-manifest.json y data/media-credits.json.

export type Img = { src: string; alt: string; credit?: string };

export const IMG = {
  historia: {
    principal: {
      src: "/img/historia/urge-dance-world-cup-2023.jpg",
      alt: "El elenco de “Urge” sobre una pila de sillas de madera en el Dance World Cup Latinoamérica 2023",
    },
    secundaria: {
      src: "/img/historia/muestra-2018-grupo-bajo-tela.jpg",
      alt: "Chicos y chicas del estudio bajo una tela azul en la Muestra 2018",
      credit: "@fyoperas",
    },
    directores: {
      src: "/img/historia/directores-figueroa-viltes.jpg",
      alt: "Natividad Figueroa y Natanael Viltes bailando descalzos entre árboles",
      credit: "@maguimedina",
    },
  },
  formacion: {
    src: "/img/formacion/formacion-entrenamiento-previo.jpg",
    alt: "Alumna arrodillada con los brazos en alto durante un entrenamiento en el salón del estudio",
  },
  compania: {
    cachivache: {
      src: "/img/compania/cachivache-elenco-sillon-rojo.jpg",
      alt: "El elenco de “Cachivache” junto a un sillón rojo, un teléfono antiguo y un vestido amarillo",
      credit: "Moviendo Cultura",
    },
    vestigio: {
      src: "/img/compania/vestigio-bailarina-bultos.jpg",
      alt: "Bailarina de “Vestigio” con pollera, en un gesto dramático entre bultos de tela",
    },
    cuerpos: {
      src: "/img/hero/cachivache-saltos-mexico.jpg",
      alt: "Intérpretes de NNeatreros suspendidos en el aire durante su presentación en Playa del Carmen, México",
    },
  },
} satisfies Record<string, Img | Record<string, Img>>;

/** Fotógrafos y medios que firman las fotos usadas en el sitio (se listan en el pie). */
export const PHOTO_CREDITS = [
  "Camila Martinez Nassif / Vive Click",
  "Moviendo Cultura",
  "@fyoperas",
  "@maguimedina",
  "@nneatreros_estudio",
];
