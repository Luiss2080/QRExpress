// Marca de QRExpress: tres esquinas de localizador y módulos sueltos, en fucsia y menta.
export function Marca({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" rx="2.2" fill="#e5177e" />
      <rect x="3.4" y="3.4" width="4.2" height="4.2" rx="1" fill="#16181d" />
      <rect x="14" y="1" width="9" height="9" rx="2.2" fill="#3ee6a8" />
      <rect x="16.4" y="3.4" width="4.2" height="4.2" rx="1" fill="#16181d" />
      <rect x="1" y="14" width="9" height="9" rx="2.2" fill="#3ee6a8" />
      <rect x="3.4" y="16.4" width="4.2" height="4.2" rx="1" fill="#16181d" />
      <rect x="14" y="14" width="4" height="4" rx="1" fill="#e5177e" />
      <rect x="19" y="14" width="4" height="4" rx="1" fill="#3ee6a8" />
      <rect x="14" y="19" width="4" height="4" rx="1" fill="#3ee6a8" />
      <rect x="19" y="19" width="4" height="4" rx="1" fill="#e5177e" />
    </svg>
  );
}

export function Logo({ oscuro = false, className = "" }: { oscuro?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Marca />
      <span className={`font-titulo text-xl font-extrabold tracking-tight ${oscuro ? "text-grafito" : "text-white"}`}>
        QR<span className="text-fucsia-claro">Express</span>
      </span>
    </span>
  );
}
