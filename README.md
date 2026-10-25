# NNeatreros: landing

Landing del estudio de danza, teatro y acrobacia NNeatreros (Morón). Next.js 16 (App Router, Cache Components) + Tailwind 4, deploy en Vercel.

```bash
bun install
bun dev          # http://localhost:3000
bun test         # tests de los parsers de la planilla
bun run build
```

## Contenido editable: Google Sheet

Clases, eventos y equipo se cargan desde una Google Sheet. El sitio la lee como CSV público, sin credenciales:

- La planilla tiene que estar compartida como **"Cualquier persona con el enlace: lector"**.
- Los cambios aparecen en el sitio en **hasta 1 hora**: se cachea con `cacheLife("sheet")` en `next.config.ts`.
- Si la planilla falla (deja de ser pública, se borra una pestaña o queda vacía), el sitio **sigue mostrando la última versión buena**.
- En el build, si la planilla no responde, se usan los CSV de `data/seed/`, así que el deploy nunca se rompe.

### Variables de entorno (opcionales)

| Variable | Default | Para qué |
|---|---|---|
| `SHEET_ID` | id de la planilla del estudio | Otra planilla |
| `SHEET_GID_CLASES` / `SHEET_GID_EVENTOS` / `SHEET_GID_DOCENTES` | ver `lib/data.ts` | El `gid` de cada pestaña (el número después de `#gid=` en la URL) |
| `SHEET_DISABLED=1` | | Usar solo `data/seed/` |
| `NEXT_PUBLIC_SITE_URL` | `https://nneatreros.vercel.app` | URL canónica para SEO |

### Columnas

Los encabezados aceptan mayúsculas, tildes y espacios: "Hora inicio" equivale a `hora_inicio`. Una fila con `activo` = NO no se muestra.

**Clases**: `id, dia, hora_inicio, hora_fin, disciplina, grupo, edades, docente, nivel, descripcion, activo, confirmado`
- `dia`: lunes a domingo; se aceptan "Mié", "sáb", etc.
- Horas: `18`, `18:30`, `18.30 hs` o `6:30 pm`.
- `grupo`: Babys, Kids, Preteens, Teens, Adultos o Todos. Se aceptan sinónimos como "niños" o "adolescentes".
- `confirmado` = NO muestra la etiqueta "Horario a confirmar".

**Eventos**: `id, fecha, fecha_texto, categoria, titulo, obra, lugar, ciudad, resultado, descripcion, imagen, link, link_texto, destacado, activo, confirmado`
- `fecha`: `2026-12-20` o `20/12/2026`. Si es hoy o futura, el evento sale en "Lo que viene"; si es pasada, en la línea de tiempo.
- `categoria`: competencia, tv, show, obra, muestra, gira o formacion. Las obras futuras aparecen en "Próximas funciones" de la Compañía.
- `imagen`: una ruta del sitio (`/img/eventos/x.jpg`), una URL https o un link de Google Drive compartido.
- `destacado` = SI muestra la tarjeta grande en la línea de tiempo.

**Docentes**: `id, nombre, rol, disciplinas, bio, foto, instagram, orden, activo`
- `rol` = Dirección: aparece arriba, con bio.
- `orden`: número; los que no tienen número van al final.
