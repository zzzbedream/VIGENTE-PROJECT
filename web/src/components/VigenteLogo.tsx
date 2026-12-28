import { BRAND } from "@/lib/brand";

/**
 * El simbolo de Vigente: dos piezas y una ventana, sobre una grilla de 16.
 *
 * Usa `currentColor`, asi que toma el color del texto en claro y en oscuro.
 */

export function VigenteLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M2 4 L3 2 L5 3 L10 3 L14 6 L14 9 L2 9 Z M8 5 L11 5 L10 7 L8 7 Z"
      />
      <path d="M2 12 L13 12 Q15 12 15 14 L2 14 Z" />
    </svg>
  );
}

/** Simbolo y nombre, para la cabecera de las herramientas. */
export function VigenteWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 text-slate-100 ${className}`}>
      <VigenteLogo className="h-7 w-7" />
      <span className="text-[15px] font-semibold tracking-tight">{BRAND}</span>
    </span>
  );
}
