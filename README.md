# NNeatreros: landing

Landing del estudio de danza, teatro y acrobacia NNeatreros (Morón). Next.js 16 (App Router, Cache Components) + Tailwind 4, deploy en Vercel.

```bash
bun install
bun dev          # http://localhost:3000
bun test         # tests de los parsers de la planilla
bun run build
```

## Deploy a producción: siempre a mano

**Nada se despliega solo.** El proyecto de Vercel (`nneatreros`, ver `.vercel/project.json`) no está conectado al repo: hacer push a `main` no publica nada. Para subir un cambio a https://nneatreros.site:

```bash
bun test && bun run build      # que pase antes de subir
git push origin main           # el código queda en GitHub (no despliega)
npx vercel --prod              # el deploy real, desde la raíz del repo
bun run indexnow               # avisa a Bing y compañía que el sitio cambió
```

Vercel arma el build en sus servidores, a partir de los archivos locales (incluidos los cambios sin commitear: conviene subir siempre desde un árbol limpio). Cuando el CLI dice «Ready», el sitio ya está actualizado. Hay que comprobarlo en producción (por ejemplo con `curl https://nneatreros.site/…`), y `npx vercel ls nneatreros` muestra el historial de deploys. Para volver atrás: `npx vercel rollback`.

`bun run indexnow` manda las URLs del sitemap a IndexNow (Bing, Yandex y otros; Bing también alimenta la búsqueda de ChatGPT). La clave es el `.txt` de `public/` que lleva su nombre: no hay que borrarlo. Google no usa IndexNow: para Google, Search Console (enviar el sitemap y, en páginas nuevas, «Solicitar indexación»).

## Contenido editable: Google Sheet

Clases, eventos y equipo se cargan desde una Google Sheet. El sitio la lee como CSV público, sin credenciales:

- La planilla tiene que estar compartida como **"Cualquier persona con el enlace: lector"**.
- Los cambios aparecen en el sitio en **hasta 1 hora**: se cachea con `cacheLife("sheet")` en `next.config.ts`.
- Si la planilla falla (deja de ser pública, se borra una pestaña o queda vacía), el sitio **sigue mostrando la última versión buena**.
- En el build, si la planilla no responde, se usan los CSV de `data/seed/`, así que el deploy nunca se rompe. El log del build lo avisa con `⚠ [contenido]`.
- `bun run seed:pull` actualiza `data/seed/` con lo que hay hoy en la planilla. Conviene correrlo de vez en cuando, para que la semilla esté al día.

### Variables de entorno (opcionales)

| Variable | Default | Para qué |
|---|---|---|
| `SHEET_ID` | id de la planilla del estudio | Otra planilla |
| `SHEET_GID_CLASES` / `SHEET_GID_EVENTOS` / `SHEET_GID_DOCENTES` | ver `lib/sheet.ts` | El `gid` de cada pestaña (el número después de `#gid=` en la URL) |
| `SHEET_DISABLED=1` | | Usar solo `data/seed/` |
| `NEXT_PUBLIC_SITE_URL` | `https://nneatreros.site` | URL canónica para SEO |

### Columnas

Los encabezados aceptan mayúsculas, tildes y espacios: "Hora inicio" equivale a `hora_inicio`. Una fila con `activo` = NO no se muestra.

**Clases**: `id, dia, hora_inicio, hora_fin, disciplina, grupo, edades, docente, nivel, descripcion, activo, confirmado`
- `dia`: lunes a domingo; se aceptan "Mié", "sáb", etc. "Martes y jueves" crea una clase por día.
- Horas: `18`, `18:30`, `1830`, `18.30 hs` o `6:30 pm`.
- `grupo`: Babys, Kids, Preteens, Teens, Adultos o Todos. Se aceptan sinónimos como "niños" o "adolescentes".
- `confirmado` = NO muestra la etiqueta "Horario a confirmar".

**Eventos**: `id, fecha, fecha_fin, fecha_texto, categoria, titulo, obra, lugar, ciudad, resultado, descripcion, imagen, link, link_texto, destacado, activo, confirmado`
- `fecha`: `2026-12-20` o `20/12/2026`. Si es hoy o futura, el evento sale en "Lo que viene"; si es pasada, en la línea de tiempo.
- `fecha_fin` (opcional): último día de una temporada, por ejemplo una obra con funciones todo el mes. El evento sigue como próximo hasta esa fecha.
- `fecha_texto` (opcional): cómo se muestra la fecha ("Sábados de octubre, 19 h"). Si no hay `fecha`, el año de este texto ubica el evento en la línea de tiempo.
- `categoria`: competencia, tv, show, obra, muestra, gira o formacion. Las obras futuras aparecen en "Próximas funciones" de la Compañía.
- `imagen`: una ruta del sitio (`/img/eventos/x.jpg`), una URL https o un link de Google Drive compartido. Si la imagen no carga, la tarjeta se muestra sin foto.
- `confirmado`: nota interna para el estudio, no se muestra en la web. Solo los eventos confirmados se anuncian a Google como eventos.
- `destacado` = SI muestra la tarjeta grande en la línea de tiempo.

Si una pestaña queda sin filas o pierde una columna obligatoria (clases: `dia` y `disciplina`; eventos: `titulo`; docentes: `nombre`), se toma como error de edición y el sitio sigue con la versión anterior. Para ocultar todo sin borrar nada, poné `activo` = NO.

**Docentes**: `id, nombre, rol, disciplinas, bio, foto, instagram, orden, activo`
- `rol` = Dirección: aparece arriba, con bio.
- `orden`: número; los que no tienen número van al final.
