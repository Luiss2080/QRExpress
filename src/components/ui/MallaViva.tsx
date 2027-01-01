/** Cuadrícula de módulos QR que titilan: adorno de fondo, decorativo y sin interacción. */
type Props = { columnas?: number; filas?: number; tono?: "mixto" | "fucsia" | "menta" | "grafito"; className?: string };

const COLORES = { fucsia: ["#e5177e"], menta: ["#3ee6a8"], grafito: ["#16181d"], mixto: ["#e5177e", "#3ee6a8"] };

export function MallaViva({ columnas = 12, filas = 6, tono = "mixto", className = "" }: Props) {
  const paleta = COLORES[tono];
  const celdas = [];
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      // Azar fijo (sin Math.random) para que servidor y cliente pinten lo mismo.
      const r = ((f * 131 + c * 197 + f * c * 17) % 23) / 23;
      if (r < 0.5) continue;
      celdas.push(
        <rect key={`${f}-${c}`} x={c * 12 + 1} y={f * 12 + 1} width="9" height="9" rx="2" fill={paleta[(f + c) % paleta.length]} className="animate-titilar" style={{ animationDelay: `${((f * 7 + c * 3) % 17) * 0.35}s`, transformOrigin: `${c * 12 + 5}px ${f * 12 + 5}px` }} />,
      );
    }
  }
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${columnas * 12} ${filas * 12}`} className={`pointer-events-none absolute -z-10 ${className}`}>
      {celdas}
    </svg>
  );
}
