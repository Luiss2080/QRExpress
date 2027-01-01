import type { LucideIcon } from "lucide-react";
import { MallaViva } from "@/components/ui/MallaViva";

export type DatoPanel = { etiqueta: string; valor: string };
export type PanelDatos = { area: string; icono: LucideIcon; destacado?: DatoPanel; datos?: DatoPanel[]; lista?: { titulo: string; filas: { texto: string; valor: string }[] }; pie?: string };

/** Panel de color del costado: icono, dato destacado, datos reales y una lista corta. */
export function PanelColor({ area, icono: Icono, destacado, datos = [], lista, pie }: PanelDatos) {
  // Nunca una casilla suelta: 2, 4 o 6 datos.
  const cifras = datos.length % 2 === 1 ? datos.slice(0, -1) : datos;
  return (
    <div className="relative isolate flex flex-col items-center gap-4 overflow-hidden text-center">
      <MallaViva columnas={12} filas={8} tono="menta" className="-top-4 -right-6 h-36 w-56 opacity-40" />
      <span className="flex size-16 animate-brillo items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30"><Icono className="size-8 text-menta" aria-hidden="true" /></span>
      <p className="text-xs font-extrabold tracking-[0.18em] text-menta uppercase">{area}</p>
      {destacado && (
        <div className="w-full rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
          <p className="font-titulo text-3xl font-extrabold break-words">{destacado.valor}</p>
          <p className="text-sm text-white/80">{destacado.etiqueta}</p>
        </div>
      )}
      {cifras.length > 0 && (
        <dl className="grid w-full grid-cols-2 gap-2">
          {cifras.map((d) => (
            <div key={d.etiqueta} className="min-w-0 rounded-xl bg-white/8 px-2 py-2.5 ring-1 ring-white/10">
              <dt className="text-[10px] font-extrabold tracking-wider text-white/70 uppercase">{d.etiqueta}</dt>
              <dd className="mt-0.5 text-sm font-bold break-words">{d.valor}</dd>
            </div>
          ))}
        </dl>
      )}
      {lista && lista.filas.length > 0 && (
        <div className="w-full rounded-2xl bg-white/8 p-3 text-left ring-1 ring-white/10">
          <p className="mb-2 text-center text-[11px] font-extrabold tracking-wider text-menta uppercase">{lista.titulo}</p>
          <ul className="space-y-1.5 text-sm">
            {lista.filas.map((f, i) => <li key={i} className="flex items-center justify-between gap-2"><span className="min-w-0 truncate">{f.texto}</span><b className="shrink-0 text-xs text-white/85">{f.valor}</b></li>)}
          </ul>
        </div>
      )}
      {pie && <p className="text-xs text-white/70">{pie}</p>}
    </div>
  );
}
