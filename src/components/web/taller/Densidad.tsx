"use client";

import QRCode from "qrcode";
import { useMemo, useState } from "react";
import { Gauge, Link2 } from "lucide-react";

/** Datos reales del código: versión, módulos por lado y lado mínimo impreso (0,5 mm por módulo más 4 de margen). */
export function medirDensidad(texto: string) {
  const q = QRCode.create(texto || " ", { errorCorrectionLevel: "M" });
  const n = q.modules.size;
  const celdas: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.modules.get(y, x)) celdas.push([x, y]);
  return { version: q.version, n, celdas, minCm: Math.round(((n + 8) * 0.5) / 10 * 10) / 10 };
}

const veredicto = (v: number) => (v <= 4 ? { t: "Ligero: se lee rápido y cabe en un sello", c: "text-menta" } : v <= 9 ? { t: "Normal: imprímelo de 4 cm en adelante", c: "text-menta-claro" } : { t: "Denso: acórtalo o imprímelo muy grande", c: "text-fucsia-claro" });

export function Densidad() {
  const [texto, setTexto] = useState("https://www.mitienda.bo/catalogo-de-temporada-2027?utm_source=cartel&utm_medium=qr&utm_campaign=verano");
  const real = useMemo(() => medirDensidad(texto), [texto]);
  const corto = useMemo(() => medirDensidad("https://qrexpress.bo/q/k7x2p9"), []);
  const v = veredicto(real.version);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_18rem]">
      <div className="text-center">
        <h3 className="font-titulo text-2xl font-extrabold sm:text-3xl">Mide qué tan denso queda tu código</h3>
        <p className="mx-auto mt-2 max-w-xl text-white/80">Pega tu enlace. Cuanto más largo, más módulos y más difícil de leer a distancia. Con un enlace dinámico siempre queda el mismo código corto.</p>
        <label className="mt-5 block text-left"><span className="text-sm font-extrabold tracking-wider text-menta uppercase">Tu enlace o texto</span>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value.slice(0, 600))} rows={3} className="mt-2 w-full resize-none rounded-2xl border-2 border-white/20 bg-grafito/70 p-4 text-base focus:border-menta focus:outline-none" />
        </label>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[{ l: "Versión", d: real.version }, { l: "Módulos por lado", d: real.n }, { l: "Lado mínimo", d: `${real.minCm.toLocaleString("es-BO")} cm` }].map((x) => (
            <div key={x.l} className="rounded-2xl border border-white/15 bg-white/8 px-2 py-3"><p className="font-titulo text-2xl font-extrabold text-fucsia-claro sm:text-3xl">{x.d}</p><p className="text-xs font-bold text-white/75 sm:text-sm">{x.l}</p></div>
          ))}
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10" role="meter" aria-valuemin={1} aria-valuemax={40} aria-valuenow={real.version} aria-label="Densidad del código"><div className="h-full origin-left rounded-full bg-linear-to-r from-menta via-menta-claro to-fucsia transition-transform duration-500" style={{ transform: `scaleX(${Math.min(1, real.version / 20)})` }} /></div>
        <p className={`mt-2 flex items-center justify-center gap-2 font-bold ${v.c}`}><Gauge className="size-5" aria-hidden="true" /> {v.t}</p>
        <p className="mt-2 flex items-center justify-center gap-2 text-sm text-white/80"><Link2 className="size-4" aria-hidden="true" /> Como enlace dinámico: versión {corto.version}, {corto.n} módulos por lado y {corto.minCm} cm.</p>
      </div>
      <div className="mx-auto w-64 rounded-3xl bg-white p-3 shadow-2xl lg:w-full">
        <svg viewBox={`0 0 ${real.n} ${real.n}`} className="block size-full" shapeRendering="crispEdges" role="img" aria-label={`Código de versión ${real.version}`}>
          {real.celdas.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={(x < 8 && y < 8) || (x >= real.n - 8 && y < 8) || (x < 8 && y >= real.n - 8) ? "#e5177e" : "#16181d"} />)}
        </svg>
      </div>
    </div>
  );
}
