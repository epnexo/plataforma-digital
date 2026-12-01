"use client";

import { useState } from "react";
import AbrirTestButton from "./AbrirTestButton";
import { estilosBoton } from "./Button";

type Filtro = "todos" | "test" | "guia";

export type TarjetaRecurso = {
  id: string;
  tipo: "test" | "guia";
  titulo: string;
  linea: string;
  boton: string;
  etiquetas: string[];
  // Solo guías: ruta del PDF si ya está subido a /public/docs/
  descarga?: string;
};

// Tarjetas de recursos con pestañas Todos · Tests · Guías (esquema 6.4 y 7.5).
export default function RecursosLista({
  tarjetas,
  filtros,
  tipos,
}: {
  tarjetas: TarjetaRecurso[];
  filtros: { todos: string; tests: string; guias: string };
  tipos: { test: string; guia: string };
}) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const visibles = tarjetas.filter((t) => filtro === "todos" || t.tipo === filtro);
  const hayGuias = tarjetas.some((t) => t.tipo === "guia");

  const pestanas: { id: Filtro; texto: string }[] = [
    { id: "todos", texto: filtros.todos },
    { id: "test", texto: filtros.tests },
    { id: "guia", texto: filtros.guias },
  ];

  return (
    <div>
      <h2 className="sr-only">{filtros.todos}</h2>
      {hayGuias && (
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist">
        {pestanas.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={filtro === p.id}
            onClick={() => setFiltro(p.id)}
            className={
              filtro === p.id
                ? "rounded-full bg-azul min-h-11 px-5 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-azul min-h-11 px-5 py-2 text-sm font-semibold text-azul hover:bg-azul hover:text-white"
            }
          >
            {p.texto}
          </button>
        ))}
      </div>
      )}

      <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
        {visibles.map((t) => (
          <li
            key={t.id}
            className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-oscuro/10 bg-white p-6"
          >
            <span className="w-fit rounded-full bg-turquesa/20 px-3 py-1 text-xs font-bold uppercase text-oscuro">
              {tipos[t.tipo]}
            </span>
            <h2 className="text-lg font-bold text-oscuro">{t.titulo}</h2>
            {t.linea && <p className="text-sm text-texto/80">{t.linea}</p>}

            {t.etiquetas.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {t.etiquetas.map((e) => (
                  <li
                    key={e}
                    className="rounded-full bg-turquesa/15 px-3 py-1 text-xs font-medium text-oscuro"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-2">
              {t.tipo === "test" ? (
                <AbrirTestButton variante="contorno" className="w-full">
                  {t.boton}
                </AbrirTestButton>
              ) : (
                <a href={t.descarga} download className={estilosBoton("contorno", "w-full")}>
                  {t.boton}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

    </div>
  );
}
