"use client";

import { useState } from "react";
import { PiggyBank, Printer, Zap } from "lucide-react";
import { Contador } from "../Contador";

const bs = (n: number) => `Bs ${Math.round(n).toLocaleString("es-BO")}`;

/** Costo anual del plan según cuántos códigos dinámicos se necesitan (Libre hasta 5, Negocio hasta 50, Cadena hasta 500). */
export function costoPlanAnual(codigos: number) {
  if (codigos <= 5) return { plan: "Libre", anual: 0 };
  if (codigos <= 50) return { plan: "Negocio", anual: 79 * 12 };
  return { plan: "Cadena", anual: Math.ceil(codigos / 500) * 249 * 12 };
}

export function calcularAhorro(codigos: number, costo: number, cambios: number) {
  const impreso = codigos * costo * cambios;
  const { plan, anual } = costoPlanAnual(codigos);
  return { impreso, plan, anual, ahorro: impreso - anual, meses: impreso > anual && anual > 0 ? Math.max(1, Math.ceil((anual / impreso) * 12)) : 0 };
}

function Campo({ etiqueta, valor, min, max, paso, sufijo, alCambiar }: { etiqueta: string; valor: number; min: number; max: number; paso: number; sufijo: string; alCambiar: (n: number) => void }) {
  return (
    <label className="block text-center">
      <span className="flex items-baseline justify-between gap-2 text-sm font-bold text-white/85"><span>{etiqueta}</span><b className="font-titulo text-xl text-menta">{valor.toLocaleString("es-BO")}{sufijo}</b></span>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => alCambiar(+e.target.value)} aria-label={etiqueta} className="mt-2 h-3 w-full cursor-pointer accent-fucsia" />
    </label>
  );
}

export function Ahorro() {
  const [codigos, setCodigos] = useState(20);
  const [costo, setCosto] = useState(15);
  const [cambios, setCambios] = useState(3);
  const r = calcularAhorro(codigos, costo, cambios);
  const mayor = Math.max(r.impreso, r.anual, 1);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div className="space-y-5 rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-sm">
        <h3 className="text-center font-titulo text-2xl font-extrabold sm:text-3xl">¿Cuánto gastas en reimprimir?</h3>
        <Campo etiqueta="Códigos impresos en tu negocio" valor={codigos} min={1} max={300} paso={1} sufijo="" alCambiar={setCodigos} />
        <Campo etiqueta="Costo de reimprimir cada uno" valor={costo} min={2} max={80} paso={1} sufijo=" Bs" alCambiar={setCosto} />
        <Campo etiqueta="Veces que cambia el destino al año" valor={cambios} min={1} max={12} paso={1} sufijo="" alCambiar={setCambios} />
        <p className="text-center text-sm text-white/70">Cálculo con los planes publicados: {r.plan} a {bs(r.anual)} al año. Los cobros del panel son simulados.</p>
      </div>
      <div className="rounded-3xl border border-menta/40 bg-grafito/70 p-6 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-menta text-grafito"><PiggyBank className="size-7" aria-hidden="true" /></span>
        <p className="mt-3 text-sm font-extrabold tracking-wider text-menta uppercase">{r.ahorro >= 0 ? "Ahorro al año" : "Diferencia al año"}</p>
        <p className="font-titulo text-5xl font-extrabold whitespace-nowrap text-fucsia-claro sm:text-6xl">{r.ahorro >= 0 ? <Contador valor={Math.round(r.ahorro)} /> : bs(r.ahorro)}{r.ahorro >= 0 ? " Bs" : ""}</p>
        <div className="mt-5 space-y-3 text-left">
          {[{ t: "Reimprimiendo", v: r.impreso, i: Printer, c: "bg-fucsia" }, { t: `Plan ${r.plan}`, v: r.anual, i: Zap, c: "bg-menta" }].map(({ t, v, i: Icono, c }) => (
            <div key={t}>
              <p className="flex items-center justify-between text-sm font-bold"><span className="flex items-center gap-1.5"><Icono className="size-4" aria-hidden="true" /> {t}</span><span className="whitespace-nowrap">{bs(v)}</span></p>
              <div className="mt-1 h-4 overflow-hidden rounded-full bg-white/10"><div className={`h-full origin-left rounded-full transition-transform duration-700 ${c}`} style={{ transform: `scaleX(${Math.max(0.02, v / mayor)})` }} /></div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-pretty text-white/80">{r.meses > 0 ? `El plan se paga solo en unos ${r.meses} ${r.meses === 1 ? "mes" : "meses"}.` : r.anual === 0 ? "Con 5 códigos o menos el plan Libre no cuesta nada." : "Con estos datos reimprimir sale más barato; sube los cambios al año y compara."}</p>
      </div>
    </div>
  );
}
