"use client";

import { useState } from "react";
import { Loader2, Pencil, Plus, Save } from "lucide-react";
import { toast } from "sonner";
import type { Cifra } from "../Cifras";
import type { Fila, ModuloUI } from "../modulos/tipos";
import { CampoFormulario } from "./CampoFormulario";
import { fichaDe } from "./fichas";
import { BOTON, BOTON_SUAVE, Modal } from "./Modal";
import { PanelColor } from "./PanelColor";

type Props = { ui: ModuloUI; fila: Fila | null; resumen: Cifra[]; alCerrar: () => void; alGuardado: () => void };

const inicial = (ui: ModuloUI, fila: Fila | null): Record<string, string> =>
  Object.fromEntries(ui.campos.map((c) => {
    const crudo = fila ? fila[c.nombre] : undefined;
    if (c.tipo === "bool") return [c.nombre, fila ? (crudo ? "1" : "0") : "1"];
    if (c.tipo === "color") return [c.nombre, String(crudo || (c.nombre === "color_fondo" ? "#ffffff" : "#16181d"))];
    if (c.tipo === "fecha") return [c.nombre, crudo ? String(crudo).slice(0, 10) : ""];
    if (c.tipo === "enum" && !fila) return [c.nombre, c.requerido ? "" : (c.opciones?.[0]?.[0] ?? "")];
    return [c.nombre, crudo === null || crudo === undefined || c.tipo === "clave" ? "" : String(crudo)];
  }));

/** Crear o editar: dos columnas, panel de color con datos reales y formulario con errores por campo. */
export function ModalFormulario({ ui, fila, resumen, alCerrar, alGuardado }: Props) {
  const [valores, setValores] = useState(() => inicial(ui, fila));
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [general, setGeneral] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const edita = fila !== null;

  const panel = edita
    ? fichaDe(ui.modulo, fila).panel
    : { area: `Nuevo ${ui.singular}`, icono: ui.icono, destacado: resumen[0] && { etiqueta: resumen[0].etiqueta.toLowerCase(), valor: resumen[0].valor }, datos: resumen.slice(1, 3).map((c) => ({ etiqueta: c.etiqueta, valor: c.valor })), pie: "Los campos con * son obligatorios." };

  const enviar = async () => {
    setOcupado(true);
    setGeneral("");
    const cuerpo: Record<string, unknown> = { ...valores };
    if (edita && !cuerpo.clave) delete cuerpo.clave;
    try {
      const r = await fetch(edita ? `/api/panel/${ui.modulo}/${fila.id}` : `/api/panel/${ui.modulo}`, { method: edita ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        toast.success(edita ? `Cambios guardados en el ${ui.singular}.` : `Listo: ${ui.singular} creado.`);
        alGuardado();
        return;
      }
      setErrores(j.errores ?? {});
      setGeneral(j.error ?? "No se pudo guardar. Intenta de nuevo.");
    } catch {
      setGeneral("No hay conexión con el servidor. Intenta de nuevo.");
    } finally {
      setOcupado(false);
    }
  };

  return (
    <Modal abierto alCerrar={alCerrar} ocupado={ocupado} alEnviar={enviar} icono={edita ? Pencil : Plus}
      titulo={edita ? `Editar ${ui.singular}` : (ui.nuevo ?? `Nuevo ${ui.singular}`)}
      subtitulo={edita ? String(fila.nombre ?? fila.usuario ?? "") : "Completa los datos y guarda."} panel={<PanelColor {...panel} />}
      pie={<>
        <button type="button" onClick={alCerrar} disabled={ocupado} className={BOTON_SUAVE}>Cancelar</button>
        <button type="submit" disabled={ocupado} className={BOTON}>{ocupado ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />} {ocupado ? "Guardando…" : "Guardar"}</button>
      </>}>
      {general && <p role="alert" className="mb-4 rounded-xl bg-fucsia-pastel px-4 py-3 text-sm font-bold text-fucsia-hondo">{general}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {ui.campos.map((c) => <CampoFormulario key={c.nombre} c={c} valor={valores[c.nombre] ?? ""} error={errores[c.nombre]} alCambiar={(v) => { setValores((x) => ({ ...x, [c.nombre]: v })); setErrores((x) => ({ ...x, [c.nombre]: "" })); }} />)}
      </div>
    </Modal>
  );
}
