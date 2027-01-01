/** Ilustración propia de estado vacío: un código con módulos sueltos y una lupa que lo busca. */
export function VacioQr({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className={`animate-flotar ${className}`}>
      <rect x="10" y="10" width="64" height="64" rx="10" fill="#fff" stroke="#16181d" strokeWidth="3" />
      {[[18, 18], [50, 18], [18, 50]].map(([x, y]) => <g key={`${x}-${y}`}><rect x={x} y={y} width="16" height="16" rx="3" fill="#e5177e" /><rect x={x + 5} y={y + 5} width="6" height="6" rx="1.5" fill="#fff" /></g>)}
      {[[42, 42], [54, 46], [46, 56], [58, 58], [38, 32], [66, 34]].map(([x, y], i) => <rect key={i} x={x} y={y} width="6" height="6" rx="1.5" fill={i % 2 ? "#3ee6a8" : "#16181d"} className="animate-titilar" style={{ animationDelay: `${i * 0.4}s` }} />)}
      <circle cx="82" cy="62" r="20" fill="#e4fdf3" fillOpacity="0.85" stroke="#0b8f63" strokeWidth="5" />
      <path d="M97 77l15 15" stroke="#0b8f63" strokeWidth="7" strokeLinecap="round" />
      <path d="M74 62h16" stroke="#e5177e" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
