"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import { CampoClave } from "./CampoClave";
import { useEnvio } from "./useEnvio";

export function FormularioRestablecer({ token }: { token: string }) {
  const { enviar, cargando, error, setError } = useEnvio("/api/auth/restablecer");
  const [clave, setClave] = useState("");
  const [repetida, setRepetida] = useState("");
  const [listo, setListo] = useState(false);

  if (listo)
    return (
      <div className="space-y-4" role="status">
        <CheckCircle2 className="mx-auto size-14 text-menta-hondo" aria-hidden="true" />
        <p className="font-bold">Tu clave cambió. Ya puedes entrar.</p>
        <Link href="/login" className="flex h-13 items-center justify-center rounded-xl bg-fucsia font-extrabold text-white hover:bg-fucsia-hondo">Ir a ingresar</Link>
      </div>
    );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (clave !== repetida) return setError("Las dos claves no coinciden.");
        const r = await enviar({ token, clave });
        if (r.ok) setListo(true);
      }}
      className="space-y-4"
    >
      <CampoClave etiqueta="Clave nueva" nombre="clave-nueva" autoComplete="new-password" valor={clave} alCambiar={setClave} />
      <CampoClave etiqueta="Repite la clave" nombre="clave-repetida" autoComplete="new-password" valor={repetida} alCambiar={setRepetida} />
      <p className="text-xs text-grafito/70">Mínimo 8 caracteres, con letras y números.</p>
      {error && <p role="alert" className="rounded-xl bg-fucsia-pastel px-3 py-2 text-sm font-bold text-fucsia-hondo">{error}</p>}
      <button disabled={cargando} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-fucsia text-base font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-hondo disabled:opacity-60">
        <KeyRound className="size-5" aria-hidden="true" />
        {cargando ? "Guardando…" : "Guardar clave nueva"}
      </button>
    </form>
  );
}
