import { Eye, Pencil, SearchX, Trash2 } from "lucide-react";
import { Celda } from "./Celda";
import type { Fila, ModuloUI } from "./tipos";

type Props = {
  ui: ModuloUI; filas: Fila[]; cargando: boolean;
  puedeEditar: boolean; puedeBorrar: boolean;
  alVer: (f: Fila) => void; alEditar: (f: Fila) => void; alBorrar: (f: Fila) => void;
  alLimpiar: () => void;
};

const boton = "flex size-9 items-center justify-center rounded-xl border transition hover:-translate-y-0.5 hover:shadow-md";

/** Tabla centrada con icono en cada título de columna y botones Ver, Editar y Borrar. */
export function TablaModulo({ ui, filas, cargando, puedeEditar, puedeBorrar, alVer, alEditar, alBorrar, alLimpiar }: Props) {
  if (!cargando && filas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-fucsia-pastel text-fucsia"><SearchX className="size-8" aria-hidden="true" /></span>
        <h3 className="text-xl font-extrabold">{ui.vacio.titulo}</h3>
        <p className="max-w-sm text-grafito/75">{ui.vacio.texto}</p>
        <button type="button" onClick={alLimpiar} className="h-11 rounded-xl bg-grafito px-5 text-sm font-extrabold text-white hover:bg-fucsia">Quitar filtros</button>
      </div>
    );
  }
  return (
    <div className={`overflow-x-auto transition-opacity ${cargando ? "opacity-50" : ""}`} aria-busy={cargando}>
      <table className="w-full min-w-[820px] text-center text-sm">
        <thead>
          <tr className="border-b border-grafito/10 bg-grafito/4">
            {ui.columnas.map((c) => (
              <th key={c.clave} scope="col" className="px-3 py-3 text-xs font-extrabold tracking-wide whitespace-nowrap text-grafito/80 uppercase">
                <span className="inline-flex items-center justify-center gap-1.5"><c.icono className="size-4 text-fucsia" aria-hidden="true" /> {c.titulo}</span>
              </th>
            ))}
            <th scope="col" className="px-3 py-3 text-xs font-extrabold tracking-wide whitespace-nowrap text-grafito/80 uppercase">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={String(f.id)} className="border-b border-grafito/8 transition hover:bg-menta-pastel/50">
              {ui.columnas.map((c) => (
                <td key={c.clave} className="max-w-64 px-3 py-3 align-middle"><Celda columna={c} fila={f} /></td>
              ))}
              <td className="px-3 py-3">
                <div className="flex items-center justify-center gap-1.5">
                  <button type="button" onClick={() => alVer(f)} aria-label={`Ver ${ui.singular}`} title="Ver" className={`${boton} border-menta-hondo/30 bg-menta-pastel text-menta-hondo`}><Eye className="size-4" aria-hidden="true" /></button>
                  {puedeEditar && <button type="button" onClick={() => alEditar(f)} aria-label={`Editar ${ui.singular}`} title="Editar" className={`${boton} border-grafito/20 bg-white text-grafito`}><Pencil className="size-4" aria-hidden="true" /></button>}
                  {puedeBorrar && <button type="button" onClick={() => alBorrar(f)} aria-label={`Borrar ${ui.singular}`} title="Borrar" className={`${boton} border-fucsia/30 bg-fucsia-pastel text-fucsia-hondo`}><Trash2 className="size-4" aria-hidden="true" /></button>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
