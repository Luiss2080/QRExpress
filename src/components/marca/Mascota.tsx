// Cuadri: la mascota de QRExpress, armada con módulos de una cuadrícula QR.
// '#' módulo fucsia, 'm' módulo menta, 'o' ojo, '.' vacío.
const FILAS = [
  "...m....m...",
  "....#..#....",
  "..########..",
  ".##########.",
  ".#ooo##ooo#.",
  ".#ooo##ooo#.",
  ".##########.",
  ".#m##mm##m#.",
  ".##m####m##.",
  "..########..",
  "...#m##m#...",
  "..##....##..",
];

export type Animo = "normal" | "contento" | "dormido" | "confundido";

export function Mascota({ className = "size-16", animo = "normal" }: { className?: string; animo?: Animo }) {
  const celdas: React.ReactNode[] = [];
  FILAS.forEach((fila, y) =>
    [...fila].forEach((c, x) => {
      if (c === ".") return;
      if (c === "o") {
        // Cada ojo se dibuja una sola vez, en su primera celda.
        const izq = fila[x - 1] !== "o";
        const arriba = FILAS[y - 1][x] !== "o";
        if (izq && arriba) {
          celdas.push(
            <g key={`${x}-${y}`} className="origin-center animate-parpadeo" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <rect x={x} y={y} width={3} height={2} rx={0.5} fill="#16181d" />
              {animo === "dormido" ? (
                <rect x={x + 0.3} y={y + 0.9} width={2.4} height={0.25} rx={0.12} fill="#3ee6a8" />
              ) : (
                <rect x={x + (animo === "contento" ? 1.1 : animo === "confundido" ? 1.6 : 0.8)} y={y + (animo === "confundido" ? 0.8 : 0.4)} width={animo === "confundido" ? 0.6 : 0.9} height={animo === "confundido" ? 0.6 : 0.9} rx={0.2} fill="#3ee6a8" />
              )}
            </g>,
          );
        }
        return;
      }
      celdas.push(<rect key={`${x}-${y}`} x={x + 0.06} y={y + 0.06} width={0.88} height={0.88} rx={0.18} fill={c === "m" ? "#3ee6a8" : "#e5177e"} />);
    }),
  );
  return (
    <svg viewBox="0 0 12 12" className={className} role="img" aria-label="Cuadri, la mascota de QRExpress" shapeRendering="geometricPrecision">
      {celdas}
    </svg>
  );
}
