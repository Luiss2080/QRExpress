"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { GloboMenu, type Globo } from "./GloboMenu";
import type { ConteoClave, GrupoNav } from "./navegacion";

const TONO_GRUPO = {
  fucsia: "bg-fucsia/25 text-fucsia-claro ring-1 ring-fucsia/40",
  menta: "bg-menta/20 text-menta ring-1 ring-menta/40",
  mixto: "bg-linear-to-br from-fucsia/30 to-menta/30 text-white ring-1 ring-white/25",
};
const MEMORIA = "qr-menu-cerrados";

type Props = { grupos: GrupoNav[]; conteos: Record<ConteoClave, number>; activo: (href: string) => boolean; plegado: boolean; alNavegar: () => void };

/** Categorías plegables con animación y memoria, iconos de color y contadores. */
export function MenuGrupos({ grupos, conteos, activo, plegado, alNavegar }: Props) {
  const [cerrados, setCerrados] = useState<Record<string, boolean>>({});
  const [globo, setGlobo] = useState<Globo>(null);

  useEffect(() => {
    // Lectura única tras la hidratación.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { setCerrados(JSON.parse(localStorage.getItem(MEMORIA) ?? "{}")); } catch { /* memoria dañada: todo abierto */ }
  }, []);
  const plegarGrupo = (titulo: string) => {
    const nuevo = { ...cerrados, [titulo]: !cerrados[titulo] };
    setCerrados(nuevo);
    localStorage.setItem(MEMORIA, JSON.stringify(nuevo));
  };
  const ayuda = (texto: string) => (e: React.SyntheticEvent<HTMLElement>) => {
    if (!plegado) return;
    const c = e.currentTarget.getBoundingClientRect();
    setGlobo({ texto, y: c.top + c.height / 2 });
  };
  const quitar = () => setGlobo(null);
  const oculto = plegado ? "lg:hidden" : "";

  return (
    <nav aria-label="Módulos del panel" onScroll={quitar} className="relative z-10 flex-1 space-y-2 overflow-x-hidden overflow-y-auto p-3">
      {grupos.map((g) => {
        const abierto = !cerrados[g.titulo];
        const suma = g.items.reduce((s, i) => s + (i.conteo ? conteos[i.conteo] : 0), 0);
        return (
          <section key={g.titulo} aria-label={g.titulo} className={`rounded-2xl border border-white/8 bg-white/3 p-1 ${plegado ? "lg:border-0 lg:bg-transparent lg:p-0" : ""}`}>
            <button onClick={() => plegarGrupo(g.titulo)} aria-expanded={abierto} aria-label={g.titulo} onMouseEnter={ayuda(g.titulo)} onMouseLeave={quitar} onFocus={ayuda(g.titulo)} onBlur={quitar} className="group/g flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-white/6">
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition group-hover/g:scale-110 group-hover/g:-rotate-6 ${TONO_GRUPO[g.tono]}`}><g.icono className="size-5" aria-hidden="true" /></span>
              <span className={`min-w-0 flex-1 ${oculto}`}>
                <b className="block text-sm">{g.titulo}</b>
                <small className="block text-xs text-white/65">{g.detalle}</small>
              </span>
              {!abierto && suma > 0 && <span className={`rounded-full bg-fucsia px-2 text-[11px] font-extrabold ${oculto}`}>{suma}</span>}
              <ChevronDown className={`size-4 text-white/60 transition duration-300 ${abierto ? "" : "-rotate-90"} ${oculto}`} aria-hidden="true" />
            </button>
            <div inert={!abierto && !plegado} className={`grid transition-[grid-template-rows,opacity] duration-300 ${abierto ? "grid-rows-[1fr] opacity-100" : plegado ? "grid-rows-[0fr] opacity-0 lg:grid-rows-[1fr] lg:opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="space-y-0.5 pt-1">
                  {g.items.map((i) => {
                    const on = activo(i.href);
                    const n = i.conteo ? conteos[i.conteo] : undefined;
                    return (
                      <Link key={i.href} href={i.href} onClick={alNavegar} aria-label={i.texto} aria-current={on ? "page" : undefined} onMouseEnter={ayuda(n ? `${i.texto} · ${n}` : i.texto)} onMouseLeave={quitar} onFocus={ayuda(i.texto)} onBlur={quitar}
                        className={`group relative flex h-11 items-center gap-2.5 rounded-xl px-2 text-sm font-semibold transition ${on ? "bg-menta text-grafito shadow-[0_0_22px_rgb(62_230_168/0.55)]" : "text-white/85 hover:translate-x-1 hover:bg-white/8 hover:text-white"}`}>
                        {on && <span aria-hidden="true" className="absolute inset-y-2 left-0 w-1 rounded-full bg-fucsia shadow-[0_0_10px_2px_rgb(229_23_126/0.8)]" />}
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition group-hover:scale-110 ${on ? "bg-grafito text-menta" : i.color}`}><i.icono className="size-4.5" aria-hidden="true" /></span>
                        <span className={`flex-1 ${oculto}`}>{i.texto}</span>
                        {n !== undefined && <span className={`min-w-6 rounded-full px-2 py-0.5 text-center text-xs font-extrabold ${on ? "bg-grafito text-menta" : "bg-white/12"} ${oculto}`}>{n}</span>}
                        {plegado && n ? <span aria-hidden="true" className="absolute top-1 right-1.5 hidden size-2 rounded-full bg-fucsia lg:block" /> : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <GloboMenu globo={plegado ? globo : null} />
    </nav>
  );
}
