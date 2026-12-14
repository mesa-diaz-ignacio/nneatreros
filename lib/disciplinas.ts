import type { Clase } from "./content";

// Las páginas de /clases/[disciplina]. Los horarios, grupos y docentes de cada una salen de la
// planilla (pestaña Clases); acá vive lo que no cambia seguido: el texto, las preguntas y la regla
// que decide qué filas de la columna «disciplina» le tocan a cada página.
// Todo lo que se afirma sale de data/seed/clases.csv y data/seed/docentes.csv. Sin precios.

export type Disciplina = {
  slug: string;
  /** Nombre corto, en minúscula salvo nombres propios: va en migas, links y el mensaje de WhatsApp. */
  nombre: string;
  /** h1 de afiche: una sola parte en énfasis. Se completa con «en Morón». */
  h1: { antes?: string; em: string };
  title: string;
  description: string;
  /** Una línea para el hub y las tarjetas de «relacionadas». */
  resumen: string;
  /** Contra el nombre de la columna «disciplina», en minúscula y sin tildes. */
  match: RegExp;
  bajada: string;
  texto: { antes: string; em: string; parrafos: string[] };
  preguntas: { q: string; a: string }[];
  relacionadas: string[];
  foto?: { src: string; alt: string };
  /** Solo si la planilla da edades en números para toda la propuesta. */
  edad?: { min?: number; max?: number };
};

const PRUEBA = {
  q: "¿Puedo tomar una clase de prueba? ¿Cuánto sale?",
  a: "Sí, se puede probar. Los valores dependen de la disciplina y de cuántas clases tomes por semana, así que no los publicamos: escribinos por WhatsApp con el grupo que te interesa y te pasamos la cuota actualizada y coordinamos tu primera clase.",
};

