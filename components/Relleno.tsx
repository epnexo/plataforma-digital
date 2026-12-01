import { sinPendientes } from "@/lib/i18n";

// Muestra un texto sin los datos pendientes ([[POR DEFINIR: ...]]). Siguen anotados en
// content y config; en el sitio no se ven.
export default function Relleno({ texto }: { texto: string }) {
  return <>{sinPendientes(texto)}</>;
}
