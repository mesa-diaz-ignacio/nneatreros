import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// new URL(path, base) evita dobles barras aunque cambie SITE.url
const url = (path: string) => new URL(path, SITE.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/competencias"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/conocenos"), changeFrequency: "monthly", priority: 0.8 },
  ];
}
