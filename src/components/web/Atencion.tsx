"use client";

import { useEffect, useState } from "react";

/** Lunes a sábado de 08:30 a 19:00, hora de Bolivia (UTC−4). */
function abiertoAhora(): boolean {
  const ahora = new Date(Date.now() - 4 * 3600000);
  const dia = ahora.getUTCDay();
  const minutos = ahora.getUTCHours() * 60 + ahora.getUTCMinutes();
  return dia !== 0 && minutos >= 8 * 60 + 30 && minutos < 19 * 60;
}

export function Atencion({ horario }: { horario: string }) {
  const [abierto, setAbierto] = useState<boolean | null>(null);
  useEffect(() => {
    const revisar = () => setAbierto(abiertoAhora());
    revisar();
    const id = setInterval(revisar, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="block">
      <span className="block">{horario}</span>
      {abierto !== null && (
        <span className={`mt-0.5 flex items-center justify-center gap-2 text-xs font-bold ${abierto ? "text-menta" : "text-white/70"}`}>
          <span aria-hidden="true" className={`size-2 rounded-full ${abierto ? "animate-pulso bg-menta" : "bg-white/40"}`} />
          {abierto ? "Atendiendo ahora" : "Cerrado ahora"}
        </span>
      )}
    </span>
  );
}
