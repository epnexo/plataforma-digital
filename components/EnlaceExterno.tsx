import { isPlaceholder } from "@/lib/i18n";

// Un enlace real solo si el dato ya está definido; si no, se muestra el relleno.
export default function EnlaceExterno({
  nombre,
  url,
}: {
  nombre: string;
  url: string;
}) {
  if (isPlaceholder(url)) {
    return null;
  }
  return (
    <a href={url} className="hover:underline" rel="noopener noreferrer" target="_blank">
      {nombre}
    </a>
  );
}
