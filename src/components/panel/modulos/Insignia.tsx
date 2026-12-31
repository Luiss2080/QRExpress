import { etiqueta, TONO_VALOR, type Tono } from "./etiquetas";

const COLORES: Record<Tono, string> = {
  menta: "bg-menta-pastel text-menta-hondo ring-menta-hondo/25",
  fucsia: "bg-fucsia-pastel text-fucsia-hondo ring-fucsia/25",
  ambar: "bg-amber-50 text-amber-800 ring-amber-600/25",
  grafito: "bg-grafito/8 text-grafito ring-grafito/20",
};

/** Insignia de color para estados y roles, con la palabra completa y un punto. */
export function Insignia({ valor }: { valor: unknown }) {
  const tono = TONO_VALOR[String(valor)] ?? "grafito";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold whitespace-nowrap ring-1 ${COLORES[tono]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {etiqueta(valor)}
    </span>
  );
}
