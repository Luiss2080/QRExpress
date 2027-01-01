import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

export type Cifra = { icono: LucideIcon; etiqueta: string; valor: string; detalle?: string; variacion?: number | null; tono?: "fucsia" | "menta" | "grafito" };

const FRANJAS = { fucsia: "from-fucsia to-fucsia-claro", menta: "from-menta-hondo to-menta", grafito: "from-grafito to-grafito-3" };

const TONOS = {
  fucsia: "bg-fucsia-pastel text-fucsia",
  menta: "bg-menta-pastel text-menta-hondo",
  grafito: "bg-grafito/8 text-grafito",
};

/** Fila de cifras con icono, valor y variación frente al periodo anterior. */
export function Cifras({ items }: { items: Cifra[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {items.map((c, i) => (
        <li key={c.etiqueta} style={{ animationDelay: `${i * 70}ms` }} className="group destello relative animate-aparecer rounded-2xl border border-grafito/10 bg-white p-3 pt-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-fucsia/15 sm:p-4 sm:pt-5">
          <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${FRANJAS[c.tono ?? "fucsia"]}`} />
          <span className={`mx-auto flex size-12 items-center justify-center rounded-xl transition group-hover:scale-110 group-hover:-rotate-6 ${TONOS[c.tono ?? "fucsia"]}`}><c.icono className="size-6" aria-hidden="true" /></span>
          <p className="mt-3 font-titulo text-2xl font-extrabold whitespace-nowrap sm:text-3xl">{c.valor}</p>
          <p className="text-sm font-semibold text-grafito/80">{c.etiqueta}</p>
          {c.variacion !== undefined && c.variacion !== null && (
            <p className={`mt-1 inline-flex items-center gap-1 text-xs font-extrabold ${c.variacion >= 0 ? "text-menta-hondo" : "text-fucsia-hondo"}`}>
              {c.variacion >= 0 ? <ArrowUpRight className="size-3.5" aria-hidden="true" /> : <ArrowDownRight className="size-3.5" aria-hidden="true" />}
              {c.variacion > 0 ? "+" : ""}{c.variacion}% vs. 30 días antes
            </p>
          )}
          {c.detalle && <p className="mt-1 text-xs text-grafito/70">{c.detalle}</p>}
        </li>
      ))}
    </ul>
  );
}
