"use client";

import { useState } from "react";
import { Gauge, PiggyBank, Ruler, Wrench } from "lucide-react";
import { Seccion } from "../Seccion";
import { Ahorro } from "../taller/Ahorro";
import { Densidad } from "../taller/Densidad";
import { Distancia } from "../taller/Distancia";

const HERRAMIENTAS = [
  { id: "distancia", nombre: "Tamaño según distancia", icono: Ruler, Pieza: Distancia },
  { id: "ahorro", nombre: "Ahorro de reimpresión", icono: PiggyBank, Pieza: Ahorro },
  { id: "densidad", nombre: "Densidad del código", icono: Gauge, Pieza: Densidad },
];

/** Tres calculadoras que un negocio usa de verdad antes de imprimir. */
export function Taller() {
  const [activa, setActiva] = useState(HERRAMIENTAS[0].id);
  const { Pieza } = HERRAMIENTAS.find((h) => h.id === activa) ?? HERRAMIENTAS[0];
  return (
    <Seccion id="taller" icono={Wrench} malla="izquierda" fondo="fondo-ondas-oscuro" etiqueta="El taller del QR" titulo="Calcula antes de" resalte="imprimir" texto="Tres herramientas gratis con las reglas reales de lectura: tamaño, ahorro y densidad. Sin registrarte.">
      <div role="tablist" aria-label="Herramientas del taller" className="mx-auto mb-8 flex max-w-3xl flex-wrap justify-center gap-2">
        {HERRAMIENTAS.map((h) => (
          <button key={h.id} role="tab" aria-selected={activa === h.id} onClick={() => setActiva(h.id)} className={`flex h-12 items-center gap-2 rounded-full border-2 px-5 font-extrabold transition hover:-translate-y-0.5 ${activa === h.id ? "border-fucsia bg-fucsia shadow-lg shadow-fucsia/40" : "border-white/25 hover:border-menta"}`}>
            <h.icono className="size-5" aria-hidden="true" /> {h.nombre}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={activa} className="mx-auto max-w-5xl animate-abrir"><Pieza /></div>
    </Seccion>
  );
}
