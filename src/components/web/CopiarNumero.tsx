"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copia el número de WhatsApp; avisa «Copiado» con un mensaje que leen los lectores de pantalla. */
export function CopiarNumero({ numero }: { numero: string }) {
  const [copiado, setCopiado] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);

  const copiar = async () => {
    try { await navigator.clipboard.writeText(`+${numero}`); } catch { return; /* sin permiso: el enlace sigue funcionando */ }
    setCopiado(true);
    clearTimeout(espera.current);
    espera.current = setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <button type="button" onClick={copiar} aria-label="Copiar el número de WhatsApp" title="Copiar" className="flex h-9 items-center rounded-full px-2 text-xs font-bold text-white/70 transition hover:text-menta">
      {copiado ? <Check className="size-4 text-menta" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span role="status" className={copiado ? "ml-1.5 text-menta" : "sr-only"}>{copiado ? "Copiado" : ""}</span>
    </button>
  );
}