// El orden importa: gana la primera regla que matchea. Las propuestas para infancias van primero
// (UPA nombra «danza jazz» y «danzas urbanas»), folclore antes que clásica («ballet folklórico»)
// y jazz antes que contemporáneo («Jazz contemporáneo»).
export const DISCIPLINAS: Disciplina[] = [
  {
    slug: "danza-para-ninos",
    nombre: "danza para niños",
    h1: { antes: "Danza", em: "para niños" },
    title: "Danza para niños en Morón, desde los 3 años",
    description:
      "Danza para niños en Morón: Jardín de la danza (3 a 5 años), Fábrica Creativa (3 a 7), UPA y Pequeños Universos (8 a 16). Juego y escena en NNeatreros.",
    resumen:
      "Jardín de la danza, Fábrica Creativa, UPA y Pequeños Universos: las propuestas para infancias, desde los 3 años.",
    match: /baby|jardin|fabrica creativa|\bupa\b|pequenos universos/,
    bajada:
      "Las propuestas del estudio para las infancias: un primer encuentro con la danza a través del juego, y espacios donde además se actúa, se canta y se crea.",
    texto: {
      antes: "Primero se juega,",
      em: "después se baila.",
      parrafos: [
        "En NNeatreros los más chicos no empiezan por la técnica: empiezan por el juego. Las propuestas para infancias están armadas por edad y cada una tiene su propio nombre, porque no son la misma clase con distinto horario.",
        "El Jardín de la danza (Danza baby) recibe a nenas y nenes de 3 a 5 años, nivel inicial: es un primer encuentro con la danza a través del juego, la música y la imaginación, dos veces por semana. Fábrica Creativa, de 3 a 7 años, propone cada viernes una misión nueva para crear personajes, inventar historias y moverse con libertad, sin pantallas.",
        "UPA es un universo para pequeños artistas que cruza danza jazz, teatro, danzas urbanas e investigación del movimiento: se baila, se actúa y se crea, y el año cierra con un montaje escénico en diciembre. Pequeños Universos, de 8 a 16 años y de nivel inicial, suma canto e improvisación: son tres meses para descubrir un lenguaje propio y animarse a crear en escena, pensados como puerta de entrada al ciclo 2027 del estudio.",
        "En el equipo del estudio, Selene Rojas da danza teatro para babys e infantiles desde 2020 y Benjamín Musarra da investigación del movimiento para infancias. Cuando un nene o una nena ya quiere una disciplina puntual, el paso siguiente está en la misma grilla: danza clásica infantil, street dance kids, teatro kids o acrobacia. Si no sabés qué grupo le corresponde por edad, escribinos y lo vemos juntos.",
      ],
    },
    preguntas: [
      {
        q: "¿Desde qué edad pueden empezar?",
        a: "Desde los 3 años. El Jardín de la danza es para 3 a 5 años y Fábrica Creativa para 3 a 7. Pequeños Universos es de 8 a 16 años. Para UPA la edad se consulta por WhatsApp.",
      },
      {
        q: "¿Necesitan experiencia previa?",
        a: "No. El Jardín de la danza y Pequeños Universos son de nivel inicial, y Fábrica Creativa y UPA reciben todos los niveles.",
      },
      PRUEBA,
    ],
    relacionadas: ["danza-clasica", "street-dance", "teatro"],
    foto: {
      src: "/img/clases/clase-kids-juego-con-pelota.jpg",
      alt: "Niña en cuclillas sosteniendo una pelota amarilla durante una clase infantil de movimiento",
    },
    edad: { min: 3, max: 16 },
  },
  {
    slug: "comedia-musical",
    nombre: "comedia musical",
    h1: { antes: "Comedia", em: "musical" },
    title: "Comedia musical en Morón, con montaje de obra",
    description:
      "Taller de comedia musical en Morón, zona oeste: canto, danza y teatro dos veces por semana mientras se monta una obra. En NNeatreros, Belgrano 129.",
    resumen:
      "Canto, danza y teatro en un mismo taller, dos veces por semana, mientras se construye una obra.",
    match: /comedia musical|teatro musical/,
    bajada:
      "Un taller donde se canta, se baila y se actúa a la vez, con un objetivo concreto: construir entre todos una obra de comedia musical.",
    texto: {
      antes: "Cantar, bailar y actuar",
      em: "en la misma obra.",
      parrafos: [
        "La comedia musical pide tres cosas al mismo tiempo: cantar, bailar y actuar. En NNeatreros no se enseñan por separado para juntarlas algún día; el taller se llama «Comedia musical + montaje» porque se aprende haciendo una obra. Cada encuentro combina canto, danza, teatro y montaje escénico, y lo que se entrena se prueba enseguida en una escena.",
        "El taller tiene dos encuentros por semana y recibe todos los niveles: no hace falta venir con formación en canto ni en danza. Los bloques son largos, de más de tres horas, porque montar una obra lleva tiempo de ensayo además de tiempo de clase. La planilla del estudio no fija una edad para este grupo, así que antes de anotarte conviene escribirnos y contarnos la edad de quien va a venir: te decimos si es el espacio indicado o si le conviene otro.",
        "Para los más chicos, el estudio tiene caminos que trabajan lo mismo desde el juego: teatro kids, de 7 a 12 años, con entrenamiento actoral, voz y armado de obra, y las propuestas de danza para niños, donde también se canta y se improvisa. Y para quien quiera reforzar una de las tres patas, están las clases de teatro para jóvenes y adultos y las de jazz contemporáneo.",
        "NNeatreros trabaja en Morón, en la zona oeste del Gran Buenos Aires, desde 2007, y hace obras propias desde entonces. Ese oficio de montaje, el de pensar una obra entera y no solo un número, es el que se pone en juego en este taller.",
      ],
    },
    preguntas: [
      {
        q: "¿Es para chicos o para adultos?",
        a: "El taller figura abierto a todos, pero la planilla no fija edades: se consultan. Escribinos con la edad y te confirmamos el grupo. Para chicos de 7 a 12 años también está teatro kids.",
      },
      {
        q: "¿Hace falta saber cantar o bailar?",
        a: "No. El taller recibe todos los niveles y trabaja canto, danza y teatro dentro del montaje de la obra.",
      },
      PRUEBA,
    ],
    relacionadas: ["teatro", "jazz-contemporaneo", "danza-para-ninos"],
  },
  {
    slug: "teatro",
    nombre: "teatro",
    h1: { antes: "Clases de", em: "teatro" },
    title: "Clases de teatro en Morón para chicos y adultos",
    description:
      "Clases de teatro en Morón: teatro kids de 7 a 12 años y programa juvenil y adulto, con entrenamiento actoral, voz y montaje de obra. NNeatreros, Belgrano 129.",
    resumen:
      "Teatro kids de 7 a 12 años y un programa juvenil y adulto, con entrenamiento actoral, voz y montaje de obra.",
    match: /^teatro/,
    bajada:
      "Dos programas, uno para chicos de 7 a 12 años y otro juvenil y adulto, con la misma idea: se entrena para subirse a un escenario.",
    texto: {
      antes: "Se entrena para",
      em: "subir a escena.",
      parrafos: [
        "En NNeatreros el teatro no queda en ejercicios de salón: los dos programas trabajan hacia una obra. Por eso las clases son largas y combinan entrenamiento actoral, trabajo de voz y montaje.",
        "Teatro kids es para chicos de 7 a 12 años. Ahí el punto de partida es el juego: entrenamiento actoral, voz y armado de obra para que los más chicos se animen a jugar en escena, ganen expresión y confianza. El programa tiene un turno entre semana y otro los sábados a la mañana.",
        "El programa juvenil y adulto suma técnica vocal y apunta a que formes parte del elenco de la próxima obra del estudio, con muestra al cierre del año. También tiene un turno entre semana y otro los sábados. Los dos programas reciben todos los niveles: se puede empezar sin haber hecho teatro nunca.",
        "En el equipo, Sebastián Iglesias da teatro para kids y teens a través del juego, la expresión y la confianza en uno mismo. Y el teatro atraviesa todo lo que hace el estudio: Natividad Figueroa, codirectora, dicta Intérpretes en Movimiento, el espacio de danza teatro, y las obras de la compañía se piensan desde ese cruce entre actuar y bailar.",
        "Si lo que buscás es sumar canto y danza a la actuación, mirá el taller de comedia musical, que trabaja las tres cosas dentro del montaje de una obra.",
      ],
    },
    preguntas: [
      {
        q: "¿Desde qué edad hay teatro?",
        a: "Teatro kids es para chicos de 7 a 12 años. Después está el programa juvenil y adulto. Para menores de 7, mirá las propuestas de danza para niños, que incluyen teatro y juego.",
      },
      {
        q: "¿Hay muestra o función?",
        a: "Sí. Los dos programas incluyen armado de obra, y el juvenil y adulto cierra el año con una muestra.",
      },
      {
        q: "¿Necesito experiencia?",
        a: "No. Teatro kids y el programa juvenil y adulto reciben todos los niveles.",
      },
      PRUEBA,
    ],
    relacionadas: [
      "comedia-musical",
      "danza-contemporanea",
      "danza-para-ninos",
    ],
    edad: { min: 7 },
  },
  {
    slug: "acrobacia-en-telas",
    nombre: "acrobacia en telas",
    h1: { antes: "Acrobacia", em: "en telas" },
    title: "Clases de telas en Morón para kids y teens",
    description:
      "Clases de telas en Morón: acrobacia aérea para kids y teens, con figuras, caídas y secuencias. Fuerza, flexibilidad y confianza en NNeatreros, Belgrano 129.",
    resumen:
      "Acrobacia aérea para kids y teens: fuerza, flexibilidad, figuras, caídas y secuencias.",
    match: /telas|aere/,
    bajada:
      "Acrobacia aérea en un estudio de danza: se trepa, se arma la figura en altura y se baja con control. Hoy, con grupos para kids y para teens.",
    texto: {
      antes: "Fuerza y confianza",
      em: "en las alturas.",
      parrafos: [
        "La tela es una disciplina aérea: el cuerpo trepa, se envuelve, sostiene una figura en altura y vuelve al piso con control. Pide fuerza y flexibilidad, pero sobre todo confianza, y eso se construye de a poco, clase a clase.",
        "En NNeatreros hay dos grupos. El de kids trabaja fuerza, flexibilidad y confianza en las alturas, con juego y mucho cuidado: la idea es que los chicos le pierdan el miedo a despegarse del piso sin apurar ningún paso. El de teens avanza sobre figuras, caídas y secuencias, y está pensado para sumarle versatilidad a la danza de quienes ya bailan. Los dos reciben todos los niveles, así que se puede arrancar de cero.",
        "Que las telas se den dentro de un estudio de danza, teatro y acrobacia cambia el enfoque. Acá la tela no es solo destreza: es un recurso más para la escena, que convive con el jazz contemporáneo, la danza contemporánea y el teatro que se dan en el mismo estudio. Quien quiera completar el entrenamiento puede sumar acrobacia en piso, donde se trabajan saltos, rolidos y destrezas.",
        "Hoy la grilla no tiene un grupo de telas para adultos. Si es lo que buscás, escribinos igual: te contamos qué opciones hay y te avisamos si se abre un horario. Las clases son en Belgrano 129, 2° piso, en Morón.",
      ],
    },
    preguntas: [
      {
        q: "¿Para qué edades hay telas?",
        a: "Hoy hay un grupo de kids y un grupo de teens. La edad exacta de cada grupo se confirma por WhatsApp. No hay un grupo de adultos en la grilla actual.",
      },
      {
        q: "¿Hace falta tener fuerza o experiencia?",
        a: "No. Los dos grupos reciben todos los niveles: la fuerza y la flexibilidad se trabajan en la clase.",
      },
      PRUEBA,
    ],
    relacionadas: [
      "acrobacia-en-piso",
      "danza-contemporanea",
      "jazz-contemporaneo",
    ],
    foto: {
      src: "/img/clases/acro-telas-aerea.jpg",
      alt: "Alumna de acrobacia en telas colgada boca abajo con mallas rojas sobre telas azules",
    },
  },
  {
    slug: "acrobacia-en-piso",
    nombre: "acrobacia en piso",
    h1: { antes: "Acrobacia", em: "en piso" },
    title: "Acrobacia en piso en Morón para kids y adultos",
    description:
      "Acrobacia en piso en Morón con Marcos Garay (Marko): saltos, rolidos y destrezas para kids, y técnica, fuerza y conciencia corporal para adultos. En NNeatreros.",
    resumen:
      "Saltos, rolidos y destrezas con Marko, en un grupo para kids y otro para adultos.",
    match: /acrobacia|acro\b|piso/,
    bajada:
      "Saltos, rolidos y destrezas con Marcos Garay (Marko), en dos grupos que se dan uno atrás del otro: primero kids, después adultos.",
    texto: {
      antes: "Destrezas",
      em: "a tu ritmo.",
      parrafos: [
        "La acrobacia en piso es la base de casi todo lo que después se ve volar en escena: saltos, rolidos, apoyos y destrezas que se aprenden en progresión, de lo simple a lo difícil. En NNeatreros la da Marcos Garay, Marko, con un grupo para kids y otro para adultos.",
        "En el grupo de kids el eje es ganar fuerza y confianza mientras se divierten: saltos, rolidos y destrezas en una clase de una hora y media. En el de adultos se trabaja técnica, fuerza y conciencia corporal, cada uno a su ritmo. Esa aclaración importa: no hace falta haber hecho gimnasia de chico ni llegar con un nivel determinado, porque los dos grupos reciben todos los niveles.",
        "Las dos clases se dan el mismo día, una a continuación de la otra, lo que le sirve a las familias en las que entrenan grandes y chicos.",
        "Como el estudio es de danza, teatro y acrobacia, la destreza acá tiene un destino: el escenario. La acrobacia aplicada a la danza forma parte de los programas de formación del estudio, y lo que se aprende en el piso se cruza con las clases de street dance, de danza contemporánea y de acrobacia en telas. Si venís de bailar, la acrobacia te suma recursos; si venís de cero, es una manera concreta de ganar fuerza y control del cuerpo.",
        "Las clases son en Belgrano 129, 2° piso, en Morón. Para saber si hay lugar en tu grupo, escribinos por WhatsApp.",
      ],
    },
    preguntas: [
      {
        q: "¿Quién da la clase?",
        a: "Marcos Garay (Marko), que da acrobacia en piso para kids y para adultos en el estudio.",
      },
      {
        q: "¿Hay acrobacia para adultos que nunca hicieron?",
        a: "Sí. El grupo de adultos recibe todos los niveles y trabaja técnica, fuerza y conciencia corporal a tu ritmo.",
      },
      PRUEBA,
    ],
    relacionadas: ["acrobacia-en-telas", "street-dance", "danza-contemporanea"],
  },
  {
    slug: "street-dance",
    nombre: "street dance",
    h1: { antes: "Street", em: "dance" },
    title: "Street dance en Morón para kids y teens",
    description:
      "Street dance y ritmos urbanos en Morón con Benjamín González: hip hop, breaking, popping y locking para kids y teens, dos veces por semana. En NNeatreros.",
    resumen:
      "Hip hop, breaking, popping y locking con Benjamín González, para kids y teens, dos veces por semana.",
    match: /street|urban|hip ?hop/,
    bajada:
      "Ritmos urbanos para kids y teens con Benjamín González: hip hop, breaking, popping y locking, en coreografías para bailar en grupo.",
    texto: {
      antes: "Ritmos urbanos",
      em: "a tu manera.",
      parrafos: [
        "Street dance es el nombre que reúne a los estilos urbanos. En las clases de NNeatreros entran el hip hop, el breaking, el popping y el locking, y se trabajan como se bailan: en coreografías y en grupo.",
        "Hay dos niveles de edad, y cada uno cursa dos veces por semana. Street kids es la puerta de entrada: coreos llenas de energía, hip hop y mucha onda para que los chicos se diviertan bailando, con un segundo día para sumar técnica, estilo y confianza. Street teens sube la apuesta con coreografías más desafiantes, y usa el segundo encuentro para pulir técnica y estilo en grupo. La consigna en teens es clara: expresarte a tu manera, no copiar un molde.",
        "Las clases las da Benjamín González, que además de docente es intérprete: integra el elenco de «Cachivache», la obra que el estudio estrenó en México en 2026. Los ritmos urbanos no son nuevos en la casa. Cindy Irina los enseña en el estudio desde 2020 y dicta intensivos de street y coreografía.",
        "Los cuatro grupos reciben todos los niveles, así que no hace falta haber bailado antes. Y si después de un tiempo querés sumar otro lenguaje, dos que combinan bien son el jazz contemporáneo, que comparte el trabajo coreográfico, y la acrobacia en piso, que aporta saltos y destrezas.",
        "Las clases son en Belgrano 129, 2° piso, Morón.",
      ],
    },
    preguntas: [
      {
        q: "¿Quién da street dance?",
        a: "Benjamín González, que da street dance para kids y teens e integra el elenco de «Cachivache».",
      },
      {
        q: "¿Hay street dance para adultos?",
        a: "La grilla actual tiene grupos de kids y de teens. Si buscás ritmos urbanos para adultos, escribinos por WhatsApp y te contamos qué opciones e intensivos hay.",
      },
      {
        q: "¿Qué estilos se bailan?",
        a: "Hip hop, breaking, popping y locking, trabajados en coreografías.",
      },
      PRUEBA,
    ],
    relacionadas: [
      "jazz-contemporaneo",
      "acrobacia-en-piso",
      "danza-para-ninos",
    ],
  },
  {
    slug: "folclore",
    nombre: "folclore",
    h1: { antes: "Clases de", em: "folclore" },
    title: "Clases de folclore en Morón, niños y adultos",
    description:
      "Folclore argentino en Morón con Silvano Verón y Mariana Michel: danzas tradicionales para niños y adultos, todos los niveles, en NNeatreros.",
    resumen:
      "Danzas tradicionales argentinas con Silvano Verón y Mariana Michel, para niños y adultos en un mismo grupo.",
    match: /folclor|folklor/,
    bajada:
      "Danzas tradicionales argentinas con Silvano Verón y Mariana Michel, en un grupo que mezcla niños y adultos y recibe todos los niveles.",
    texto: {
      antes: "Bailar",
      em: "nuestras raíces.",
      parrafos: [
        "La clase de folclore de NNeatreros es la más abierta de la grilla: niños y adultos bailan en el mismo grupo y no se pide ningún nivel previo. Se bailan las danzas tradicionales argentinas en un ambiente cálido, con la idea de conectar con las raíces antes que de competir.",
        "La dan Silvano Verón y Mariana Michel, en pareja, y eso no es un detalle: buena parte del folclore se baila de a dos, y tener a los dos docentes en el salón permite mostrar cada figura completa, con sus dos roles.",
        "Hay dos encuentros por semana, de una hora y media cada uno. El segundo sirve para afirmar lo aprendido, y el grupo tiene oportunidades para bailar en eventos, que es donde el folclore termina de tener sentido: con gente alrededor.",
        "Que haya folclore en un estudio conocido por el jazz contemporáneo y la danza teatro tiene su lógica. NNeatreros trabaja en Morón desde 2007 y en 2026 llegó por primera vez a la final del Pre Cosquín, en la Plaza Próspero Molina, con «Naufragio». Las danzas tradicionales forman parte de ese recorrido, y para quien baila otros lenguajes son una escuela de ritmo, de pareja y de zapateo.",
        "Es una buena clase para compartir en familia, porque un adulto y un chico pueden anotarse juntos. Las clases son en Belgrano 129, 2° piso, Morón.",
      ],
    },
    preguntas: [
      {
        q: "¿Pueden ir juntos un adulto y un chico?",
        a: "Sí. La clase es para niños y adultos en el mismo grupo y recibe todos los niveles.",
      },
      {
        q: "¿Quiénes dan la clase?",
        a: "Silvano Verón y Mariana Michel, que dan folclore juntos para niños y adultos.",
      },
      {
        q: "¿Se baila en público?",
        a: "El grupo tiene oportunidades para bailar en eventos. Las fechas se cuentan en clase y por WhatsApp.",
      },
      PRUEBA,
    ],
    relacionadas: ["danza-clasica", "danza-contemporanea", "teatro"],
    foto: {
      src: "/img/clases/clase-ballet-folklorico-ensayo.jpg",
      alt: "Alumnas con polleras largas ensayando en el salón del estudio durante una clase de ballet folklórico",
    },
  },
  {
    slug: "danza-clasica",
    nombre: "danza clásica",
    h1: { antes: "Danza", em: "clásica" },
    title: "Clases de danza clásica infantil en Morón",
    description:
      "Danza clásica para chicos en Morón con Luciana Santa Cruz: ballet infantil en nivel inicial e intermedio, con alineación y musicalidad. En NNeatreros.",
    resumen:
      "Ballet infantil con Luciana Santa Cruz, en nivel inicial e intermedio: la base técnica que ordena el cuerpo.",
    match: /clasic|ballet/,
    bajada:
      "Ballet infantil con Luciana Santa Cruz, en dos niveles: inicial, para dar los primeros pasos, e intermedio, para afirmar la técnica.",
    texto: {
      antes: "La base que",
      em: "ordena el cuerpo.",
      parrafos: [
        "La danza clásica es la técnica sobre la que se apoyan muchas otras: enseña a pararse, a alinear el cuerpo y a escuchar la música. En NNeatreros se da para chicos, en dos niveles, y la enseña Luciana Santa Cruz.",
        "El nivel inicial son los primeros pasos de ballet: una clase para que los chicos conozcan su cuerpo jugando, sin exigencias que no corresponden a la edad. El nivel intermedio ya trabaja la base técnica con nombre propio: alineación, en dehors, que es la rotación de las piernas hacia afuera desde la cadera, y musicalidad. Todo con mucha paciencia, porque la técnica clásica se construye por repetición y a lo largo de los años.",
        "Cada nivel tiene una clase de una hora. La edad figura como «infantil» en la planilla; para saber en qué nivel entra tu hija o tu hijo, lo mejor es escribirnos y contarnos la edad y si ya tomó clases.",
        "Luciana no solo enseña: baila. Integra el elenco de «Cachivache», la obra que el estudio estrenó en México en 2026, y el dúo «Soltá». Los chicos aprenden con alguien que usa esa técnica arriba del escenario.",
        "En un estudio con tantos lenguajes, la clásica funciona como cimiento. Quien la estudia llega con otra postura y otro control al jazz contemporáneo, a la danza contemporánea o a la acrobacia. Hoy no hay un grupo de clásica para adultos en la grilla; si te interesa, avisanos por WhatsApp.",
      ],
    },
    preguntas: [
      {
        q: "¿Qué niveles hay?",
        a: "Dos, los dos infantiles: inicial, con los primeros pasos de ballet, e intermedio, que trabaja alineación, en dehors y musicalidad.",
      },
      {
        q: "¿Quién da danza clásica?",
        a: "Luciana Santa Cruz, que da danza clásica infantil e integra el elenco de «Cachivache».",
      },
      {
        q: "¿Hay clásica para adultos?",
        a: "En la grilla actual, no: los dos grupos son infantiles. Escribinos por WhatsApp y te contamos qué otras clases de técnica hay para adultos.",
      },
      PRUEBA,
    ],
    relacionadas: [
      "danza-para-ninos",
      "jazz-contemporaneo",
      "danza-contemporanea",
    ],
    foto: {
      src: "/img/clases/clase-ballet-infantil-barra.jpg",
      alt: "Niñas con mallas y pollerines rosas junto a la barra del salón, en una clase de ballet infantil",
    },
  },
  {
    slug: "jazz-contemporaneo",
    nombre: "jazz contemporáneo",
    h1: { antes: "Jazz", em: "contemporáneo" },
    title: "Clases de jazz contemporáneo en Morón",
    description:
      "Jazz contemporáneo en Morón, el lenguaje insignia de NNeatreros: grupos infantiles, preteens, teens y jóvenes y adultos con Natanael Viltes. Belgrano 129.",
    resumen:
      "El lenguaje insignia del estudio: jazz para infantiles y preteens, y jazz contemporáneo para teens, jóvenes y adultos.",
    match: /jazz/,
    bajada:
      "El lenguaje insignia del estudio, desde los grupos infantiles de jazz hasta la clase de jóvenes y adultos que da Natanael Viltes.",
    texto: {
      antes: "Que tu danza",
      em: "diga algo.",
      parrafos: [
        "Si hay un lenguaje que identifica a NNeatreros, es el jazz contemporáneo. Es el que da Natanael Viltes, codirector del estudio, y el de las obras con las que la casa se hizo conocida: con «Vibra» sus elencos fueron campeones del Mundial de Danza Tu Danza 2022, y en 2023 llegaron a la final de Got Talent Argentina.",
        "En clase, el jazz contemporáneo se trabaja en tres planos: técnica, expresión y fluidez. La técnica es la del jazz; lo contemporáneo aparece en cómo se usa el peso y en la interpretación. El objetivo no es ejecutar pasos limpios sino que la danza diga algo.",
        "El recorrido arranca temprano. Los grupos de jazz Infantil B y Preteens son la entrada: pasos, mucha energía, técnica y juego. Después viene jazz contemporáneo teens, desde los 13 años y para todos los niveles, que suma interpretación y montaje en equipo. Y la clase de jóvenes y adultos, con Natanael, es de nivel intermedio y avanzado: está pensada para quien ya tiene base.",
        "El equipo de jazz es amplio. Flor Zeballos da jazz contemporáneo para infancias y Pato Flores es maestra de jazz del estudio desde 2020. Si sos adulto y recién empezás, escribinos antes de anotarte: te orientamos sobre con qué clase conviene arrancar para llegar a la de Natanael.",
        "Los horarios de algunos grupos de jazz todavía se están confirmando; en la grilla de abajo aparecen marcados. Las clases son en Belgrano 129, 2° piso, Morón.",
      ],
    },
    preguntas: [
      {
        q: "¿Quién da jazz contemporáneo?",
        a: "La clase de jóvenes y adultos la da Natanael Viltes, codirector del estudio. En el equipo también están Flor Zeballos, en jazz contemporáneo para infancias, y Pato Flores, maestra de jazz.",
      },
      {
        q: "¿Puedo empezar de cero siendo adulto?",
        a: "La clase de jóvenes y adultos es de nivel intermedio y avanzado. Si no tenés base, escribinos por WhatsApp y te orientamos sobre por dónde empezar.",
      },
      {
        q: "¿Desde qué edad hay jazz?",
        a: "Hay grupos de jazz Infantil B y Preteens, y jazz contemporáneo teens desde los 13 años. La edad de los grupos infantiles se confirma por WhatsApp.",
      },
      PRUEBA,
    ],
    relacionadas: ["danza-contemporanea", "danza-clasica", "street-dance"],
  },
  {
    slug: "danza-contemporanea",
    nombre: "danza contemporánea",
    h1: { antes: "Danza", em: "contemporánea" },
    title: "Clases de danza contemporánea en Morón",
    description:
      "Danza contemporánea en Morón: clases con Nahuel Delgado para nivel principiante e intermedio, grupos infantiles y preteens, y danza teatro. NNeatreros.",
    resumen:
      "Piso, peso y respiración con Nahuel Delgado, grupos infantiles y preteens, e Intérpretes en Movimiento, el espacio de danza teatro.",
    match: /contempor|i\.?e\.?m\b|interpretes en movimiento|danza teatro/,
    bajada:
      "Piso, peso y respiración para encontrar tu propia forma de moverte: de los grupos infantiles a Intérpretes en Movimiento, el espacio de danza teatro.",
    texto: {
      antes: "Tu propia forma",
      em: "de moverte.",
      parrafos: [
        "La danza contemporánea parte de una pregunta distinta a la de otras técnicas: no cómo se hace el paso, sino cómo se mueve tu cuerpo. En NNeatreros se trabaja desde tres apoyos: el piso, el peso y la respiración.",
        "La clase abierta la da Nahuel Delgado, para nivel principiante e intermedio. Es el lugar para empezar si nunca hiciste contemporáneo o si venís de otra danza y querés soltar la forma: se explora el piso, se aprende a entregar y a recuperar el peso, y se busca una manera propia de moverse.",
        "Para los más chicos hay tres grupos. Contemporáneo Infantil B trabaja movimientos que cuentan historias, con cuerpos que sienten, crean y se expresan. Preteens 1 y Preteens 2 siguen esa línea, donde bailar también es imaginar, y permiten continuar explorando el movimiento a medida que crecen.",
        "En esta página también está I.E.M., Intérpretes en Movimiento, porque es el paso natural para quien quiere ir más lejos: un espacio de danza teatro para jóvenes y adultos que dicta Natividad Figueroa, codirectora del estudio. Ahí se cruzan investigación del movimiento, teatro físico y composición. No es una clase de técnica contemporánea en sentido estricto, sino el espacio de investigación del estudio, y recibe todos los niveles.",
        "NNeatreros, el estudio que en 2026 recibió el Martín Fierro de Oro de la Danza, entiende la danza así: como algo que se investiga y se lleva a escena. Las clases son en Belgrano 129, 2° piso, Morón.",
      ],
    },
    preguntas: [
      {
        q: "¿Puedo empezar sin experiencia?",
        a: "Sí. La clase de Nahuel Delgado es para nivel principiante e intermedio, e Intérpretes en Movimiento recibe todos los niveles.",
      },
      {
        q: "¿Qué es I.E.M.?",
        a: "Intérpretes en Movimiento: un espacio de danza teatro para jóvenes y adultos que dicta Natividad Figueroa, con investigación del movimiento, teatro físico y composición.",
      },
      {
        q: "¿Hay contemporáneo para chicos?",
        a: "Sí: un grupo Infantil B y dos grupos de preteens. La edad de cada uno se confirma por WhatsApp.",
      },
      PRUEBA,
    ],
    relacionadas: ["jazz-contemporaneo", "teatro", "danza-clasica"],
    foto: {
      src: "/img/clases/clase-contemporaneo-sala.jpg",
      alt: "Dos alumnas trabajando en el piso del salón frente a la pared con el logo del estudio",
    },
  },
];

