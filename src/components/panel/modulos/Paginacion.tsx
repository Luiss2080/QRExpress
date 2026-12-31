import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

type Props = { pagina: number; total: number; porPagina: number; alCambiar: (p: number) => void };

/** Lista de páginas con elipsis alrededor de la actual. */
function paginas(actual: number, ultima: number): (number | "…")[] {
  const set = new Set([1, ultima, actual - 1, actual, actual + 1].filter((p) => p >= 1 && p <= ultima));
  const orden = [...set].sort((a, b) => a - b);
  const sal: (number | "…")[] = [];
  orden.forEach((p, i) => {
    if (i && p - orden[i - 1] > 1) sal.push("…");
    sal.push(p);
  });
  return sal;
}

const base = "flex size-10 items-center justify-center rounded-xl border text-sm font-bold transition disabled:pointer-events-none disabled:opacity-40";
const reposo = "border-grafito/15 bg-white hover:border-fucsia hover:text-fucsia";

/** Paginación completa y centrada, con total de registros. */
export function Paginacion({ pagina, total, porPagina, alCambiar }: Props) {
  const ultima = Math.max(1, Math.ceil(total / porPagina));
  const desde = total ? (pagina - 1) * porPagina + 1 : 0;
  const hasta = Math.min(total, pagina * porPagina);
  return (
    <nav aria-label="Paginación" className="flex flex-col items-center gap-3 border-t border-grafito/10 px-4 py-4">
      <p className="text-sm text-grafito/75">Mostrando <b>{desde}–{hasta}</b> de <b>{total.toLocaleString("es-BO")}</b> registros</p>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button type="button" className={`${base} ${reposo} hidden sm:flex`} disabled={pagina <= 1} onClick={() => alCambiar(1)} aria-label="Primera página"><ChevronsLeft className="size-4" aria-hidden="true" /></button>
        <button type="button" className={`${base} ${reposo}`} disabled={pagina <= 1} onClick={() => alCambiar(pagina - 1)} aria-label="Página anterior"><ChevronLeft className="size-4" aria-hidden="true" /></button>
        {paginas(pagina, ultima).map((p, i) =>
          p === "…" ? <span key={`e${i}`} className="px-1 text-grafito/50" aria-hidden="true">…</span> : (
            <button key={p} type="button" onClick={() => alCambiar(p)} aria-current={p === pagina ? "page" : undefined}
              className={`${base} ${p === pagina ? "border-fucsia bg-fucsia text-white" : reposo}`}>{p}</button>
          ))}
        <button type="button" className={`${base} ${reposo}`} disabled={pagina >= ultima} onClick={() => alCambiar(pagina + 1)} aria-label="Página siguiente"><ChevronRight className="size-4" aria-hidden="true" /></button>
        <button type="button" className={`${base} ${reposo} hidden sm:flex`} disabled={pagina >= ultima} onClick={() => alCambiar(ultima)} aria-label="Última página"><ChevronsRight className="size-4" aria-hidden="true" /></button>
      </div>
    </nav>
  );
}
