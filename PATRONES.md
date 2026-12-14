# Patrones visuales de la landing

La referencia para cualquier cambio de diseño. Si algo de la landing no cumple con esto, o se arregla el componente o se cambia este documento; no conviven dos maneras de hacer lo mismo.

**La idea en una línea:** un programa de teatro impreso. Papel cálido con grano, tipografía editorial para contar y tipografía de afiche para llamar, fotos de escena grandes y una entrada de teatro como botón.

---

## 1. Color

Tokens en `app/globals.css` (`:root` + `@theme`). No se usan hex sueltos en los componentes.

| Token | Uso |
|---|---|
| `papel` | Fondo base (Historia, Compañía, Prensa) y tarjetas sobre crema |
| `crema` | Fondo alterno (Clases, Contacto) |
| `arena` | Relleno de vacíos: foto que no cargó, avatar con iniciales, etiquetas chicas |
| `tinta` | Texto principal sobre claro |
| `tinta-suave` | Texto secundario sobre claro (párrafos largos, pies, metadatos) |
| `caramelo` | Acento sobre claro: kickers, *énfasis* del titular, links, foco |
| `dorado` | Acento sobre oscuro. Sobre claro solo decorativo y grande (comillas de cita, filetes), nunca texto chico |
| `cafe` | Paneles oscuros dentro de una sección clara, botón sobre claro |
| `cafe-hondo` | Fondo de las secciones oscuras (Hero, Competencias, Footer) y degradés sobre foto |

**Texto sobre oscuro:** `text-papel` para lo principal, `text-papel/85` párrafos, `text-papel/70` metadatos. Bordes: `cafe/15` sobre claro, `papel/15` sobre oscuro.

**Ritmo de fondos:** las secciones alternan para que se note el corte sin líneas: Hero (oscuro) → Historia (papel) → Clases (crema) → Compañía (papel) → Jurado (oscuro, `cafe-hondo`) → En los medios (papel) → Martín Fierro de Oro (oscuro, `cafe-hondo`: cierra la home y sigue en el footer sin corte) → Footer (oscuro, `cafe-hondo`). Las páginas propias abren en `cafe-hondo` (el header arranca transparente con texto claro): `/competencias` es toda oscura; `/conocenos` abre oscura y sigue Mapa (crema) → Preguntas (papel) → Footer (oscuro). Toda sección clara lleva `.grain`. Las oscuras con mucho plano también.

## 2. Tipografía

Tres voces, cada una con su trabajo. No se mezclan los trabajos.

| Voz | Clase | Para qué | Dónde |
|---|---|---|---|
| **Afiche** (Sofia Sans Extra Condensed, mayúsculas) | `.afiche` | Llamar: lo que se grita en un cartel | Titular del hero, h1 y h2 de sección, logo, nav, menú mobile, texto de las Entradas |
| **Editorial** (Fraunces) | `.display` / `font-serif` | Contar: nombres, títulos de tarjeta, citas | h3, nombres de obras y docentes |
| **Texto** (Inter) | por defecto | Leer: párrafos, datos, controles | Todo lo demás |

### Escala

| Rol | Clases |
|---|---|
| Kicker (rótulo arriba del titular) | `.kicker` + `text-caramelo` (claro) / `text-dorado` (oscuro) |
| h2 de sección | `afiche text-[clamp(3.2rem,6.4vw,5.5rem)] font-black`, `mt-4` después del kicker |
| h3 de bloque dentro de una sección | `display text-[clamp(2.2rem,4.5vw,3.6rem)]`, `mt-3` después del kicker |
| Título de tarjeta | `font-serif text-2xl leading-tight` (destacada: `text-3xl`) |
| Bajada de sección | `text-lg leading-relaxed text-tinta-suave` |
| Párrafo | `leading-relaxed text-tinta-suave` |
| Metadatos | `text-sm text-tinta-suave` |