/** Orden en el que se listan en el hub (el de arriba es el orden de las reglas). */
const ORDEN_HUB = [
  "jazz-contemporaneo",
  "danza-contemporanea",
  "danza-clasica",
  "folclore",
  "street-dance",
  "teatro",
  "comedia-musical",
  "acrobacia-en-telas",
  "acrobacia-en-piso",
  "danza-para-ninos",
];

export const DISCIPLINAS_HUB: Disciplina[] = ORDEN_HUB.flatMap((slug) => {
  const d = DISCIPLINAS.find((x) => x.slug === slug);
  return d ? [d] : [];
});

export const getDisciplina = (slug: string): Disciplina | undefined =>
  DISCIPLINAS.find((d) => d.slug === slug);

const sinTildes = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** A qué página pertenece una fila de la planilla, por su columna «disciplina» (o null). */
export function slugDeDisciplina(nombre: string): string | null {
  const n = sinTildes(nombre);
  return DISCIPLINAS.find((d) => d.match.test(n))?.slug ?? null;
}

/** Las clases de la planilla que le tocan a una disciplina. Cada clase va a una sola página. */
export function clasesDe(slug: string, clases: Clase[]): Clase[] {
  return clases.filter((c) => slugDeDisciplina(c.disciplina) === slug);
}
