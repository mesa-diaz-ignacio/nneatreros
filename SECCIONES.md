# Secciones de la landing

Seguimiento sección por sección. Ninguna está cerrada todavía: cuando una quede lista, tildá su casilla y anotá la fecha.

**Cómo registrar un cambio:** agregá una fila arriba de todo en la tabla de cambios de esa sección, con fecha y hora (`AAAA-MM-DD HH:MM`, hora de Argentina) y una línea que diga qué cambió.

## Resumen

| # | Sección | Ancla | Archivo | Lista |
|---|---|---|---|---|
| 0 | Header y menú | — | `components/header.tsx` | ✅ |
| 1 | Creamos para conmover (hero) | `#inicio` | `components/sections/hero.tsx` | ✅ |
| 1b | Martín Fierro de Oro de la Danza 2026 | `#oro` | `components/sections/oro.tsx` + `components/escena-oro.tsx` | ⬜ |
| 2 | Una familia que se mueve desde 2007 | `#historia` | `components/sections/historia.tsx` | ✅ |
| 3 | Clases (Formación + Horarios) | `#clases` | `components/sections/clases.tsx` | ✅ |
| 4 | NNEA Danza Teatro | `#compania` | `components/sections/compania.tsx` | ✅ |
| 4b | NNEA Danza Teatro (compañía) | `/compania-nnea` (página propia) | `app/compania-nnea/page.tsx` | ✅ |
| 4c | Cachivache | `/compania-nnea/cachivache` (página propia) | `app/compania-nnea/cachivache/page.tsx` | ✅ |
| 5 | De Morón a los grandes escenarios | `/competencias` (página propia) | `components/sections/competencias.tsx` | ✅ |
| 5b | Martín Fierro de Oro de la Danza 2026 | `/premios/martin-fierro-de-oro-2026` (página propia) | `app/premios/martin-fierro-de-oro-2026/page.tsx` | ⬜ |
| 6 | Dijeron de nosotros | — | `components/sections/prensa.tsx` | ⬜ |
| 7 | Vení a conocernos + Preguntas frecuentes | `/conocenos` (página propia) | `components/sections/contacto.tsx` | ✅ |
| 8 | Footer | — | `components/sections/footer.tsx` | ✅ |

---