**Énfasis del titular:** cada h2 lleva una sola parte en `<em>` con el color de acento (`text-caramelo` o `text-dorado`). Una por titular, nunca dos.

**Excepción, la escena del Oro (`#oro`):** el titular visual son las dos filas de afiche que corren detrás de la estatuilla («Martín Fierro *de Oro*», el énfasis en dorado), que son decorativas (`aria-hidden`). El h2 real es el rótulo de arriba, con estilo de kicker.

**Hero de la home:** el lema grande («Creamos para conmover.») es un `<p>` con estilo de afiche; el h1 es la bajada («Danza, teatro y acrobacia en Morón, desde 2007.»), porque dice qué es el estudio y dónde. Se ven igual que antes.

**Separadores:** `·` entre datos de una misma línea ("Kids · 7 a 12 años"); `/` en la nav y en los kickers con dos datos ("Certamen / Mayo 2025").

## 3. Estructura de una sección

```
<section id aria-labelledby className="grain bg-{fondo}">
  <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
```

- **Contenedor:** siempre `max-w-7xl` con `px-4 sm:px-6 lg:px-10`. Lo único que sale a sangre es el video del hero y el recorrido horizontal de la línea de tiempo.
- **Aire vertical:** `py-24 lg:py-32` por sección. Entre bloques de una misma sección: `mt-16` (cabecera → contenido) y `mt-24` (un bloque nuevo con su propio kicker).
- **Cabecera de sección:** grilla de 12 columnas. Kicker + h2 en `lg:col-span-7`; la bajada en `lg:col-span-5`, alineada abajo (`lg:items-end`). En mobile se apilan. Es la misma en Clases, Compañía y Competencias.
- **Cabecera de apertura (álbum):** solo para la primera sección después del hero (Historia). Kicker, h2 y bajada centrados, con fotos flotando alrededor (ver "Álbum" en Fotos). Es el único texto centrado de la landing además de la cita destacada.
- **Aparición:** cada bloque visual lleva `data-reveal` (sube 24px y aparece). En listas, demora escalonada de 80ms.

## 4. Fotos

- **Siempre fotos de escena reales**, con `alt` que describa lo que pasa (quién, qué, dónde). Crédito en `lib/images.ts`; se lista en el footer.
- **Radios:** `rounded-[2rem]` para fotos grandes y paneles; `rounded-2xl` para fotos chicas y tarjetas. Nada de `rounded-3xl` ni `rounded-xl`.
- **Nunca se superponen al texto ni entre sí.** Las composiciones de dos fotos van lado a lado en la grilla, con el mismo radio y alineadas a un borde común.
- **Álbum** (`components/album.tsx`): fotos chicas de distintos años, `rounded-2xl`, cada una con su año abajo en `.kicker text-tinta-suave`. En desktop flotan en una franja arriba y otra abajo del texto centrado (nunca a los costados del titular) y se mueven con un parallax suave al scrollear. En mobile pasan a una tira horizontal debajo del texto. Van apenas viradas a sepia (`saturate-[0.8] sepia-[0.15]`) para que fotos de épocas distintas se vean de una misma familia; recuperan el color en hover.
- **Texto sobre foto:** solo abajo, con degradé `from-cafe-hondo` (Compañía, Formación). El texto se lee sin depender de la foto.
- **Video:** poster local con `.muescas` y un play redondo en vidrio oscuro al centro; el iframe de YouTube (`youtube-nocookie`) se carga recién al tocarlo (`components/video-youtube.tsx`).
- **Hover:** solo las fotos que son tarjetas (Compañía) hacen `scale-[1.03]` lento. Las fotos de ambientación no se mueven.

## 5. Acciones

Cuatro tipos, cada uno con una forma. Ninguna acción se inventa su propio estilo.

