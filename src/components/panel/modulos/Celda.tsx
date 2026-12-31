import { bs, etiqueta, fechaCorta, fechaHora } from "./etiquetas";
import { Insignia } from "./Insignia";
import type { Columna, Fila } from "./tipos";

/** Contenido de una celda según su formato; nunca muestra «N/A» ni valores crudos. */
export function Celda({ columna, fila }: { columna: Columna; fila: Fila }) {
  const v = fila[columna.clave];
  switch (columna.formato) {
    case "estado": return <Insignia valor={v} />;
    case "fecha": return <span className="whitespace-nowrap">{fechaCorta(v)}</span>;
    case "fechaHora": return <span className="whitespace-nowrap">{v ? fechaHora(v) : "Sin escaneos"}</span>;
    case "bs": return <b className="whitespace-nowrap">{bs(v)}</b>;
    case "numero": return <b className="font-titulo whitespace-nowrap">{Number(v ?? 0).toLocaleString("es-BO")}</b>;
    case "etiqueta": return <span className="rounded-lg bg-grafito/6 px-2 py-1 text-xs font-bold whitespace-nowrap">{etiqueta(v)}</span>;
    default:
      return columna.principal
        ? <b className="block min-w-36 text-grafito">{String(v ?? "Sin nombre")}</b>
        : <span className="block min-w-28 text-grafito/85">{v ? String(v) : "Sin dato"}</span>;
  }
}
