"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";
import { medirQr, type MedidaQr } from "@/lib/medir-qr";

const NIVELES = {
  facil: { texto: "Fácil de leer", clase: "text-menta" },
  medio: { texto: "Lectura media: imprímelo con buen contraste", clase: "text-amber-300" },
  denso: { texto: "Muy denso: acorta el enlace o hazlo dinámico", clase: "text-fucsia-claro" },
} as const;

/** Pieza propia del rubro: Cuadri mide el enlace del cliente con el generador real y dice cuánto debe medir impreso. */
export function VerificadorQr({ alMedir }: { alMedir: (resumen: string) => void }) {
  const [texto, setTexto] = useState("");
  const [medida, setMedida] = useState<MedidaQr | null>(null);
  const [error, setError] = useState("");

  const medir = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const m = medirQr(texto);
      setMedida(m);
      setError("");
      alMedir(`Medí tu código: versión ${m.version}, ${m.modulos}×${m.modulos} módulos. Imprímelo de al menos ${m.ladoMinimoCm} cm de lado para leerlo a 1 m. ${NIVELES[m.nivel].texto}.`);
    } catch (err) {
      setMedida(null);
      setError(err instanceof Error ? err.message : "No pude medirlo.");
    }
  };

  return (
    <form onSubmit={medir} className="space-y-2 rounded-2xl bg-white/6 p-3">
      <label className="flex items-center gap-2 text-xs font-bold text-menta" htmlFor="medir-qr"><Ruler className="size-4" aria-hidden="true" />Enlace o texto de tu QR</label>
      <div className="flex gap-2">
        <input id="medir-qr" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={500} placeholder="qrexpress.bo/menu" className="h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-grafito px-3 text-base text-white outline-none placeholder:text-white/45 focus:border-menta sm:text-sm" />
        <button className="h-11 shrink-0 rounded-xl bg-menta px-4 text-sm font-extrabold text-grafito">Medir</button>
      </div>
      {error && <p role="alert" className="text-xs text-fucsia-claro">{error}</p>}
      {medida && <p className={`text-xs font-bold ${NIVELES[medida.nivel].clase}`}>{NIVELES[medida.nivel].texto} · {medida.modulos}×{medida.modulos} módulos · mínimo {medida.ladoMinimoCm} cm</p>}
    </form>
  );
}
