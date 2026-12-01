import type { Metadata } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import "./globals.css";
import { estilosBoton } from "@/components/Button";
import Marca from "@/components/Marca";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 · Senderomente",
};

// Página 404 en los dos idiomas: una dirección desconocida no dice cuál usa la persona.
const textos = [
  {
    lang: "es",
    titulo: "No encontramos esta página",
    texto: "Puede que el enlace haya cambiado. Desde el inicio puedes retomar el camino.",
    boton: "Ir al inicio",
  },
  {
    lang: "en",
    titulo: "We could not find that page",
    texto: "The link may have changed. You can pick up the path from the home page.",
    boton: "Go to the home page",
  },
];

export default function NoEncontrada() {
  return (
    <html lang="es" className={`${figtree.variable} ${youngSerif.variable}`}>
      <body>
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-10 px-4 py-16">
          <Marca className="h-12 w-12" />
          {textos.map((t, n) => {
            const Titulo = n === 0 ? "h1" : "h2";
            return (
              <section key={t.lang} lang={t.lang} className="flex flex-col items-start gap-3">
                <Titulo className="font-editorial text-3xl text-oscuro">{t.titulo}</Titulo>
                <p className="text-texto/80">{t.texto}</p>
                <a href={`/${t.lang}`} className={estilosBoton(n === 0 ? "principal" : "contorno")}>
                  {t.boton}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
