// Isotipo provisional ("paso a paso") hasta que el manual de marca entregue el oficial.
export default function Marca({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="34" height="34" rx="10" fill="#0f3d4c" />
      <path
        d="M7 26h6v-6h7v-6h7V8"
        fill="none"
        stroke="#ff8f5a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
