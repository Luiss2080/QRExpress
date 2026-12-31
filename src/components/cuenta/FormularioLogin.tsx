"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogIn, Mail } from "lucide-react";
import { CampoClave } from "./CampoClave";
import { CampoTexto } from "./CampoTexto";
import { useEnvio } from "./useEnvio";

export function FormularioLogin() {
  const router = useRouter();
  const { enviar, cargando, error } = useEnvio("/api/auth/login");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const r = await enviar({ email, clave });
        if (r.ok) {
          router.push("/panel");
          router.refresh();
        }
      }}
      className="space-y-4"
    >
      <CampoTexto etiqueta="Correo" icono={Mail} tipo="email" autoComplete="email" valor={email} alCambiar={setEmail} />
      <CampoClave valor={clave} alCambiar={setClave} />
      {error && <p role="alert" className="rounded-xl bg-fucsia-pastel px-3 py-2 text-sm font-bold text-fucsia-hondo">{error}</p>}
      <button disabled={cargando} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-fucsia text-base font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-hondo disabled:opacity-60">
        <LogIn className="size-5" aria-hidden="true" />
        {cargando ? "Entrando…" : "Entrar al panel"}
      </button>
      <p className="text-sm"><Link href="/recuperar" className="font-bold text-fucsia-hondo underline-offset-4 hover:underline">¿Olvidaste tu clave?</Link></p>
    </form>
  );
}
