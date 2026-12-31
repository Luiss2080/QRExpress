"use client";

import { Filter, Search, X } from "lucide-react";
import { useOpciones } from "./useOpciones";
import type { Consulta } from "./useListado";
import type { FiltroDef, ModuloUI } from "./tipos";
import { etiqueta } from "./etiquetas";

function Selector({ f, valor, alCambiar }: { f: FiltroDef; valor: string; alCambiar: (v: string) => void }) {
  const remotas = useOpciones(f.de);
  const opciones = f.opciones ?? remotas;
  return (
    <label className="flex min-w-40 flex-1 flex-col gap-1 text-xs font-extrabold text-grafito/75 sm:flex-none">
      {f.etiqueta}
      <select value={valor} onChange={(e) => alCambiar(e.target.value)} className="h-11 rounded-xl border border-grafito/15 bg-white px-3 text-sm font-semibold text-grafito">
        <option value="">Todos</option>
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}

type Props = { ui: ModuloUI; consulta: Consulta; conteos: Record<string, number>; alCambiar: (c: Consulta) => void };

/** Buscador, filtros y pestañas con conteo. */
export function BarraFiltros({ ui, consulta, conteos, alCambiar }: Props) {
  const hayFiltro = consulta.q || Object.values(consulta.filtros).some(Boolean);
  const tabs: [string, string][] = [["todos", "Todos"], ...ui.tabs];
  return (
    <div className="space-y-4 border-b border-grafito/10 p-4">
      <div className="flex flex-wrap items-end justify-center gap-3">
        <label className="relative flex min-w-56 flex-[2] flex-col gap-1 text-xs font-extrabold text-grafito/75">
          Buscar
          <Search className="pointer-events-none absolute bottom-3 left-3 size-5 text-grafito/50" aria-hidden="true" />
          <input type="search" value={consulta.q} onChange={(e) => alCambiar({ ...consulta, q: e.target.value, pagina: 1 })}
            placeholder={`Buscar ${ui.singular}…`} className="h-11 rounded-xl border border-grafito/15 bg-white pr-3 pl-10 text-sm font-semibold text-grafito" />
        </label>
        {ui.filtros.map((f) => (
          <Selector key={f.clave} f={f} valor={consulta.filtros[f.clave] ?? ""} alCambiar={(v) => alCambiar({ ...consulta, pagina: 1, filtros: { ...consulta.filtros, [f.clave]: v } })} />
        ))}
        {hayFiltro && (
          <button type="button" onClick={() => alCambiar({ q: "", tab: consulta.tab, pagina: 1, filtros: {} })}
            className="flex h-11 items-center gap-2 rounded-xl border border-fucsia/30 bg-fucsia-pastel px-4 text-sm font-extrabold text-fucsia-hondo"><X className="size-4" aria-hidden="true" /> Limpiar</button>
        )}
      </div>
      <div role="tablist" aria-label={ui.tabsTitulo} className="flex flex-wrap items-center justify-center gap-2">
        <Filter className="size-4 text-grafito/50" aria-hidden="true" />
        {tabs.map(([v, t]) => {
          const on = consulta.tab === v;
          return (
            <button key={v} type="button" role="tab" aria-selected={on} onClick={() => alCambiar({ ...consulta, tab: v, pagina: 1 })}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition ${on ? "border-fucsia bg-fucsia text-white shadow-md shadow-fucsia/30" : "border-grafito/15 bg-white hover:border-fucsia hover:text-fucsia"}`}>
              {v === "todos" ? t : etiqueta(v)}
              <span className={`min-w-6 rounded-full px-1.5 text-xs ${on ? "bg-white/25" : "bg-grafito/8"}`}>{(conteos[v] ?? 0).toLocaleString("es-BO")}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
