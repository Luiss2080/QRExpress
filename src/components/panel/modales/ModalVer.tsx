"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { etiqueta, fechaHora } from "../modulos/etiquetas";
import type { Fila, ModuloUI } from "../modulos/tipos";
import { fichaDe } from "./fichas";
import { BOTON, BOTON_SUAVE, Modal } from "./Modal";
import { PanelColor } from "./PanelColor";
import { QrFicha } from "./QrFicha";

type Props = { ui: ModuloUI; fila: Fila; puedeEditar: boolean; puedeBorrar: boolean; alCerrar: () => void; alEditar: () => void; alBorrar: () => void };

/** Ver un registro: panel de color con sus datos reales y, al lado, el resto del detalle sin repetirlo. */
export function ModalVer({ ui, fila, puedeEditar, puedeBorrar, alCerrar, alEditar, alBorrar }: Props) {
  const f = fichaDe(ui.modulo, fila);
  const [recientes, setRecientes] = useState<{ texto: string; valor: string }[]>([]);

  useEffect(() => {
    if (ui.modulo !== "codigos") return;
    let vivo = true;
    fetch(`/api/panel/escaneos?codigo=${fila.id}&porPagina=5`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { filas: Fila[] } | null) => { if (vivo && j) setRecientes(j.filas.map((x) => ({ texto: `${etiqueta(x.dispositivo)} · ${x.sistema}`, valor: fechaHora(x.fecha) }))); })
      .catch(() => undefined);
    return () => { vivo = false; };
  }, [ui.modulo, fila.id]);

  const panel = { ...f.panel, lista: recientes.length ? { titulo: "Últimos escaneos", filas: recientes } : undefined };
  return (
    <Modal abierto alCerrar={alCerrar} titulo={f.titulo} subtitulo={f.subtitulo} icono={ui.icono} panel={<PanelColor {...panel} />}
      pie={<>
        <button type="button" onClick={alCerrar} className={BOTON_SUAVE}>Cerrar</button>
        {puedeEditar && <button type="button" onClick={alEditar} className={BOTON}><Pencil className="size-4" aria-hidden="true" /> Editar</button>}
        {puedeBorrar && <button type="button" onClick={alBorrar} className="flex h-11 items-center justify-center gap-2 rounded-xl border border-fucsia/40 bg-fucsia-pastel px-4 sm:min-w-28 sm:px-5 text-sm font-extrabold text-fucsia-hondo hover:bg-fucsia hover:text-white"><Trash2 className="size-4" aria-hidden="true" /> Borrar</button>}
      </>}>
      <div className="grid gap-3 sm:grid-cols-2">
        {f.detalles.map((d) => (
          <div key={d.etiqueta} className={`min-w-0 rounded-2xl border border-grafito/10 bg-grafito/3 px-4 py-3 ${d.ancho ? "sm:col-span-2" : ""}`}>
            <p className="text-[11px] font-extrabold tracking-wider text-menta-hondo uppercase">{d.etiqueta}</p>
            <p className="mt-1 font-bold break-words">{d.valor}</p>
          </div>
        ))}
        {ui.modulo === "codigos" && (
          <div className="sm:col-span-2">
            <QrFicha slug={String(fila.slug)} nombre={String(fila.nombre)} colorModulo={String(fila.color_modulo || "#16181d")} colorFondo={String(fila.color_fondo || "#ffffff")} />
          </div>
        )}
      </div>
    </Modal>
  );
}
