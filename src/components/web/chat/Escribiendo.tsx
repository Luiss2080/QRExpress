/** Indicador «escribiendo» con tres puntos que laten. */
export function Escribiendo() {
  return (
    <p role="status" aria-label="Cuadri está escribiendo" className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3.5">
      {[0, 1, 2].map((i) => (
        <span key={i} aria-hidden="true" className="size-2 animate-pulso rounded-full bg-menta" style={{ animationDelay: `${i * 180}ms` }} />
      ))}
    </p>
  );
}
