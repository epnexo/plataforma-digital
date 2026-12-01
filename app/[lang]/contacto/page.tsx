import { isPlaceholder } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getDictionary, isLocale } from "@/lib/i18n";
import { metadatosPagina } from "@/lib/metadata";
import { whatsappHref } from "@/lib/whatsapp";
import { estilosBoton } from "@/components/Button";
import { Correo, NumeroWhatsApp } from "@/components/DatosContacto";
import EnlaceExterno from "@/components/EnlaceExterno";
import Relleno from "@/components/Relleno";
import Seccion from "@/components/Seccion";

export function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return metadatosPagina(params, "/contacto", (t) => t.nav.contacto, (t) => t.contacto.texto);
}

export default async function Contacto({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.contacto;
  const wa = whatsappHref(t.whatsapp.mensaje);

  return (
    <main>
      <Seccion ancho="max-w-3xl">
        <div className="text-center">
          <h1 className="font-editorial text-3xl text-oscuro sm:text-5xl">
            {c.titulo}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-texto/80">{c.texto}</p>

          <div className="mt-8 flex flex-col items-center gap-2">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className={estilosBoton("principal", "px-10 py-4 text-lg")}
              >
                {c.whatsapp}
              </a>
            ) : (
              <>
                <span
                  aria-disabled="true"
                  className={estilosBoton(
                    "principal",
                    "cursor-not-allowed px-10 py-4 text-lg opacity-60",
                  )}
                >
                  {c.whatsapp}
                </span>
                <p className="text-xs">
                  <Relleno texto={site.whatsapp} />
                </p>
              </>
            )}
          </div>
        </div>
      </Seccion>

      <Seccion fondo="suave">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-editorial text-2xl text-oscuro">{c.alternativa.titulo}</h2>
          <p className="mt-2 text-texto/80">{c.alternativa.texto}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <h2 className="mb-2 text-lg font-bold text-oscuro">{c.correo}</h2>
              <p className="text-sm">
                <Correo className="font-medium text-azul hover:text-oscuro hover:underline" />
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-lg font-bold text-oscuro">{t.pie.whatsapp}</h2>
              <p className="text-sm">
                <NumeroWhatsApp
                  mensaje={t.whatsapp.mensaje}
                  className="font-medium text-azul hover:text-oscuro hover:underline"
                />
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-lg font-bold text-oscuro">{c.redes}</h2>
              <ul className="flex flex-col items-center gap-2 text-sm">
                <li>
                  <EnlaceExterno nombre="Instagram" url={site.links.instagram} />
                </li>
                <li>
                  <EnlaceExterno nombre="Facebook" url={site.links.facebook} />
                </li>
                {!isPlaceholder(site.links.tiktok) && (
                  <li>
                    <EnlaceExterno nombre="TikTok" url={site.links.tiktok} />
                  </li>
                )}
              </ul>
            </div>
          </div>

        </div>
      </Seccion>
    </main>
  );
}