## 0. Header y menú

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** logo y "NNeatreros" a la izquierda, nav con separadores "/" que marca la sección visible, CTA "Contactanos" con forma de entrada (`components/entrada.tsx`). En mobile, botón "Menú" que abre un menú a pantalla completa con la dirección y "Reservá tu clase de prueba".

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-10-25 14:35 | (sin commitear) La nav ya no parte palabras entre 1024 y 1051px (iPad Pro 12.9" vertical): `whitespace-nowrap` y gap/letra un poco menores solo en `lg`. Links de la nav, logo y Entrada `sm` llegan a 44px táctiles. |
| 2026-10-25 14:00 | (sin commitear) Sección cerrada: Header y menú aprobado. |
| 2026-10-25 | (sin commitear) La nav mezcla anclas de la home y rutas propias (`NAV` en `lib/site.ts`). "Competencias" pasa a "Competencias y eventos" y lleva a `/competencias`. Fuera de la home, las anclas apuntan a `/#seccion` y el logo a `/`. La ruta activa se resalta igual que la sección visible. |
| 2026-10-25 04:05 | (sin commitear) El CTA del header pasa de "Clase de prueba" a "Contactanos", con mensaje de WhatsApp de consulta general. El menú mobile sigue con "Reservá tu clase de prueba". |
| 2026-10-25 04:03 | (sin commitear) Rediseño: tipografía condensada de afiche (Sofia Sans Extra Condensed), logo, separadores "/", resaltado de la sección activa, CTA como entrada de teatro y menú mobile con "Menú" en texto. |

---

## 1. Creamos para conmover (hero)

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** video de fondo a pantalla completa (posters distintos para desktop y mobile), titular "Creamos para conmover.", la línea "Danza, teatro y acrobacia en Morón, desde 2007." y la entrada "Contactanos" por WhatsApp.

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 21:17 | LCP mobile: el CSS va inline en el HTML (`experimental.inlineCss` en `next.config.ts`; se ahorra el pedido que bloqueaba el primer pintado) y el video se monta recién después de `load`, con el navegador libre (`components/hero-video.tsx`), para que no le dispute la red a las fuentes ni a las imágenes. Lighthouse mobile en build local: LCP de 1,7 s a 0,9 s, CLS 0, TBT 20–40 ms. El elemento LCP sigue siendo el párrafo del hero: el póster no cuenta como candidato porque ocupa todo el viewport (Chrome lo excluye, con telón o sin él), así que arrancar el telón desde `inset(0 8%)` no movía el LCP y no se tocó. El hero se ve igual. |
| 2026-12-13 15:58 | Arriba del titular, un link «Martín Fierro de Oro de la Danza 2026 ↓» (kicker dorado, entra con la animación de líneas) que baja a `#oro`. |
| 2026-12-13 15:55 | Metadatos del sitio (`SITE.description` en `lib/site.ts`, la usan el `<meta name="description">`, Open Graph, Twitter y el JSON-LD de la home): se acorta a 152 caracteres y suma el Martín Fierro de Oro de la Danza 2026 («Estudio de danza, teatro y acrobacia en Morón, ganador del Martín Fierro de Oro de la Danza 2026. Clases para chicos, adolescentes y adultos desde 2007.»). En `app/layout.tsx` se agrega la palabra clave «Martín Fierro de la Danza». |
| 2026-10-25 14:35 | (sin commitear) El corte del video vertical/horizontal pasa a `(orientation: portrait)` (en 1024×1366 caía en el borde según la barra de Safari). Sin botón de pausa. |
| 2026-10-25 14:00 | (sin commitear) Sección cerrada: Hero aprobado. |
| 2026-10-25 04:05 | (sin commitear) La entrada pasa de "Clase de prueba" a "Contactanos", con mensaje de WhatsApp de consulta general. |
| 2026-10-25 04:03 | (sin commitear) Se simplifica: se sacan los logros (Danza Tu Danza, Got Talent, World of Dance) y el CTA con flecha; queda el titular animado línea por línea, una sola línea de texto y la entrada "Clase de prueba". |

---

## 1b. Martín Fierro de Oro de la Danza 2026

- [ ] **Lista** (fecha: )

**Contenido:** escena oscura que cierra la home, después de «En los medios» y antes del footer; sin fichas: el rótulo (h2), un cañón de luz, dos filas de afiche que corren en sentidos opuestos («Martín Fierro de Oro» / «De la danza argentina · Desde Morón») y la estatuilla en 3D (`components/estatuilla-oro.tsx` + `components/estatuilla-3d.tsx`), que sube desde la oscuridad hacia la luz y da una vuelta hasta quedar de frente. La foto recortada (`public/img/oro/estatuilla.png`, con la placa retocada a «EDICIÓN 2026») se ve mientras carga el 3D y queda de reemplazo sin WebGL o con movimiento reducido. Abajo del escenario, centrado, el link «La historia del Oro» a `/premios/martin-fierro-de-oro-2026`. En desktop apaisado la escena queda fija durante 220svh; en mobile, iPad vertical e iPad Pro vertical va en flujo. Referencia: landonorris.com (filas de texto con el scroll).

**Pendiente:**
- Probar la estatuilla 3D en iPhone y iPad reales (se verificó en Chrome de escritorio, con marcos de 390×844, 820×1180, 1180×820 y 1440×900).

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 22:25 | Pedido del cliente: la escena pasa al final de la home, después de «En los medios» y antes del footer (antes iba después del hero). El link del hero sigue llevando a `#oro`. |
| 2026-12-13 21:40 | La luz de la escena ya no tiene cortes rectos (lo marcó el cliente en mobile y desktop): `.oro-luz` arranca 7rem por encima del escenario, detrás del rótulo (que pasa a `relative z-10`), y se funde con una máscara vertical; el foco baja al 20 % y el reflejo del piso sube al 93 % para que no lo corte el borde de abajo. |
| 2026-12-13 21:11 | Pedido del cliente: se sacan las cuatro fichas («Cuatro estatuillas», «Abrimos la gala», «El Oro», «Casi veinte años») con su lógica (`data-umbral` / `data-on` en `components/escena-oro.tsx`) y su CSS. La escena fija baja de 260svh a 220svh (el giro sigue repartido entre 0,04 y 0,86 del recorrido, con un tramo corto de frente al final). Abajo del escenario se suma el link «La historia del Oro» → `/premios/martin-fierro-de-oro-2026` (`next/link`, kicker dorado con flecha y `min-h-11`, como el link del hero): entra dentro de la escena fija y, en flujo, cierra la sección sin dejar hueco. |
| 2026-12-13 21:08 | La estatuilla pasa a ser el modelo 3D (`components/estatuilla-oro.tsx` monta `Estatuilla3D`; three va en un chunk aparte que se baja cuando la escena se acerca). La foto recortada se ve hasta el primer cuadro del 3D y se cruza con un fundido de 0,7 s; queda como reemplazo sin WebGL, si el 3D falla o con movimiento reducido. La sombra y el brillo con máscara van solo con la foto. El giro sigue `--p`: de -35° a una vuelta completa, de frente desde 0,86 con la escena fija y desde 0,52 en flujo (antes 0,64: llegaba de frente cuando ya salía de la pantalla). El lienzo ya no corre en bucle: dibuja solo a la vista, con la pestaña visible y mientras cambia `--p` o el puntero; densidad de píxeles con tope 2 (1,5 en táctiles). Medido en Chrome de escritorio: 60 fps en el recorrido de la escena. |
| 2026-12-13 16:47 | Arreglos del QA en dispositivos: el ancla `#oro` (link del hero) llega sin el corrimiento del header (`data-ancla-plena`, lo respeta `components/smooth-scroll.tsx`); la escena fija pasa de 320svh a 260svh, las fichas se encienden antes (0,2 / 0,32 / 0,44 / 0,56) y el escenario deja más aire abajo (`pb-14`) para que no corte el brillo del piso; el brillo que cruza la estatuilla pasa a `overlay` (con `soft-light` no se veía); el recorte de la estatuilla pierde el reflejo rojo de la alfombra en la laca de la base; el rótulo con `text-balance`; en la grilla, la segunda ficha de cada fila entra 80 ms después; con la escena fija en iPad horizontal, título de ficha en `text-xl`. |
| 2026-12-13 16:07 | Arreglos de la code review: se fija solo en apaisado, vuelve al inicio de la escena si cambia el modo a mitad del recorrido, fichas de abajo ancladas desde abajo, cálculo solo con la escena cerca de la pantalla, brillo con transform, tilde de «MARTÍN» sin recorte. |
| 2026-12-13 16:00 | Se saca el bloque de cierre («El Oro se quedó en Morón.», links, cita y Entrada); el rótulo pasa a ser el h2. |
| 2026-12-13 15:58 | Sección nueva. |

---

## 2. Una familia que se mueve desde 2007

- [x] **Lista** (fecha: 2026-10-25)
- [x] **Nuestra historia (intro): lista** (fecha: 2026-10-25). `components/album.tsx`: titular y texto centrados con ocho fotos de 2017 a 2026 flotando alrededor (parallax en desktop, tira horizontal en mobile). No tocar sin consultar.
- [x] **El camino (línea de tiempo): lista** (fecha: 2026-10-25). `components/capitulos.tsx`: 2007 a 2026, recorrido horizontal con el scroll y barra de progreso en desktop, grilla en mobile. No tocar sin consultar.
- [x] **Dirección: lista** (fecha: 2026-10-25). `components/direccion.tsx`: kicker y «Natividad & Natanael» en grande, foto de los dos a la izquierda con el alto de la columna de fichas y cañón de luz al pasar por cada ficha. No tocar sin consultar.

**Contenido:**
- Intro (`components/album.tsx`): "Nuestra historia", titular y texto centrados con ocho fotos de 2017 a 2026 flotando alrededor (parallax en desktop, tira horizontal en mobile).
- Línea de tiempo (`components/capitulos.tsx`): 2007, 2018, 2020, 2022, 2023, 2024, 2025 («Cuatro Martín Fierro») y 2026 («De México al Oro»). En desktop se recorre en horizontal con el scroll; en mobile es una grilla.
- Dirección (`components/direccion.tsx`): los docentes con rol "Dirección" de la planilla, con la foto de los dos, retrato, disciplinas, bio e Instagram.

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 16:47 | Línea de tiempo sin años repetidos (lo marcó el QA): «2025 / Cuatro Martín Fierro» (los cuatro ensambles premiados y la sede La Plata del Pre Cosquín) y un solo 2026, «De México al Oro» (estreno de «Cachivache» en Playa del Carmen, temporada en El Cubo y el Oro de APTRA). Reemplaza a «NNEA sale al mundo» y «Oro en Morón». |
| 2026-12-13 15:55 | Línea de tiempo: se suma un último capítulo, «2026 / Oro en Morón»: «En diciembre, APTRA nos entrega el Martín Fierro de Oro de la Danza, un año después de ganar cuatro estatuillas con nuestros ensambles.». Como 2026 queda repetido, la `key` de cada capítulo pasa a ser año + título. Con ocho capítulos la grilla de `lg` cierra en dos filas de cuatro y el recorrido horizontal se sigue midiendo hasta el último. |
| 2026-10-25 15:00 | (sin commitear) Álbum: se suma Got Talent Argentina 2023 (`public/img/historia/got-talent-2023-sillas.jpg`, recorte del poster del video sin zócalos ni logos) como la polaroid más grande, abajo a la izquierda en desktop; en la tira de mobile va después de Dance World Cup. Para no dejar hueco a la derecha, Cosquín cierra el arco de arriba en la esquina derecha y Compañía NNEA baja a la derecha, más grande, espejando a Got Talent. |
| 2026-10-25 14:35 | (sin commitear) Línea de tiempo: el modo horizontal lo prende el JS (sin JS queda la grilla completa), `overflow-clip`, aire simétrico abajo, al rotar a mitad del recorrido vuelve al inicio del bloque. Álbum: ninguna polaroid pasa el borde en 1024 y `sizes` por foto. |
| 2026-10-25 14:08 | (sin commitear) Sección cerrada: intro, línea de tiempo y Dirección aprobadas. |
| 2026-10-25 13:55 | (sin commitear) «Dirección» aprobada. |
| 2026-10-25 13:40 | (sin commitear) Dirección rehecha desde cero (`components/direccion.tsx`, refs de Pinterest: páginas «Founders» y créditos de programa con filetes): kicker «Dirección», «Natividad & Natanael» en serif gigante, foto de los dos (1080px) a la izquierda y a la derecha la frase de fundación más dos fichas compactas con retrato chico en blanco y negro. En desktop la foto toma el alto de la columna derecha, así no queda nada por debajo. Al pasar por una ficha, un cañón de luz marca a esa persona en la foto (CSS con `:has`, posiciones en `FOCO_DIRECTORES` de `lib/images.ts`). |
| 2026-10-25 13:26 | (sin commitear) «Nuestra historia» (intro con el álbum) aprobada. |
| 2026-10-25 13:25 | (sin commitear) «El camino» (línea de tiempo) aprobada. |
| 2026-10-25 | (sin commitear) Rediseño de Dirección (refs de Pinterest: fichas de equipo editoriales): titular «Natividad & Natanael» con el ampersand en dorado y una línea sobre la fundación; dos fichas en escalón (la segunda baja), foto grande con muescas que se descubre de abajo hacia arriba como telón, virada a sepia y con color en hover; número, nombre en serif, disciplinas separadas por «·», bio e Instagram. La foto tiene tope de 384px porque las de la planilla vienen a 420px. |
| 2026-10-25 | (sin commitear) Se saca el bloque "Equipo docente" ("Quienes te acompañan en cada clase"); en Historia solo queda Dirección. |
| 2026-10-25 | (sin commitear) Se saca el panel con la cita de Natividad Figueroa debajo de la intro. |
| 2026-10-25 04:29 | (sin commitear) Rediseño de la intro, inspirado en tinnto.ai: titular centrado con un álbum de siete fotos (2017–2026) flotando alrededor y la cita de Natividad en un panel destacado. Se sacan la foto grande con la chica encimada y la columna de texto al costado. |
| 2026-10-25 04:03 | (sin commitear) La línea de tiempo pasa a ser un componente aparte (`Capitulos`), con recorrido horizontal al hacer scroll en desktop. |

---

## 3. Clases (antes "Hay un lugar para vos, tengas la edad que tengas")

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:**
- Formación (`#formacion`): kicker "Formación", título "El camino es el proceso." (es el h2 de la sección) y cinco cards que se apilan al scrollear (`components/cards-apiladas.tsx`): Preludio, Residencia anual, UPA, IEM y Profesorado de Danza Jazz. El Preludio tiene CTA por WhatsApp.
- Horarios (`#horarios`): grilla semanal que sale de la pestaña Clases de la planilla, con botón "Probar" en cada clase. Filtros: «¿Para quién?» como control segmentado en vidrio (`components/segmented.tsx`) y «Disciplina» como desplegable propio (`components/desplegable.tsx`).

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 16:29 | SEO (Ola 1, `research/seo/auditoria.md` 1.2 y 1.10): la grilla de Horarios pinta todos los días en el HTML; el día elegido se ve y los demás quedan con `hidden` (antes solo existía el día activo y Google veía 7 de las 32 clases). Mismo aspecto y mismos controles; la entrada escalonada de las filas sigue solo en el día visible. Cada «Contactanos» de la grilla lleva `data-disciplina`, `data-grupo` y `data-dia`, que viajan en el evento `contactar` de GA4 (`Entrada` ahora reenvía los `data-*`). |
| 2026-10-25 14:35 | (sin commitear) Revisión tablet: desplegable cierra con `pointerdown` afuera (iOS no dispara click en zonas no interactivas) y al rotar; segmentado y desplegable con 44px táctiles en `pointer-coarse`; fade en el borde del segmentado si desborda; cards de Formación con `min-h`; link de Preludio a 44px. |
| 2026-10-25 13:50 | (sin commitear) En la grilla, el botón «Probar» de cada clase pasa a ser la entrada «Contactanos» de la navbar (`Entrada` sm, tono café), con el mismo mensaje de WhatsApp por clase. En mobile baja debajo del nombre de la clase. |
| 2026-10-25 13:17 | (sin commitear) Sección cerrada: Formación y Horarios aprobadas. |
| 2026-10-25 13:10 | (sin commitear) El `<select>` nativo de «Disciplina» pasa a un desplegable propio en vidrio (`components/desplegable.tsx`): combobox accesible con teclado (flechas, Enter, Esc, Home/End, salto por letra), ✓ en la opción elegida y nombres largos que bajan de renglón. Ancho fijo (`lg:w-72`) para que no cambie de tamaño al filtrar por grupo, y los dos filtros alineados abajo. |
| 2026-10-25 12:50 | (sin commitear) Los chips de «¿Para quién?» pasan a un control segmentado estilo Apple en vidrio (`components/segmented.tsx`): riel translúcido con desenfoque y pastilla que se desliza a la opción elegida. El mismo componente, en tono oscuro, reemplaza los chips de la trayectoria en `components/timeline.tsx`. |
| 2026-10-25 | (sin commitear) Rediseño de Horarios como programa de mano: los días pasan de pastilla segmentada a palabras de afiche grandes con el conteo volado y un subrayado caramelo que se desliza al día elegido (abreviados hasta `xl`); las filas llevan la hora de inicio grande en afiche caramelo con «hasta HH:MM» abajo, la disciplina en serif y entran escalonadas en cada cambio de día o filtro. |
| 2026-10-25 05:41 | (sin commitear) Se elimina la cabecera "Hay un lugar para vos, tengas la edad que tengas." con su bajada y los chips de disciplinas (ver "Eliminado" abajo). La sección arranca directo en Formación y el ancla `#clases` sigue igual. |
| 2026-10-25 05:30 | (sin commitear) Formación pasa de grilla de tarjetas + foto a cards apiladas al scrollear, con la lógica de tinnto.ai: cada card `sticky` 50px más abajo que la anterior y las de atrás se achican 3% por card encima. Cada card tiene su foto (`IMG.formacion` en `lib/images.ts`). |

**Eliminado (2026-10-25), por si se quiere recuperar:**

- Kicker: "Clases"
- Título: "Hay un lugar para vos, *tengas la edad que tengas.*" (la segunda parte en caramelo)
- Bajada: "Desde los 3 años hasta adultos, para quienes recién empiezan y para quienes se preparan para competir o audicionar. Elegí tu grupo, encontrá el horario y escribinos para probar una clase."
- Chips de disciplinas (13): Jazz contemporáneo · Contemporáneo · Clásico · Técnicas mixtas y acrobacia · Acrobacia en telas · Ritmos urbanos · Folclore · Teatro físico · Teatro kids y adultos · Comedia musical · Investigación del movimiento · Canto · Flex y fuerza
- Foto de Formación que acompañaba las tarjetas: `public/img/formacion/formacion-entrenamiento-previo.jpg` (sigue en `public/`, sin uso).

---

## 4. NNEA Danza Teatro

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** kicker «La compañía» y título «NNEA Danza Teatro», tarjetas de las obras Cachivache (grande, con cita), Vestigio y Cuerpos, bloque "Próximas funciones" (eventos futuros con categoría `obra` de la planilla) y "¿Querés ser parte?" con el CTA «Contactanos».

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 16:29 | SEO (Ola 1, 1.10): el link de una función lleva `data-entradas` (la obra) cuando su texto es «Entradas» (o viene vacío), para el evento `click_entradas` de GA4. Los links a notas o posteos no cuentan como entradas. |
| 2026-10-25 14:35 | (sin commitear) Revisión tablet: link «Entradas» a 44px táctiles; una temporada de exactamente un año ya no se muestra como un solo día. |
| 2026-10-25 13:40 | (sin commitear) Sección cerrada. |
| 2026-10-25 13:32 | (sin commitear) Se saca la columna derecha de la cabecera: el texto «Más que una compañía, NNEA es un espacio de investigación, creación y formación. Nació dentro del estudio y hoy lleva sus obras a teatros de Buenos Aires y de México.» y el link de Instagram @nnea.danzateatro. Queda solo kicker + título. |

---

## 5. De Morón a los grandes escenarios

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** página propia en `/competencias` (`app/competencias/page.tsx`), ya no está en la home. Titular, palmarés (eventos con resultado) y la línea de tiempo con los eventos pasados. Todo sale de la pestaña Eventos de la planilla.

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 17:50 | La fila «Martín Fierro de Oro de la Danza 2026» enlaza a la página propia `/premios/martin-fierro-de-oro-2026` («La historia del Oro», columna link de la planilla). Los links al propio sitio (`SITE.url`) abren en la misma pestaña y sin `rel`; los externos siguen igual. |
| 2026-12-13 16:29 | SEO (Ola 1, 1.4 y 1.5): title «Premios y trayectoria: Martín Fierro de Oro 2026 · NNeatreros» y description nueva (Oro 2026, cuatro Martín Fierro 2025, Got Talent, Pre Cosquín, Danza Tu Danza). Open Graph completo con `pageMeta()` de `lib/seo.ts`: ya no pierde imagen, sitio, locale ni tipo al compartir. |
| 2026-12-13 15:55 | Fotos listas para la pestaña Eventos de la planilla (ya cargadas en la planilla y en el seed): `public/img/eventos/martin-fierro-oro-2026.jpg` (la estatuilla en la alfombra roja, 1080×1350) y `public/img/eventos/apertura-martin-fierro-2026.jpg` (la apertura de la gala del 06/12, 360×640: el original de Instagram no viene más grande). Origen y crédito (@nneatreros_estudio) en `data/media-credits.json`. |
| 2026-10-25 14:35 | (sin commitear) Revisión tablet: bloque «Próximamente» con los eventos que vienen y no son obras; Palmarés solo con resultados confirmados; Trayectoria se oculta si no hay eventos pasados; «Ver menos» con Lenis y «Ver más» a 44px. |
| 2026-10-25 14:05 | (sin commitear) Sección cerrada: Competencias y eventos aprobada. |
| 2026-10-25 12:50 | (sin commitear) Los chips de categoría de la trayectoria pasan al control segmentado en vidrio (`components/segmented.tsx`, tono oscuro), igual que en Horarios. |
| 2026-10-25 | (sin commitear) Rediseño con referencias de Pinterest: apertura como afiche de temporada (solo el titular gigante; se probaron y se sacaron el "07/26" en contorno, la bajada, tres cifras y "Lo que viene" con entradas troqueladas); muro de "Palmarés" con los eventos que tienen resultado; y la trayectoria pasa de tarjetas a filas de programa, con la foto chica al costado. |
| 2026-10-25 | (sin commitear) Sale de la home y pasa a ser la página `/competencias`, con su propio title y description, y entra en el sitemap. El título pasa a ser el `h1` de la página y gana padding arriba para el header fijo. |

---

## 6. Dijeron de nosotros

- [ ] **Lista** (fecha: —)
- [x] **En los medios: lista** (fecha: 2026-10-25). Cinta de medios que avanza con el scroll + índice numerado con la foto que sigue al cursor. No tocar sin consultar.

**Contenido:** bloque del jurado sobre fondo oscuro: las tres citas de Got Talent Argentina (Flor Peña, Emir Abdul, La Joaqui) en letra de afiche, lado a lado como las frases de la crítica en un afiche de teatro, y debajo el video de la audición (`components/video-youtube.tsx`: poster local con muescas, el iframe de YouTube se carga recién al tocar play) con «Finalistas 2023» y «Ver en YouTube». Después, "En los medios" en una sección clara aparte, con diez notas de prensa (2023 a 2026) en índice con foto (`components/indice-prensa.tsx`). Los textos están fijos en el código, no en la planilla.

**Pendiente:**
- Las tres notas de Got Talent usan fotos del elenco de 2022–2023 (no hay fotos del programa). Reemplazarlas si aparecen.

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 16:29 | SEO (Ola 1, 1.12): «Lo que salió en la prensa.» pasa de `h3` a `h2` (abre su propia sección). Mismas clases, se ve igual. |
| 2026-12-13 15:55 | «En los medios» suma tres notas arriba de todo: El1 («Martín Fierro de Danza 2026: una escuela de Morón obtuvo el oro», diciembre 2026), Viví el Oeste («El Martín Fierro de Oro de Danza fue para una escuela de Morón: “Estamos muy felices”», diciembre 2026) y Vive Click («Últimas dos funciones de Cachivache: quince artistas, cero palabras y un final que nadie olvida», octubre 2026). La cinta suma «Viví el Oeste» y el resumen pasa a «10 notas · 2023–2026». Fotos nuevas en `public/img/prensa/` (Naty y Nata con la estatuilla y en la alfombra roja, de @nneatreros_estudio; el elenco de Cachivache en El Cubo, de @alecarmonafoto), registradas en `data/media-manifest.json`. |
| 2026-10-25 14:35 | (sin commitear) Revisión tablet: la cinta va al ritmo del dedo en iPad horizontal (`pointer: fine` para el modo rápido); la foto sigue al cursor también al scrollear; nunca se apagan filas sin foto; citas del jurado a 3 columnas desde `md` sin partir palabras; «Ver en YouTube» a 44px; resumen «1 nota · 2026». |
| 2026-10-25 14:30 | (sin commitear) El bloque del jurado se rehace como afiche con críticas: se sacan el titular «Lo que nos dijo el jurado.», la numeración 01/03 y el efecto de palabras que se encienden (se borra `components/citas-foco.tsx` y sus estilos). Las tres citas pasan a letra de afiche en tres columnas, con los nombres alineados abajo, y se suma el video de la audición de Got Talent 2023 (poster en `public/img/prensa/got-talent-2023.jpg`, con muescas y play en vidrio). |
| 2026-10-25 | Se da por terminado el bloque «En los medios» (cinta + índice con foto). Falta cerrar el del jurado. |
| 2026-10-25 | (sin commitear) Rediseño en dos bloques. «Lo que nos dijo el jurado» pasa a fondo `cafe-hondo`: las tres citas gigantes en serif itálica, numeradas 01/03, y la que cruza el centro de la pantalla se enciende palabra por palabra con un halo dorado (las demás quedan en penumbra; con «reducir movimiento» todas encendidas). «En los medios» pasa a sección propia en papel: cinta de afiche con los nombres de los medios que avanza con el scroll, titular «Lo que salió en la prensa.» y un índice numerado; en desktop la foto de la nota sigue al cursor y las otras filas se apagan, en mobile cada fila lleva su miniatura. |
| 2026-10-25 05:14 | (sin commitear) Rediseño de las citas: cabecera con titular «Lo que nos dijo el jurado.» y bajada con el contexto de Got Talent (deja de repetirse en cada cita); las tres citas en escalera con la comilla colgada en el margen y una raya caramelo antes del nombre. |

---

## 7. Vení a conocernos + Preguntas frecuentes

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** dirección con link a Google Maps, WhatsApp, Instagram, CTA "Reservá tu clase de prueba" y mapa embebido. Debajo, "Antes de tu primera clase" (`#preguntas`), con siete preguntas desplegables que también se publican como FAQ para Google.

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 16:29 | SEO (Ola 1, 1.4 y 1.5): title «Dónde estamos: Belgrano 129, Morón · NNeatreros» y description «Belgrano 129, 2° piso, Morón centro. Clases de baile, danza, teatro y acrobacia para todas las edades…». Open Graph completo con `pageMeta()` de `lib/seo.ts`. |
| 2026-12-13 15:55 | La sede pasa a «Belgrano 129, 2° piso» (antes 3° piso; así figura en la bio de Instagram y en el post de Ingreso 2027). El cambio es en `SITE.address.floor` (`lib/site.ts`) y se ve acá, en el menú mobile, en el footer, en la description de `/conocenos` y en el JSON-LD de la home. |
| 2026-10-25 14:35 | (sin commitear) Revisión tablet: Dirección a color en táctil y el toque enciende la luz; foto cuadrada y sticky en `lg` (la luz cae sobre Natividad); Instagram a 44px; el crédito «@nneatreros_estudio» entra en una línea en 1024–1100. |
| 2026-10-25 14:05 | (sin commitear) Sección cerrada: Conocenos aprobada. |
| 2026-10-25 | (sin commitear) El mapa pasa a la apertura, a la derecha de los créditos (ya no es una franja aparte), y la entrada "Reservá tu clase de prueba" se reemplaza por la misma "Contactanos" del header, en tamaño grande. |
| 2026-10-25 | (sin commitear) Sale de la home y pasa a ser la página `/conocenos` (`app/conocenos/page.tsx`), con el JSON-LD del FAQ. Rediseño con referencias de Pinterest: apertura oscura con titular de afiche y los datos como créditos de programa (Dónde, Escribinos, El estudio, La compañía) más la entrada "Reservá tu clase de prueba"; mapa a lo ancho virado a sepia con la dirección en un sello; preguntas numeradas en serif con "Abrir/Cerrar" y una foto del salón al costado. |
| 2026-10-25 | (sin commitear) El kicker pasa de "Contacto" a "Conocenos", y el item de la nav también. El ancla sigue siendo `#contacto`. |

---

## 8. Footer

- [x] **Lista** (fecha: 2026-10-25)

**Contenido:** "NNeatreros" grande, una línea sobre el estudio y la dirección, la nav, la dirección, WhatsApp, los dos Instagram, el copyright y los créditos de fotografía.

**Pendiente:**
-

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-10-25 14:06 | (sin commitear) Sección cerrada: Footer aprobado. |

---

## Todo el sitio (metadatos, SEO y medición)

Lo que no es de una sección: `app/layout.tsx`, `lib/seo.ts`, `app/not-found.tsx`, `app/sitemap.ts`, `app/manifest.ts` y la medición de `components/aviso-cookies.tsx`.

**Cambios:**

| Fecha y hora | Cambio |
|---|---|
| 2026-12-13 22:55 | Pedido del cliente: el aviso de cookies es más largo y más bajo. Desde `sm` es una franja de hasta 46rem (texto a la izquierda, botones de 15rem a la derecha; ~736×118 px contra ~384×200 antes). En mobile sigue apilado a todo el ancho. |
| 2026-12-13 22:40 | Pedido del cliente: «Avisarme de audiciones» (Compañía) y «Consultar horarios» (grilla sin clases para un filtro) pasan a «Contactanos», como todo CTA de WhatsApp. En el álbum de Historia, la polaroid de 2017 entra entera en desktop (`left` de -1,5 % a 1,5 %; la de 2018 de 15 % a 16 % para no taparla). |
| 2026-12-13 22:10 | QA de las páginas nuevas: el menú lleva a `/clases` y `/compania-nnea` fuera de la home y las resalta (`NAV.pagina`); los links de la planilla al propio sitio abren en la misma pestaña también en la línea de tiempo (`propsDeLink`); `NODO_ESTUDIO` en el JSON-LD de cada página interna; `instant = false` en `/clases/[disciplina]`; titulares con `text-balance`; objetivos táctiles de 44 px (rótulo de Cachivache, Palmarés, Preludio); «Cada clase en detalle» con mayúscula inicial y rótulo caramelo; el link «La historia del Oro» queda por encima de la estatuilla; sin filtro de edades cuando la disciplina no tiene grupos; descriptions de la home y `/competencias` a ≤156 caracteres; `/lab/estatuilla` solo en desarrollo. |
| 2026-12-13 18:30 | Páginas de la compañía: `/compania-nnea` (apertura con ficha, las tres obras, cronología «De Ovejas Negras a NNEA», próximas funciones con la convocatoria y «Contactanos»; JSON-LD `DanceGroup` `#compania`, `Person` y `TheaterEvent` de las funciones que vienen) y `/compania-nnea/cachivache` (ficha, galería con citas, funciones y cuatro notas; `CreativeWork` con `review` de prensa y los `TheaterEvent` de México y El Cubo). `lib/funciones.ts`, `components/lista-funciones.tsx` (lista de funciones de la home extraída sin cambios) y `components/cronologia.tsx`. En el sitemap; la sección Compañía de la home enlaza con «Conocé la compañía y sus obras» y el `DanceGroup` de la home apunta a `/compania-nnea`. Faltan: elenco confirmado, ficha técnica, hora y link de entradas de las funciones. |
| 2026-12-13 18:10 | Páginas de clases: `/clases` (hub con lista de disciplinas, grilla completa y JSON-LD `ItemList`) y diez `/clases/[disciplina]` desde `lib/disciplinas.ts` (jazz contemporáneo, danza contemporánea, clásica, folclore, street dance, teatro, comedia musical, telas, acrobacia en piso y danza para niños): texto propio de ~230 palabras, ficha de apertura y preguntas armadas desde la planilla, grilla filtrada (`Horarios` con `sinDisciplina`), relacionadas (`components/filas-enlace.tsx`), Entrada «Contactanos» y JSON-LD `Service` + `BreadcrumbList`. En el sitemap; la sección Clases de la home suma «Cada clase en detalle» con links a cada página. Faltan en la planilla: docentes de telas, comedia musical y propuestas infantiles, y rangos de edad de Kids, Teens y Preteens. |
| 2026-12-13 17:40 | Página propia `/premios/martin-fierro-de-oro-2026`, la URL del premio para que enlacen los medios: apertura oscura (kicker «APTRA / 2026», h1 «Martín Fierro *de Oro* de la Danza 2026», ficha y foto de la estatuilla) → «Dos noches, *un Oro.*» (papel: 6/12 en Goldencenter, 7/12 en el Palacio Libertad, cita de Viltes en Viví el Oeste) → «Antes del Oro, *cuatro estatuillas.*» (crema, link a `/competencias`) → «Lo que dijo *la prensa.*» (El1 y Viví el Oeste, Entrada «Contactanos»). `opengraph-image.jpg` propio, JSON-LD `Article` + `BreadcrumbList`, en el sitemap con prioridad 0,9. Falta (sin fuente): obra premiada, categorías 2026, jurado y video de la gala. |
| 2026-12-13 16:47 | JSON-LD de la home (`app/page.tsx`) en un solo `@graph`: el estudio pasa de `DanceSchool` (no existe en schema.org) a `["LocalBusiness","EducationalOrganization"]` con `geo`, `hasMap`, horario por día y `hasOfferCatalog` calculados de la planilla, `award` y `areaServed`; la compañía NNEA como `DanceGroup` (`subOrganization`/`parentOrganization`); la dirección como `Person` enlazada desde la planilla de docentes. Eventos: solo obras, muestras y shows con fecha, confirmados y con lugar, con `@id`, imagen y `PostalAddress`. Base: `research/seo/competencia.md` y `research/seo/auditoria.md` §6. |
| 2026-12-13 16:47 | `SITE.description` suma «baile» (se busca unas 7 veces más que «danza»): «…Clases de baile, telas y teatro para chicos, adolescentes y adultos desde 2007.». |
| 2026-12-13 16:29 | SEO, Ola 1 de `research/seo/auditoria.md`. **1.4** Base de Open Graph compartida en `lib/seo.ts` (`OG_BASE`, `OG_IMAGE` y `pageMeta()`); el layout ya no fija `twitter.title`/`description`: X los toma del Open Graph de cada página. **1.7** `app/not-found.tsx`: 404 en castellano con la apertura oscura de las páginas propias (kicker «Error 404», «Esta página *no existe.*»), «Contactanos» y links a Clases y horarios, Premios y trayectoria y Cómo llegar; `noindex, follow` y sin canonical a la home. **1.8** `robots.googleBot` con `max-image-preview:large`, `max-snippet:-1` y `max-video-preview:-1`. **1.9** Sitemap con `lastModified` (la fecha más nueva entre el último evento pasado de la planilla y `ACTUALIZADO` de `app/sitemap.ts`, que hay que subir a mano en cambios de texto importantes) e `images` (fotos de cada página). **1.10** GA4: `ClicsContacto` pasa a `MedicionClics` y, además de `contactar` (ahora con `disciplina`, `grupo` y `dia` desde la grilla), manda `click_mapa`, `click_instagram` (`destino`) y `click_entradas` (`obra`, `destino`); todo pasa por `track`, así que respeta el Consent Mode. **1.12** `app/manifest.ts` (`/manifest.webmanifest`). **1.11** Fraunces sin cambios: se usan los tres ejes (SOFT y WONK en `.display`, opsz por el tamaño óptico automático) y las dos variantes (italic en citas y en el «&» de Dirección). |

---

## Botón flotante de WhatsApp (eliminado)

Se sacó el 2026-10-25 (sin commitear): borrado `components/whatsapp-float.tsx` y su uso en `components/page-shell.tsx`. WhatsApp sigue en la entrada "Contactanos" del header, el hero, la grilla de horarios y `/conocenos`.
