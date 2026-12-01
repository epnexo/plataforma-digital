import { notFound } from "next/navigation";
import { recursos } from "@/config/recursos";
import { fotoExiste } from "@/lib/fotos";
import { getDictionary, isLocale } from "@/lib/i18n";
import { metadatosPagina } from "@/lib/metadata";
import Button from "@/components/Button";
import RecursosLista, { type TarjetaRecurso } from "@/components/RecursosLista";
import Seccion from "@/components/Seccion";

export function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return metadatosPagina(params, "/recursos", (t) => t.nav.recursos, (t) => t.recursos.texto);
}

export default async function Recursos({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const r = t.recursos;

  // Una guía sin su PDF todavía no se publica.
  const publicados = recursos.filter(
    (rec) => rec.tipo === "test" || (rec.archivo && fotoExiste(rec.archivo)),
  );

  const tarjetas: TarjetaRecurso[] = publicados.map((rec) => {
    const textos = r.items[rec.id];
    return {
      id: rec.id,
      tipo: rec.tipo,
      titulo: textos.titulo,
      linea: textos.linea,
      boton: textos.boton,
      etiquetas: rec.etiquetas.map((e) => t.etiquetas[e]),
      descarga: rec.archivo,
    };
  });

  return (
    <main>
      <Seccion ancho="max-w-3xl">
        <div className="text-center">
          <h1 className="font-editorial text-3xl text-oscuro sm:text-5xl">
            {r.titulo}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-texto/80">{r.texto}</p>
        </div>
      </Seccion>

      <Seccion fondo="suave">
        <RecursosLista
          tarjetas={tarjetas}
          filtros={r.filtros}
          tipos={r.tipos}
        />
        <p className="mt-8 text-center text-xs text-texto/70">{r.aviso}</p>
      </Seccion>

      <section className="bg-gradient-to-br from-oscuro to-azul text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-14 text-center">
          <p className="font-editorial text-2xl sm:text-3xl">{r.cierre.texto}</p>
          <Button href={`/${lang}/agenda`} variante="acento">
            {r.cierre.boton}
          </Button>
        </div>
      </section>
    </main>
  );
}
