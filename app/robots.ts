import type { MetadataRoute } from "next";
import { urlSitio } from "@/lib/metadata";

// "Mi espacio" lleva noindex en la propia página; por eso no se bloquea aquí.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}
