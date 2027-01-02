import type { LucideIcon } from "lucide-react";

/** Módulos fijos alrededor del icono: la cuadrícula QR que rodea cada ficha. */
const MODULOS: [number, number][] = [[38, 10], [54, 10], [46, 18], [70, 18], [10, 38], [18, 54], [10, 62], [94, 38], [102, 54], [94, 70], [38, 102], [62, 94], [54, 102], [78, 102], [94, 94], [102, 102]];
const ESQUINAS: [number, number][] = [[6, 6], [88, 6], [6, 88]];

/** Visor de escaneo con las tres esquinas de un QR, el icono del módulo y la línea que lo lee. */
export function IlustracionQr({ icono: Icono }: { icono: LucideIcon }) {
  return (
    <div aria-hidden="true" className="relative size-32 shrink-0 md:size-36">
      <svg viewBox="0 0 120 120" className="size-full">
        {ESQUINAS.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="26" height="26" rx="7" fill="none" stroke="#3ee6a8" strokeWidth="5" />
            <rect x={x + 8} y={y + 8} width="10" height="10" rx="3" fill="#ff4fa6" />
          </g>
        ))}
        {MODULOS.map(([x, y], i) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="7" height="7" rx="2" fill={i % 3 ? "#ffffff" : "#ff4fa6"} className="animate-titilar" style={{ animationDelay: `${(i % 7) * 0.45}s`, transformOrigin: `${x + 3.5}px ${y + 3.5}px` }} />
        ))}
      </svg>
      <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 animate-brillo items-center justify-center rounded-2xl bg-white text-fucsia shadow-lg md:size-16"><Icono className="size-7 md:size-8" /></span>
      <span className="absolute inset-x-1 h-0.5 animate-barrido rounded bg-menta shadow-[0_0_10px_3px_rgb(62_230_168/0.55)]" />
    </div>
  );
}
