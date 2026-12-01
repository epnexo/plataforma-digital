import type { NextConfig } from "next";

// Cabeceras de seguridad. "unsafe-inline" es necesario porque las páginas son estáticas
// y Next.js inserta scripts en ellas. El único marco externo permitido es el calendario.
const desarrollo = process.env.NODE_ENV === "development";
const politica = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${desarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://cal.com https://app.cal.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const cabeceras = [
  { key: "Content-Security-Policy", value: politica },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: "/:path*", headers: cabeceras }];
  },
  async redirects() {
    return [
      // La dirección principal lleva al sitio en español.
      { source: "/", destination: "/es", permanent: false },

      // Dirección a la que Stripe devuelve a la persona después de pagar.
      // Es una sola para todos los enlaces de pago: según el idioma que la persona
      // tenía en el sitio (cookie "idioma"), la lleva al paso 3 de /agenda en ese idioma.
      {
        source: "/pago-ok",
        has: [{ type: "cookie", key: "idioma", value: "en" }],
        destination: "/en/agenda?pago=ok",
        permanent: false,
      },
      { source: "/pago-ok", destination: "/es/agenda?pago=ok", permanent: false },
    ];
  },
};

export default nextConfig;
