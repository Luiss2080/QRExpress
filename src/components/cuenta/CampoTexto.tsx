"use client";

import { useId } from "react";
import type { LucideIcon } from "lucide-react";

type Props = { etiqueta: string; icono: LucideIcon; tipo?: string; autoComplete?: string; valor: string; alCambiar: (v: string) => void };

/** Campo de texto del acceso: icono a la izquierda y contenido centrado. */
export function CampoTexto({ etiqueta, icono: Icono, tipo = "text", autoComplete, valor, alCambiar }: Props) {
  const id = useId();
  return (
    <div className="text-center">
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-grafito">{etiqueta}</label>
      <div className="relative">
        <Icono className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-fucsia" aria-hidden="true" />
        <input id={id} type={tipo} required autoComplete={autoComplete} value={valor} onChange={(e) => alCambiar(e.target.value)} className="h-13 w-full rounded-xl border-2 border-grafito/15 bg-white px-13 text-center text-base text-grafito outline-none transition focus:border-fucsia focus:ring-4 focus:ring-fucsia/15" />
      </div>
    </div>
  );
}
