import { notFound } from "next/navigation";
import { getDictionary, isLocale, sinPendientes } from "@/lib/i18n";
import { metadatosPagina } from "@/lib/metadata";
import { whatsappHref } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { estilosBoton } from "@/components/Button";
import Seccion from "@/components/Seccion";

export function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return metadatosPagina(params, "/eventos", (t) => t.nav.eventos, (t) => t.eventos.texto);
}

export default async function Eventos({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const e = t.eventos;
  const ev = t.inicio.evento; // el mismo evento que se ve en el Inicio

  const mensaje = `${e.mensaje} ${ev.nombre}`;
  const wa = whatsappHref(mensaje);

  return (
    <main>
      <Seccion ancho="max-w-3xl">
        <div className="text-center">
          <h1 className="font-editorial text-3xl text-oscuro sm:text-5xl">
            {e.titulo}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-texto/80">{e.texto}</p>
        </div>
      </Seccion>

      <Seccion fondo="suave" ancho="max-w-3xl">
        <article className="flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-oscuro to-azul p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest">
            {e.primer}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl">{ev.nombre}</h2>
          <p className="opacity-95">{ev.texto}</p>
          <ul className="flex flex-col gap-1 text-sm">
            <li>
              <span className="font-semibold">{e.formatoEtiqueta}:</span> {e.formato}
            </li>
            <li>
              <span className="font-semibold">{ev.etiquetaFecha}:</span>{" "}
              {sinPendientes(ev.fecha) || ev.porConfirmar}
            </li>
            <li>
              <span className="font-semibold">{ev.etiquetaCosto}:</span> {ev.costo}
            </li>
          </ul>
          <div>
            <a href="#inscripcion" className={estilosBoton("acento")}>
              {ev.boton}
            </a>
          </div>
        </article>
      </Seccion>

      <Seccion titulo={e.inscripcionTitulo} ancho="max-w-xl">
        <div id="inscripcion" className="flex scroll-mt-24 flex-col items-center gap-5 text-center">
          <p className="text-lg text-texto/80">{e.inscripcionTexto}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={estilosBoton("principal")}>
                {e.porWhatsapp}
              </a>
            )}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(mensaje)}`}
              className={estilosBoton("contorno")}
            >
              {e.porCorreo}
            </a>
          </div>
        </div>
      </Seccion>
    </main>
  );
}
