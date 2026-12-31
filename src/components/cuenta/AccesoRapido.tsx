"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, PenLine, ShieldCheck, type LucideIcon } from "lucide-react";
import type { Rol } from "@/lib/permisos";
import { ROLES } from "@/lib/permisos";
import { useEnvio } from "./useEnvio";

const ICONOS: Record<Rol, LucideIcon> = { admin: ShieldCheck, editor: PenLine, lector: Eye };

/** Fila de acceso rápido por rol antes de los campos. Solo se pinta en desarrollo. */
export function AccesoRapido({ roles }: { roles: Rol[] }) {
  const router = useRouter();
  const { enviar, error } = useEnvio("/api/auth/dev");
  const [cual, setCual] = useState<Rol | null>(null);
  if (roles.length === 0) return null;
  return (
    <div className="mb-5 rounded-2xl border-2 border-dashed border-menta-hondo/40 bg-menta-pastel p-3">
      <p className="mb-2 text-xs font-extrabold tracking-wider text-menta-hondo uppercase">Acceso rápido · solo desarrollo</p>
      <div className="grid grid-cols-3 gap-2">
        {roles.map((rol) => {
          const Icono = ICONOS[rol];
          return (
            <button
              key={rol}
              type="button"
              disabled={cual !== null}
              onClick={async () => {
                setCual(rol);
                const r = await enviar({ rol });
                if (r.ok) router.push("/panel");
                else setCual(null);
              }}
              className="flex h-16 flex-col items-center justify-center gap-1 rounded-xl border-2 border-menta-hondo/30 bg-white text-xs font-extrabold text-grafito transition hover:-translate-y-0.5 hover:border-menta-hondo hover:bg-menta disabled:opacity-60"
            >
              <Icono className="size-5 text-fucsia" aria-hidden="true" />
              {cual === rol ? "Entrando…" : ROLES[rol]}
            </button>
          );
        })}
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-fucsia-hondo">{error}</p>}
    </div>
  );
}
