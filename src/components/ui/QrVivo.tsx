"use client";

import QRCode from "qrcode";
import { useMemo } from "react";

type Props = { texto: string; className?: string; etiqueta?: string };

/** Código real armado módulo a módulo: cada celda sube con retraso según su distancia al centro. */
export function QrVivo({ texto, className = "", etiqueta }: Props) {
  const { n, celdas } = useMemo(() => {
    const q = QRCode.create(texto, { errorCorrectionLevel: "M" });
    const tam = q.modules.size;
    const lista: { x: number; y: number; d: number }[] = [];
    for (let y = 0; y < tam; y++) for (let x = 0; x < tam; x++) if (q.modules.get(y, x)) lista.push({ x, y, d: Math.hypot(x - tam / 2, y - tam / 2) });
    return { n: tam, celdas: lista };
  }, [texto]);
  return (
    <div role="img" aria-label={etiqueta ?? `Código QR de ${texto}`} className={`relative rounded-3xl bg-white p-3 shadow-2xl ${className}`}>
      <svg viewBox={`0 0 ${n} ${n}`} className="block size-full" shapeRendering="crispEdges" aria-hidden="true">
        {celdas.map(({ x, y, d }) => {
          const esquina = (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
          return <rect key={`${x}-${y}`} x={x + 0.04} y={y + 0.04} width="0.92" height="0.92" rx="0.2" fill={esquina ? "#e5177e" : (x + y) % 5 === 0 ? "#0b8f63" : "#16181d"} className="animate-armar" style={{ animationDelay: `${d * 55}ms`, transformOrigin: `${x + 0.5}px ${y + 0.5}px` }} />;
        })}
      </svg>
      <span aria-hidden="true" className="absolute inset-x-3 h-0.5 animate-barrido rounded bg-fucsia shadow-[0_0_12px_3px_rgb(229_23_126/0.6)]" />
    </div>
  );
}