| Tipo | Forma | Cuándo |
|---|---|---|
| **CTA de WhatsApp** | `<Entrada>` (la entrada de teatro). `tono="dorado"` sobre oscuro, `tono="cafe"` sobre claro. `lg` con `detalle` para el cierre de un bloque, `md` en el hero, `sm` en la barra o dentro de un panel | Toda invitación a escribir: contacto, clase de prueba, audiciones |
| **Acción compacta de WhatsApp** | Botón redondo `bg-cafe` con ícono (el "Probar" de la grilla) | Cuando se repite en cada fila de una lista y una Entrada sería demasiado |
| **Link** | Texto `font-semibold` en color de acento + `ArrowIcon` que se corre 4px en hover | Ir a otro lado: notas de prensa, entradas a una función, Instagram |
| **Control** | Píldora `rounded-full border` (chips, selects, "Ver más") | Filtrar o desplegar dentro de la página. Una píldora nunca lleva a otro sitio |

## 6. Citas

Una sola forma, en claro y en oscuro:

```
<figure>
  <blockquote className="font-serif text-2xl leading-snug italic">
    <span className="text-dorado">“</span>…<span className="text-dorado">”</span>
  </blockquote>
  <figcaption className="mt-3 text-sm"><span className="font-semibold">Nombre</span><span className="text-tinta-suave"> · rol</span></figcaption>
</figure>
```

Las comillas en dorado son la marca de cita; no se usan bordes laterales. En el bloque del jurado las citas van como las frases de la crítica en un afiche: letra `afiche` grande sobre oscuro, tres columnas, comillas en dorado y el pie con la forma de siempre («Nombre · Jurado»).

**Cita destacada** (una por sección como máximo, la voz de una persona del estudio): panel `rounded-[2rem] bg-crema` a todo el ancho del contenedor, todo centrado. Comilla de apertura grande en dorado arriba (`display text-7xl`, decorativa), la cita en `font-serif italic text-[clamp(1.6rem,3.2vw,2.5rem)]` con `max-w-3xl`, una raya corta en caramelo (`h-px w-10`) y el pie. Hoy no hay ninguna en uso (la de Natividad en Historia se sacó).

## 7. Tarjetas, listas y bordes

- **Tarjeta sobre claro:** `rounded-2xl bg-papel ring-1 ring-cafe/10`, padding `p-6 sm:p-7`. Sobre crema el papel ya la despega; no lleva sombra.
- **Tarjeta sobre oscuro:** `rounded-2xl bg-papel/[0.06] ring-1 ring-papel/10`.
- **Listas de lectura** (equipo, prensa, FAQ, horarios por día): filas separadas con `divide-y` / `border-t` en `cafe/15`, sin cajas.
- **Sombras:** ninguna.

## 8. Movimiento

- Curva de la casa: `cubic-bezier(0.2, 0.7, 0.2, 1)` (apariciones) y `cubic-bezier(0.16, 1, 0.3, 1)` (titulares).
- El movimiento acompaña al teatro: telón que se abre (hero), líneas que suben, la entrada que se ladea en hover. Nada que rebote ni que gire sin motivo.
- Los únicos movimientos ligados al scroll o al cursor son: el parallax del álbum, la línea de tiempo horizontal, la escena del Martín Fierro de Oro (la estatuilla, en 3D, sube a la luz y da una vuelta hasta quedar de frente, y dos filas de afiche corren en sentidos opuestos; con mouse, la estatuilla se ladea apenas con el cursor; fija en desktop apaisado, en flujo en el resto), la cinta de medios y la foto que sigue al cursor en el índice de prensa. Ninguno se mueve solo.
- Con "reducir movimiento" todo queda quieto y la línea de tiempo vuelve a grilla.

## 9. Accesibilidad mínima

- Foco: `outline` caramelo (dorado dentro de `.on-dark`). Toda sección oscura lleva `.on-dark`.
- Dorado nunca como texto chico sobre claro.
- Objetivos táctiles de 44px como mínimo en mobile.
