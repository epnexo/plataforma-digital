import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, sinPendientes } from "@/lib/i18n";
import HeroFondo from "@/components/HeroFondo";
import Button from "@/components/Button";
import Tarifas from "@/components/Tarifas";
import AbrirTestButton from "@/components/AbrirTestButton";
import AbrirTestEnlace from "@/components/AbrirTestEnlace";
import Seccion from "@/components/Seccion";
import ProfessionalCard from "@/components/ProfessionalCard";
import { profesionales } from "@/config/profesionales";
import { recursos } from "@/config/recursos";
import { site } from "@/config/site";
import { fotoExiste } from "@/lib/fotos";
import { formato } from "@/lib/formato";
import { metadatos } from "@/lib/metadata";

// Página de inicio (esquema 6.1). Las fotos las sube Juan Pablo a
// /public/images/inicio/ y /public/images/nosotros/.

// A qué parte de Servicios lleva cada frase (en el mismo orden del texto).
const anclasServicios = ["individual", "pareja", "familiar", "migrantes"];

// A dónde lleva cada tarjeta de "Cómo funciona" (en el mismo orden de los pasos).
// "test" abre la ventana del test de orientación.
const destinosPasos: { principal: "test" | string; secundaria?: string }[] = [
  { principal: "test", secundaria: "/agenda#escucha" },
  { principal: "/agenda" },
  { principal: "/servicios#tarifas" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return metadatos(lang, "", undefined, getDictionary(lang).marca.promesa);
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const i = t.inicio;
  const base = `/${lang}`;
  const profesional = profesionales[0];
  const persona = t.profesionales[profesional.id];
  // El precio sale de config/site.ts: no se escribe a mano.
  const { currency, first } = site.prices.CO;
  const datos = [
    ...i.datos,
    {
      titulo: i.acompanamos.desde.replace("{precio}", `${currency} ${formato(first, lang)}`),
      texto: i.acompanamos.desdeNota,
    },
  ];
  // Las 4 preguntas más importantes, tomadas de la lista completa (content "faq.items"):
  // solo para problemas graves, cómo son las sesiones, primera cita y urgencias.
  const faqDestacadas = [0, 1, 3, 11].map((n) => t.faq.items[n]);

  return (
    <main>
      {/* 1. Portada: la promesa y la persona que acompaña, en la primera pantalla */}
      <section className="relative bg-gradient-to-br from-oscuro to-azul text-white">
        {/* Foto de fondo (hero.jpg y hero-movil.jpg): si no está subida, queda el degradado */}
        <HeroFondo />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:min-h-[34rem] lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col items-start gap-5 [text-shadow:0_1px_14px_rgb(15_61_76/0.7)]">
            <h1 className="font-editorial text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {t.marca.filosofia}
            </h1>
            <p className="max-w-xl text-lg sm:text-xl">{t.marca.promesa}</p>
            <p className="font-medium">{i.hero.apoyo}</p>
            <div className="mt-2 flex w-full flex-col gap-3 [text-shadow:none] sm:w-auto sm:flex-row">
              <Button href={`${base}/agenda`} variante="acento">
                {i.hero.botonPrincipal}
              </Button>
              <Button href={`${base}/agenda#escucha`} variante="contornoClaro">
                {i.hero.escucha}
              </Button>
            </div>
            <AbrirTestEnlace className="min-h-11 text-left font-semibold underline underline-offset-4">
              {i.hero.botonSecundario}
            </AbrirTestEnlace>
          </div>

          <Link
            href={`${base}/nosotros/${profesional.id}`}
            className="group mx-auto flex w-full max-w-sm items-center gap-4 rounded-2xl bg-fondo p-4 text-texto shadow-xl lg:flex-col lg:gap-5 lg:p-6 lg:text-center"
          >
            {fotoExiste(profesional.foto) && (
              <Image
                src={profesional.foto}
                alt={persona.nombre}
                width={700}
                height={700}
                priority
                sizes="(min-width: 1024px) 18rem, 6rem"
                className="h-24 w-24 shrink-0 rounded-full object-cover lg:h-64 lg:w-64"
              />
            )}
            <span className="flex flex-col">
              <span className="font-editorial text-2xl text-oscuro group-hover:text-azul">
                {persona.nombre}
              </span>
              <span className="text-sm font-medium text-azul">{persona.cargo}</span>
              <span className="mt-1 text-sm text-texto/80">{t.perfil.registro}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Datos para decidir */}
      <section className="border-b border-oscuro/10 bg-white">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 lg:grid-cols-4">
          {datos.map((dato) => (
            <li key={dato.titulo}>
              <p className="font-editorial text-lg text-oscuro">{dato.titulo}</p>
              <p className="text-sm text-texto/80">{dato.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. En qué te acompañamos, con los precios al lado */}
      <Seccion>
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="mb-2 font-editorial text-3xl text-oscuro">{i.acompanamos.titulo}</h2>
            <ul>
              {i.acompanamos.items.map((item, n) => (
                <li key={item.titulo} className="border-b border-oscuro/15">
                  <Link
                    href={`${base}/servicios#${anclasServicios[n]}`}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="text-lg font-bold text-oscuro group-hover:text-azul">
                        {item.titulo}
                      </span>
                      {item.subtitulo && (
                        <span className="text-sm font-medium text-azul">{item.subtitulo}</span>
                      )}
                      <span className="text-texto/80">“{item.linea}”</span>
                    </span>
                    <span className="shrink-0 font-semibold text-azul group-hover:underline">
                      {i.acompanamos.ver}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div id="precios" className="scroll-mt-24">
            <h2 className="mb-4 text-center font-editorial text-2xl text-oscuro">
              {i.acompanamos.precios}
            </h2>
            <Tarifas
              lang={lang}
              precios={site.prices}
              t={t.servicios.tarifas}
              inicial={lang === "en" ? "OTROS" : "CO"}
            />
            <div className="mt-5 text-center">
              <Button href={`${base}/agenda`}>{i.hero.botonPrincipal}</Button>
            </div>
          </div>
        </div>
      </Seccion>

      {/* 3. ¿Te suena alguna de estas frases? */}
      <Seccion titulo={i.frases.titulo} fondo="suave" ancho="max-w-3xl">
        <ul className="border-t border-oscuro/15">
          {i.frases.items.map((frase, n) => (
            <li key={frase} className="border-b border-oscuro/15">
              <Link
                href={`${base}/servicios#${anclasServicios[n]}`}
                className="block py-4 text-center font-editorial text-xl text-oscuro hover:text-azul hover:underline sm:text-2xl"
              >
                “{frase}”
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-texto/80">
          {i.frases.cierre}
        </p>
      </Seccion>

      {/* 3. Cómo funciona */}
      <Seccion titulo={i.comoFunciona.titulo}>
        <ol className="grid gap-6 md:grid-cols-3">
          {i.comoFunciona.pasos.map((paso, n) => {
            const accion = i.comoFunciona.acciones[n];
            const destino = destinosPasos[n];
            // Toda la tarjeta es clicable (la acción principal cubre la tarjeta);
            // la acción secundaria queda por encima, con su propio enlace.
            const principal =
              "text-azul after:absolute after:inset-0 after:rounded-2xl group-hover:text-oscuro focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-azul";
            return (
              <li
                key={paso.titulo}
                className="group relative flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-oscuro/10 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-azul/40"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-azul text-lg font-bold text-white transition-colors group-hover:bg-naranja group-hover:text-oscuro">
                  {n + 1}
                </span>
                <h3 className="text-lg font-bold text-oscuro transition-colors group-hover:text-azul">
                  {paso.titulo}
                </h3>
                <p className="mt-2 text-texto/80">{paso.texto}</p>
                <div className="mt-auto flex flex-col pt-3 text-sm font-semibold">
                  {destino.principal === "test" ? (
                    <AbrirTestEnlace className={`${principal} min-h-11 self-start text-left`}>
                      {accion.principal} →
                    </AbrirTestEnlace>
                  ) : (
                    <Link href={`${base}${destino.principal}`} className={`${principal} inline-flex min-h-11 items-center self-start`}>
                      {accion.principal} →
                    </Link>
                  )}
                  {destino.secundaria && accion.secundaria && (
                    <Link
                      href={`${base}${destino.secundaria}`}
                      className="relative z-10 inline-flex min-h-11 items-center self-start text-texto/80 underline-offset-2 hover:text-azul hover:underline"
                    >
                      {accion.secundaria}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 text-center text-lg font-semibold text-oscuro">
          {t.marca.etapas.join(" · ")}. {t.marca.lema}
        </p>
      </Seccion>

      {/* 5. Temas que trabajamos */}
      <Seccion id="temas" titulo={i.temas.titulo} fondo="suave">
        <ul className="flex flex-wrap justify-center gap-3">
          {profesionales[0].especialidades.map((id) => (
            <li key={id}>
              <Link
                href={`${base}/temas/${id}`}
                className="block rounded-full border border-azul/30 bg-white px-4 py-2 text-sm font-medium text-oscuro hover:border-azul hover:bg-azul hover:text-white"
              >
                {t.especialidades[id]}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-texto/70">{t.temas.pista}</p>
      </Seccion>

      {/* 6. Quién te acompaña */}
      <Seccion titulo={i.quien.titulo}>
        <ProfessionalCard
          lang={lang}
          t={t}
          profesional={profesionales[0]}
          frase={i.quien.frase}
        />
      </Seccion>

      {/* 7. Recursos gratuitos */}
      <Seccion titulo={i.recursos.titulo} fondo="suave">
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
          {i.recursos.items.map((item, n) => {
            // Una guía sin su PDF todavía no se publica.
            const recurso = recursos[n];
            if (recurso.tipo === "guia" && !(recurso.archivo && fotoExiste(recurso.archivo))) {
              return null;
            }
            return (
            <li
              key={item.titulo}
              className="flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
            >
              <span className="w-fit rounded-full bg-turquesa/20 px-3 py-1 text-xs font-bold uppercase text-oscuro">
                {item.tipo}
              </span>
              <h3 className="text-lg font-bold text-oscuro">{item.titulo}</h3>
              {item.linea && <p className="text-sm text-texto/80">{item.linea}</p>}
              <div className="mt-auto pt-2">
                {n === 0 ? (
                  <AbrirTestButton variante="contorno" className="w-full">
                    {item.boton}
                  </AbrirTestButton>
                ) : (
                  <Button href={`${base}/recursos`} variante="contorno" className="w-full">
                    {i.recursos.verEnRecursos}
                  </Button>
                )}
              </div>
            </li>
            );
          })}
        </ul>
        <div className="mt-6 text-center">
          <Button href={`${base}/recursos`}>{i.recursos.todos}</Button>
        </div>
      </Seccion>

      {/* 8. Próximo evento (sin ventana emergente) */}
      <Seccion titulo={i.evento.titulo}>
        <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl bg-gradient-to-br from-oscuro to-azul p-8 text-white">
          <h3 className="font-editorial text-2xl">{i.evento.nombre}</h3>
          <p className="opacity-90">{i.evento.texto}</p>
          <p className="text-sm">
            <span className="font-semibold">{i.evento.etiquetaFecha}:</span>{" "}
            {sinPendientes(i.evento.fecha) || i.evento.porConfirmar}
            {" · "}
            <span className="font-semibold">{i.evento.etiquetaCosto}:</span>{" "}
            {i.evento.costo}
          </p>
          <div>
            <Button href={`${base}/eventos`} variante="acento">
              {i.evento.boton}
            </Button>
          </div>
        </div>
      </Seccion>

      {/* 9. Preguntas frecuentes (las 4 más importantes) */}
      <Seccion titulo={i.faq.titulo} fondo="suave">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {faqDestacadas.map((item) => (
            <details
              key={item.p}
              className="group rounded-xl bg-white p-5 shadow-sm open:shadow-md"
            >
              <summary className="-my-2.5 cursor-pointer list-none py-2.5 font-semibold text-oscuro marker:hidden hover:text-azul">
                {item.p}
              </summary>
              <p className="mt-3 text-texto/80">{item.r}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button href={`${base}/preguntas-frecuentes`} variante="contorno">
            {i.faq.todas}
          </Button>
        </div>
      </Seccion>

      {/* 10. Cierre */}
      <section className="bg-gradient-to-br from-oscuro to-azul text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center">
          <p className="font-editorial text-3xl sm:text-4xl">{t.marca.cierre}</p>
          <Button href={`${base}/agenda`} variante="acento">
            {i.cierre.boton}
          </Button>
        </div>
      </section>
    </main>
  );
}
