"use client";

import { useId } from "react";
import { createPortal } from "react-dom";
import { motion, useIsPresent } from "framer-motion";
import { X, type LucideIcon } from "lucide-react";
import { useModal } from "./pila";

type Props = {
  abierto: boolean; alCerrar: () => void; ocupado?: boolean;
  titulo: string; subtitulo?: string; icono: LucideIcon;
  /** Panel de color de la izquierda (resumen real del registro). */
  panel: React.ReactNode;
  children: React.ReactNode;
  /** Botones del pie, siempre centrados. */
  pie: React.ReactNode;
  alEnviar?: () => void;
  ancho?: "medio" | "ancho";
};

/** Armazón de los modales: dos columnas llenas, panel de color y contenido al lado, pie centrado. */
export function Modal({ abierto, alCerrar, ocupado = false, titulo, subtitulo, icono: Icono, panel, children, pie, alEnviar, ancho = "ancho" }: Props) {
  const idTitulo = useId();
  // Al empezar la salida se suelta el foco y la pila, para no pisar al modal que entra.
  const presente = useIsPresent();
  const cajaRef = useModal(abierto && presente, alCerrar, ocupado);
  if (!abierto) return null;
  const Cuerpo = alEnviar ? "form" : "div";
  return createPortal(
    <motion.div role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !ocupado) alCerrar(); }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-grafito/70 p-3 text-grafito backdrop-blur-sm sm:p-5 ${presente ? "" : "pointer-events-none"}`}>
      <motion.section ref={cajaRef} role="dialog" aria-modal="true" aria-labelledby={idTitulo}
        initial={{ y: 36, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 28, scale: 0.97 }} transition={{ type: "spring", damping: 26, stiffness: 300 }}
        className={`flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-y-auto rounded-3xl bg-white shadow-2xl ring-1 ring-white/20 md:flex-row md:overflow-hidden ${ancho === "ancho" ? "max-w-5xl" : "max-w-3xl"}`}>
        <aside className="relative shrink-0 overflow-hidden bg-linear-to-br from-grafito via-grafito-2 to-fucsia-hondo p-5 text-white md:w-80 md:overflow-y-auto md:p-6">
          <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-fucsia/40 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-full bg-menta/25 blur-2xl" />
          <div className="relative">{panel}</div>
        </aside>
        <Cuerpo className="flex min-h-0 min-w-0 flex-1 flex-col" onSubmit={alEnviar ? (e: React.FormEvent) => { e.preventDefault(); if (!ocupado) alEnviar(); } : undefined}>
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-grafito/10 bg-linear-to-r from-white to-menta-pastel/60 px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-fucsia-pastel text-fucsia"><Icono className="size-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <h2 id={idTitulo} className="line-clamp-2 break-words font-titulo text-lg font-extrabold">{titulo}</h2>
                {subtitulo && <p className="mt-0.5 text-xs text-grafito/70">{subtitulo}</p>}
              </div>
            </div>
            <button type="button" onClick={alCerrar} disabled={ocupado} aria-label="Cerrar" className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-grafito/15 hover:border-fucsia hover:text-fucsia disabled:opacity-50"><X className="size-4" aria-hidden="true" /></button>
          </header>
          <div className="min-h-0 flex-1 p-5 sm:p-6 md:overflow-y-auto">{children}</div>
          <footer className="sticky bottom-0 flex shrink-0 flex-wrap items-center justify-center gap-2 border-t border-grafito/10 bg-tiza px-3 py-3 sm:gap-3 sm:px-6 sm:py-4">{pie}</footer>
        </Cuerpo>
      </motion.section>
    </motion.div>,
    document.body,
  );
}

export const BOTON = "flex h-11 items-center justify-center gap-2 rounded-xl bg-fucsia px-4 sm:min-w-32 sm:px-5 text-sm font-extrabold text-white shadow-md shadow-fucsia/25 transition hover:bg-fucsia-hondo disabled:opacity-60";
export const BOTON_SUAVE = "flex h-11 items-center justify-center gap-2 rounded-xl border border-grafito/20 bg-white px-4 sm:min-w-28 sm:px-5 text-sm font-bold transition hover:border-fucsia hover:text-fucsia disabled:opacity-50";
