/** Mosaico de módulos que se encienden por turnos: la metáfora de la cuadrícula QR como fondo del acceso. */
export function EscenaModulos() {
  const celdas = Array.from({ length: 12 * 20 }, (_, i) => i);
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-12 content-center gap-1.5 p-3 opacity-60">
      {celdas.map((i) => {
        const on = (i * 7 + Math.floor(i / 5) * 3) % 5 < 2;
        const menta = (i * 11) % 7 < 3;
        return <span key={i} style={{ animationDelay: `${(i % 17) * 0.35}s` }} className={`aspect-square rounded-md ${on ? `animate-pulso ${menta ? "bg-menta/40" : "bg-fucsia/45"}` : "bg-white/6"}`} />;
      })}
      <span className="absolute inset-0 bg-linear-to-b from-grafito via-transparent to-grafito" />
    </div>
  );
}
