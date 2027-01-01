"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";
import { QrVivo } from "@/components/ui/QrVivo";

const PUNTOS = [
  { nombre: "Carta de mesa", cm: 40 },
  { nombre: "Vidriera", cm: 200 },
  { nombre: "Afiche en pared", cm: 500 },
  { nombre: "Valla en la calle", cm: 1500 },
];

/** Regla práctica de escaneo: el lado del código mide al menos una décima parte de la distancia. */
export function ladoMinimo(distanciaCm: number) {
  return Math.max(2, Math.ceil(distanciaCm / 10));
}

export function formatoPapel(ladoCm: number) {
  if (ladoCm <= 5) return "una tarjeta o etiqueta";
  if (ladoCm <= 10) return "una hoja A6 (postal)";
  if (ladoCm <= 15) return "media hoja A5";
  if (ladoCm <= 19) return "una hoja A4";
  if (ladoCm <= 27) return "una hoja A3";
  if (ladoCm <= 60) return "un afiche de 60 × 90 cm";
  return "un vinil o lona de gran formato";
}

export function Distancia() {
  const [cm, setCm] = useState(200);
  const lado = ladoMinimo(cm);
  // Escala de la vista previa: 2 cm = 24 px, tope de 176 px para que quepa en celular.
  const px = Math.min(176, Math.max(24, Math.round(lado * 6)));
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_20rem]">
      <div className="text-center lg:text-left">
        <h3 className="font-titulo text-2xl font-extrabold sm:text-3xl">¿De qué tamaño lo imprimo?</h3>
        <p className="mx-auto mt-2 max-w-xl text-white/80 lg:mx-0">Mueve la distancia desde donde te van a escanear. El lado mínimo es una décima parte: un código mal dimensionado es el motivo número uno de «no me escanea».</p>
        <label className="mt-6 block">
          <span className="flex items-center justify-center gap-2 text-sm font-extrabold tracking-wider text-menta uppercase lg:justify-start"><Ruler className="size-4" aria-hidden="true" /> Distancia de escaneo</span>
          <input type="range" min={10} max={2000} step={10} value={cm} onChange={(e) => setCm(+e.target.value)} aria-label="Distancia de escaneo en centímetros" className="mt-3 h-3 w-full cursor-pointer accent-fucsia" />
          <span className="mt-1 block font-titulo text-3xl font-extrabold text-menta">{cm >= 100 ? `${(cm / 100).toLocaleString("es-BO")} m` : `${cm} cm`}</span>
        </label>
        <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
          {PUNTOS.map((p) => (
            <button key={p.nombre} onClick={() => setCm(p.cm)} aria-pressed={cm === p.cm} className={`h-11 rounded-full border-2 px-4 text-sm font-bold transition hover:-translate-y-0.5 ${cm === p.cm ? "border-fucsia bg-fucsia" : "border-white/25 hover:border-menta"}`}>{p.nombre}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center rounded-3xl border border-white/15 bg-white/8 p-6 text-center backdrop-blur-sm">
        <div className="flex h-48 items-end justify-center">
          <div style={{ width: px + 24 }} className="transition-all duration-300">
            <QrVivo texto="https://qrexpress.bo/q/medida" />
          </div>
        </div>
        <p className="mt-3 text-sm font-semibold text-white/75">Lado mínimo del código</p>
        <p className="font-titulo text-5xl font-extrabold text-fucsia-claro">{lado} cm</p>
        <p className="mt-1 text-pretty text-white/85">Cabe en {formatoPapel(lado)}.</p>
      </div>
    </div>
  );
}
