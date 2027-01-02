"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AnimatePresence, MotionConfig } from "framer-motion";
import type { Cifra } from "../Cifras";
import { ModalConfirmacion } from "../modales/ModalConfirmacion";
import { ModalFormulario } from "../modales/ModalFormulario";
import { ModalVer } from "../modales/ModalVer";
import type { Fila, ModuloUI } from "./tipos";

export type Peticion = { tipo: "ver" | "editar" | "borrar"; fila: Fila } | { tipo: "crear" } | null;
type Props = { ui: ModuloUI; peticion: Peticion; alCambiar: (p: Peticion) => void; resumen: Cifra[]; puedeEditar: boolean; puedeBorrar: boolean; alActualizar: () => void };

/** Abre el modal que corresponde y encadena Ver → Editar y Ver → Borrar (la confirmación queda encima). */
export function GestorModales({ ui, peticion, alCambiar, resumen, puedeEditar, puedeBorrar, alActualizar }: Props) {
  const [borrando, setBorrando] = useState<Fila | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");

  // La baja pedida desde la tabla o desde el modal de ver comparte la misma confirmación.
  const objetivo = borrando ?? (peticion?.tipo === "borrar" ? peticion.fila : null);
  const nombre = objetivo ? String(objetivo.nombre ?? objetivo.usuario ?? objetivo.codigo ?? `#${objetivo.id}`) : "";

  const borrar = async () => {
    if (!objetivo) return;
    setOcupado(true);
    setError("");
    try {
      const r = await fetch(`/api/panel/${ui.modulo}/${objetivo.id}`, { method: "DELETE" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return setError(j.error ?? "No se pudo borrar.");
      toast.success(`El ${ui.singular} se borró.`);
      setBorrando(null);
      alCambiar(null);
      alActualizar();
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    } finally {
      setOcupado(false);
    }
  };
  const cancelar = () => { setBorrando(null); setError(""); if (peticion?.tipo === "borrar") alCambiar(null); };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
      {peticion?.tipo === "ver" && (
        <ModalVer key="ver" ui={ui} fila={peticion.fila} puedeEditar={puedeEditar} puedeBorrar={puedeBorrar} alCerrar={() => alCambiar(null)}
          alEditar={() => alCambiar({ tipo: "editar", fila: peticion.fila })} alBorrar={() => { setError(""); setBorrando(peticion.fila); }} />
      )}
      {(peticion?.tipo === "editar" || peticion?.tipo === "crear") && (
        <ModalFormulario key="formulario" ui={ui} fila={peticion.tipo === "editar" ? peticion.fila : null} resumen={resumen} alCerrar={() => alCambiar(null)} alGuardado={() => { alCambiar(null); alActualizar(); }} />
      )}
      </AnimatePresence>
      <ModalConfirmacion abierto={Boolean(objetivo)} ocupado={ocupado} error={error} confirmar="Sí, borrar" titulo={`¿Borrar ${ui.singular}?`}
        texto={`Vas a borrar «${nombre}». Esta acción no se puede deshacer.`} alConfirmar={borrar} alCancelar={cancelar} />
    </MotionConfig>
  );
}
