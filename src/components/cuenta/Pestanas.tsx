import Link from "next/link";
import { KeyRound, LogIn } from "lucide-react";

/** Pestañas de la tarjeta: ingresar o recuperar la clave. */
export function Pestanas({ activa }: { activa: "ingresar" | "recuperar" }) {
  const base = "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-extrabold transition";
  return (
    <nav aria-label="Acceso" className="mx-auto mt-5 flex max-w-xs gap-1 rounded-xl bg-grafito/8 p-1">
      <Link href="/login" aria-current={activa === "ingresar" ? "page" : undefined} className={`${base} ${activa === "ingresar" ? "bg-white text-fucsia shadow" : "text-grafito/70 hover:text-grafito"}`}>
        <LogIn className="size-4" aria-hidden="true" /> Ingresar
      </Link>
      <Link href="/recuperar" aria-current={activa === "recuperar" ? "page" : undefined} className={`${base} ${activa === "recuperar" ? "bg-white text-fucsia shadow" : "text-grafito/70 hover:text-grafito"}`}>
        <KeyRound className="size-4" aria-hidden="true" /> Mi clave
      </Link>
    </nav>
  );
}
