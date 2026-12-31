"use client";

import { useId, useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

type Props = { etiqueta?: string; nombre?: string; autoComplete?: string; valor: string; alCambiar: (v: string) => void };

/** Campo de clave con icono y botón para ver u ocultar lo escrito. */
export function CampoClave({ etiqueta = "Clave", nombre = "clave", autoComplete = "current-password", valor, alCambiar }: Props) {
  const [ver, setVer] = useState(false);
  const id = useId();
  return (
    <div className="text-center">
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-grafito">{etiqueta}</label>
      <div className="relative">
        <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-fucsia" aria-hidden="true" />
        <input id={id} name={nombre} type={ver ? "text" : "password"} required autoComplete={autoComplete} value={valor} onChange={(e) => alCambiar(e.target.value)} className="h-13 w-full rounded-xl border-2 border-grafito/15 bg-white px-13 text-center text-base text-grafito outline-none transition focus:border-fucsia focus:ring-4 focus:ring-fucsia/15" />
        <button type="button" onClick={() => setVer((v) => !v)} aria-label={ver ? "Ocultar la clave" : "Ver la clave"} aria-pressed={ver} className="absolute top-1/2 right-2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-grafito/70 hover:bg-grafito/5 hover:text-fucsia">
          {ver ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
