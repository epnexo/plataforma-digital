import type { MetadataRoute } from "next";
import { profesionales } from "@/config/profesionales";
import { locales, pageSlugs } from "@/lib/i18n";
import { urlSitio } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "",
    "/nosotros",
    "/servicios",
    "/agenda",
    "/recursos",
    "/eventos",
    "/preguntas-frecuentes",
    "/contacto",
    ...profesionales.map((p) => `/nosotros/${p.id}`),
    ...profesionales[0].especialidades.map((id) => `/temas/${id}`),
    ...pageSlugs.map((slug) => `/${slug}`),
  ];

  return rutas.flatMap((ruta) =>
    locales.map((lang) => ({
      url: `${urlSitio}/${lang}${ruta}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${urlSitio}/${l}${ruta}`])),
      },
    })),
  );
}
