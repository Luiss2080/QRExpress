"use client";

import { ArrowUp } from "lucide-react";

/** Sube al inicio; sin animación si la persona pidió menos movimiento. */
export function VolverArriba() {
  const subir = () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <button type="button" onClick={subir} aria-label="Volver arriba" title="Volver arriba" className="flex size-11 items-center justify-center rounded-full border border-white/25 text-menta transition hover:-translate-y-1 hover:border-menta hover:bg-menta hover:text-grafito">
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}
