// Fotos fijas de las secciones. Origen y crédito de cada una en data/media-manifest.json y data/media-credits.json.

export type Img = { src: string; alt: string; credit?: string };

/** Dónde está cada director en la foto de los dos (% horizontal), para el cañón de luz de Dirección. */
export const FOCO_DIRECTORES: Record<string, number> = {
  "natanael-viltes": 44,
  "natividad-figueroa": 74,
};

export const IMG = {
  historia: {
    directores: {
      src: "/img/historia/directores-figueroa-viltes.jpg",
      alt: "Natividad Figueroa y Natanael Viltes bailando descalzos entre árboles",
      credit: "@maguimedina",
    },
  },
  formacion: {
    preludio: {
      src: "/img/formacion/formacion-patada-alta-en-sala.jpg",
      alt: "Bailarín lanzando una patada alta en el salón mientras otros alumnos ensayan al fondo",
      credit: "@nneatreros_estudio",
    },
    residencia: {
      src: "/img/clases/clase-docente-y-grupo.jpg",
      alt: "Docente marcando el paso al frente de un grupo numeroso de alumnos en el salón del estudio",
      credit: "@nneatreros_estudio",
    },
    upa: {
      src: "/img/clases/clase-kids-juego-con-pelota.jpg",
      alt: "Niña en cuclillas sosteniendo una pelota amarilla durante una clase infantil de movimiento",
      credit: "@nneatreros_estudio",
    },
    iem: {
      src: "/img/formacion/formacion-investigacion-movimiento.jpg",
      alt: "Dos intérpretes trabajando con una pelota amarilla en una clase de investigación del movimiento",
      credit: "@nneatreros_estudio",
    },
    profesorado: {
      src: "/img/clases/clase-barra-ballet.jpg",
      alt: "Alumnas junto a la barra del salón durante una clase de danza clásica, una de ellas con la pierna en retiré",
      credit: "@nneatreros_estudio",
    },
  },
  conocenos: {
    salon: {
      src: "/img/contacto/estudio-salon-ensayo.jpg",
      alt: "Salón luminoso del estudio con piso de parquet donde un grupo ensaya con canastos en las manos",
      credit: "@nneatreros_estudio",
    },
  },
  compania: {
    cachivache: {
      src: "/img/compania/cachivache-elenco-sillon-rojo.jpg",
      alt: "Los intérpretes de “Cachivache” con los cuerpos entrelazados sobre un sillón rojo y una alfombra",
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

/** `lugar`: el epígrafe que va escrito al pie de la polaroid. */
export type FotoAlbum = Img & { year: string; lugar: string; ratio: number };

/** El álbum de la familia que rodea el titular de Historia, en orden cronológico. */
export const ALBUM_HISTORIA: FotoAlbum[] = [
  {
    src: "/img/historia/muestra-2017-escenario.jpg",
    alt: "Integrantes del estudio en escena con vestuario gris, en la muestra de 2017",
    year: "2017",
    lugar: "Muestra anual",
    ratio: 3 / 2,
  },
  {
    src: "/img/historia/muestra-2018-grupo-bajo-tela.jpg",
    alt: "Chicos y chicas del estudio bajo una tela azul en la Muestra 2018",
    credit: "@fyoperas",
    year: "2018",
    lugar: "Muestra anual",
    ratio: 3 / 2,
  },
  {
    src: "/img/historia/muestra-2019-escena-violeta.jpg",
    alt: "Niñas y niños de rodillas y con los brazos en alto bajo luz violeta, en la muestra de 2019",
    year: "2019",
    lugar: "Muestra anual",
    ratio: 3 / 2,
  },
  {
    src: "/img/historia/urge-dance-world-cup-2023.jpg",
    alt: "El elenco de “Urge” sobre una pila de sillas de madera en el Dance World Cup Latinoamérica 2023",
    year: "2023",
    lugar: "Dance World Cup",
    ratio: 1,
  },
  {
    src: "/img/historia/got-talent-2023-sillas.jpg",
    alt: "El elenco trepado a una pila de sillas de madera en la audición de Got Talent Argentina 2023, en Telefe",
    year: "2023",
    lugar: "Got Talent Argentina",
    ratio: 4 / 3,
  },
  {
    src: "/img/historia/estadio-moron-2024-banderas.jpg",
    alt: "Cientos de bailarines con telas celestes y blancas en el estadio de Deportivo Morón, 2024",
    year: "2024",
    lugar: "Estadio de Morón",
    ratio: 1,
  },
  {
    src: "/img/historia/cosquin-2026-equipo-plaza.jpg",
    alt: "El grupo completo frente al cartel de la plaza Próspero Molina, en Cosquín, 2026",
    year: "2026",
    lugar: "Cosquín",
    ratio: 3 / 4,
  },
  {
    src: "/img/historia/equipo-nnea-2026.jpg",
    alt: "La compañía NNEA con bailarines y directores frente a una pared antigua, 2026",
    year: "2026",
    lugar: "Compañía NNEA",
    ratio: 4 / 5,
  },
];
