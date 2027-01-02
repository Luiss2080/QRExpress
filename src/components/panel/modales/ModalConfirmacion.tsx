"use client";

import { useId } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useIsPresent } from "framer-motion";
import { Loader2, Trash2, TriangleAlert } from "lucide-react";
import { useModal } from "./pila";
import { BOTON_SUAVE } from "./Modal";

type Props = { abierto: boolean; titulo: string; texto: string; confirmar: string; ocupado?: boolean; error?: string; alConfirmar: () => void; alCancelar: () => void };

/** Confirmación propia (nunca window.confirm): se abre encima de otros modales y Escape la cierra primero. */
export function ModalConfirmacion(props: Props) {
  return <AnimatePresence>{props.abierto && <Caja key="confirmar" {...props} />}</AnimatePresence>;
}

function Caja({ titulo, texto, confirmar, ocupado = false, error, alConfirmar, alCancelar }: Props) {
  const id = useId();
  const presente = useIsPresent();
  const caja = useModal(presente, alCancelar, ocupado);
  return createPortal(
    <motion.div role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !ocupado) alCancelar(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`fixed inset-0 z-[60] flex items-center justify-center bg-grafito/75 p-4 text-grafito backdrop-blur-sm ${presente ? "" : "pointer-events-none"}`}>
      <motion.section ref={(n) => { caja.current = n; }} role="alertdialog" aria-modal="true" aria-labelledby={id} initial={{ y: 30, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: 0.95 }} transition={{ type: "spring", damping: 22, stiffness: 320 }} className="w-full max-w-md overflow-hidden rounded-3xl bg-white text-center shadow-2xl">
        <div className="bg-linear-to-br from-fucsia-pastel to-white px-6 pt-7 pb-4">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-fucsia text-white shadow-lg shadow-fucsia/30"><TriangleAlert className="size-8" aria-hidden="true" /></span>
          <h2 id={id} className="mt-4 font-titulo text-xl font-extrabold">{titulo}</h2>
          <p className="mt-2 text-pretty text-grafito/80">{texto}</p>
          {error && <p role="alert" className="mt-3 rounded-xl bg-fucsia-pastel px-3 py-2 text-sm font-bold text-fucsia-hondo">{error}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 px-6 py-5">
          <button type="button" data-foco-inicial onClick={alCancelar} disabled={ocupado} className={BOTON_SUAVE}>Cancelar</button>
          <button type="button" onClick={alConfirmar} disabled={ocupado} className="flex h-11 min-w-32 items-center justify-center gap-2 rounded-xl bg-fucsia-hondo px-5 text-sm font-extrabold text-white hover:bg-fucsia disabled:opacity-60">
            {ocupado ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Trash2 className="size-4" aria-hidden="true" />} {confirmar}
          </button>
        </div>
      </motion.section>
    </motion.div>,
    document.body,
  );
}
