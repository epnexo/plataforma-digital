import type { Metadata } from "next";
import { site } from "@/config/site";
import { getDictionary, isLocale, locales, type Dictionary, type Locale } from "@/lib/i18n";

export const urlSitio = `https://${site.domain}`;

// Corta una descripción larga en el último espacio, para buscadores y redes.
function resumir(texto: string, largo = 160): string {
  if (texto.length <= largo) return texto;
  return `${texto.slice(0, texto.lastIndexOf(" ", largo - 1))}…`;
}

// Metadatos de una página: título, descripción propia, dirección principal,
// versiones por idioma y tarjeta para redes. "ruta" va sin idioma: "/servicios".
export function metadatos(
  lang: Locale,
  ruta: string,
  titulo: string | undefined,
  descripcion: string,
): Metadata {
  const description = resumir(descripcion);
  const nombre = titulo ? `${titulo} · ${site.name}` : site.name;
  return {
    ...(titulo ? { title: titulo } : {}),
    description,
    alternates: {
      canonical: `/${lang}${ruta}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${ruta}`])),
        "x-default": `/es${ruta}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: nombre,
      description,
      url: `/${lang}${ruta}`,
      locale: lang === "es" ? "es_CO" : "en_AU",
      images: [{ url: "/images/inicio/hero.jpg", width: 1254, height: 660, alt: site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Atajo para las páginas que toman título y descripción de content.
export async function metadatosPagina(
  params: Promise<{ lang: string }>,
  ruta: string,
  titulo: (t: Dictionary) => string,
  descripcion: (t: Dictionary) => string,
): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return metadatos(lang, ruta, titulo(t), descripcion(t));
}
