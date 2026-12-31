"use client";

import { useState } from "react";
import { Copy, Mail, Send } from "lucide-react";
import { CampoTexto } from "./CampoTexto";
import { useEnvio } from "./useEnvio";

type Resp = { mensaje?: string; enlaceDesarrollo?: string };

export function FormularioRecuperar() {
  const { enviar, cargando, error } = useEnvio<Resp>("/api/auth/recuperar");
  const [email, setEmail] = useState("");
  const [resp, setResp] = useState<Resp | null>(null);

  if (resp)
    return (
      <div className="space-y-4" role="status">
        <p className="rounded-xl bg-menta-pastel px-4 py-3 font-semibold text-grafito">{resp.mensaje}</p>
        {resp.enlaceDesarrollo && (
          <div className="rounded-xl border-2 border-dashed border-fucsia/40 p-3 text-left text-sm">
            <p className="mb-1 text-center text-xs font-extrabold tracking-wider text-fucsia-hondo uppercase">Solo desarrollo · sin servicio de correo</p>
            <a href={resp.enlaceDesarrollo} className="block text-center font-bold break-all text-fucsia-hondo underline">{resp.enlaceDesarrollo}</a>
            <button type="button" onClick={() => navigator.clipboard.writeText(resp.enlaceDesarrollo!)} className="mx-auto mt-2 flex items-center gap-1.5 text-xs font-bold text-grafito/80 hover:text-fucsia">
              <Copy className="size-3.5" aria-hidden="true" /> Copiar enlace
            </button>
          </div>
        )}
      </div>
    );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const r = await enviar({ email });
        if (r.ok) setResp(r.datos);
      }}
      className="space-y-4"
    >
      <CampoTexto etiqueta="Correo de tu cuenta" icono={Mail} tipo="email" autoComplete="email" valor={email} alCambiar={setEmail} />
      {error && <p role="alert" className="rounded-xl bg-fucsia-pastel px-3 py-2 text-sm font-bold text-fucsia-hondo">{error}</p>}
      <button disabled={cargando} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-fucsia text-base font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-hondo disabled:opacity-60">
        <Send className="size-5" aria-hidden="true" />
        {cargando ? "Enviando…" : "Enviarme el enlace"}
      </button>
    </form>
  );
}
