import { siFacebook, siInstagram, siTiktok, siWhatsapp, siX } from "simple-icons";
import type { RedId } from "@/server/ajustes";

const LOGOS: Record<RedId, { path: string; fondo: string }> = {
  tiktok: { path: siTiktok.path, fondo: "#000000" },
  whatsapp: { path: siWhatsapp.path, fondo: "#25D366" },
  instagram: { path: siInstagram.path, fondo: "#E4405F" },
  facebook: { path: siFacebook.path, fondo: "#0866FF" },
  x: { path: siX.path, fondo: "#000000" },
};

export type RedVisible = { id: RedId; nombre: string; url: string };

/** Logo de una red por su identificador. */
export function LogoRed({ id, className = "size-5" }: { id: RedId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={LOGOS[id].path} />
    </svg>
  );
}

/** Redes centradas, cada una con el color de su marca. Una red sin enlace no llega aquí. */
export function Redes({ redes, className = "" }: { redes: RedVisible[]; className?: string }) {
  if (redes.length === 0) return null;
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-3 ${className}`} aria-label="Redes sociales de QRExpress">
      {redes.map((r) => (
        <li key={r.id}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`QRExpress en ${r.nombre}`}
            title={r.nombre}
            style={{ backgroundColor: LOGOS[r.id].fondo }}
            className="flex size-11 items-center justify-center rounded-full text-white ring-1 ring-white/25 transition duration-300 hover:-translate-y-1 hover:scale-110 hover:rotate-6 hover:shadow-lg hover:shadow-black/40"
          >
            <LogoRed id={r.id} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
