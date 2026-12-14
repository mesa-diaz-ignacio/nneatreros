// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver…; Bing alimenta además la
// búsqueda de ChatGPT) que las URLs del sitemap cambiaron, para que las rastreen sin esperar.
// Google no usa IndexNow: para Google está Search Console.
// Uso, después de cada deploy a producción: bun run indexnow
// La clave tiene que estar publicada en https://nneatreros.site/<clave>.txt (public/).

import { SITE } from "../lib/site";

const KEY = "89ce848f99c7b2fce392f22f55042df6";

const sitemap = await fetch(`${SITE.url}/sitemap.xml`).then((r) => r.text());
// Solo las páginas (<loc>), no las imágenes (<image:loc>).
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) throw new Error("El sitemap no trajo URLs");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE.url).host,
    key: KEY,
    keyLocation: `${SITE.url}/${KEY}.txt`,
    urlList: urls,
  }),
});

// 200 o 202: recibido. 403: la clave no está publicada. 422: alguna URL no es del host.
console.log(`IndexNow: ${res.status} ${res.statusText} (${urls.length} URLs)`);
if (!res.ok) process.exit(1);
