"use client";

import { useState } from "react";
import { Building2, Link2, Loader2, Mail, Save, Share2, Phone, MapPin, Clock, Type } from "lucide-react";
import { toast } from "sonner";
import { CAMPOS_CONTACTO, CAMPOS_MARCA, CAMPOS_REDES, validarAjuste, type CampoAjuste } from "@/lib/ajustes-validar";
import { LogoRed } from "@/components/ui/Redes";
import type { RedId } from "@/server/ajustes";

const ICONOS: Record<string, typeof Type> = { nombre_negocio: Type, horario: Clock, correo_contacto: Mail, whatsapp_numero: Phone, direccion: MapPin };

function Campo({ c, valor, error, editable, alCambiar }: { c: CampoAjuste; valor: string; error?: string; editable: boolean; alCambiar: (v: string) => void }) {
  const red = c.clave.startsWith("red_") ? (c.clave.slice(4) as RedId) : null;
  const Icono = ICONOS[c.clave] ?? Link2;
  return (
    <label className="flex flex-col gap-1 text-sm font-extrabold text-grafito">
      {c.etiqueta}{c.requerido && <span className="sr-only"> (obligatorio)</span>}
      <span className="relative">
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fucsia">
          {red ? <LogoRed id={red} className="size-5" /> : <Icono className="size-5" aria-hidden="true" />}
        </span>
        <input value={valor} disabled={!editable} onChange={(e) => alCambiar(e.target.value)} aria-invalid={Boolean(error)}
          placeholder={red ? "https://… (vacío = no se muestra)" : undefined}
          className={`h-12 w-full rounded-xl border bg-white pr-3 pl-11 font-semibold text-grafito ${error ? "border-fucsia" : "border-grafito/15"}`} />
      </span>
      {error ? <span role="alert" className="text-xs font-bold text-fucsia-hondo">{error}</span> : c.ayuda && <span className="text-xs font-medium text-grafito/70">{c.ayuda}</span>}
    </label>
  );
}

function Bloque({ titulo, texto, icono: I, children, dos }: { titulo: string; texto: string; icono: typeof Type; children: React.ReactNode; dos?: boolean }) {
  return (
    <section className="rounded-2xl border border-grafito/10 bg-white p-5 text-grafito shadow-sm">
      <div className="mb-4 flex flex-col items-center gap-1 text-center">
        <span className="flex size-12 items-center justify-center rounded-xl bg-fucsia-pastel text-fucsia"><I className="size-6" aria-hidden="true" /></span>
        <h2 className="text-xl font-extrabold">{titulo}</h2>
        <p className="max-w-md text-sm text-grafito/75">{texto}</p>
      </div>
      <div className={`grid gap-4 ${dos ? "sm:grid-cols-2 [&>:last-child:nth-child(odd)]:sm:col-span-2" : ""}`}>{children}</div>
    </section>
  );
}

/** Datos de marca, contacto y las cinco redes: se guardan en la base y alimentan la web y el pie. */
export function FormularioAjustes({ inicial, editable }: { inicial: Record<string, string>; editable: boolean }) {
  const [valores, setValores] = useState<Record<string, string>>(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [guardando, setGuardando] = useState(false);

  const cambiar = (c: CampoAjuste, v: string) => {
    setValores((x) => ({ ...x, [c.clave]: v }));
    setErrores((x) => ({ ...x, [c.clave]: validarAjuste(c, v) ?? "" }));
  };
  const hayError = Object.values(errores).some(Boolean);

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    const todos = [...CAMPOS_MARCA, ...CAMPOS_CONTACTO, ...CAMPOS_REDES];
    const mal = Object.fromEntries(todos.map((c) => [c.clave, validarAjuste(c, valores[c.clave] ?? "") ?? ""]));
    setErrores(mal);
    if (Object.values(mal).some(Boolean)) return toast.error("Revisa los campos marcados.");
    setGuardando(true);
    const r = await fetch("/api/panel/ajustes", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(valores) });
    const j = await r.json().catch(() => ({}));
    setGuardando(false);
    if (r.ok) toast.success("Ajustes guardados. La web y el pie ya muestran los cambios.");
    else {
      if (j.errores) setErrores(j.errores);
      toast.error(j.error ?? "No se pudo guardar.");
    }
  };

  const bloque = (campos: CampoAjuste[]) => campos.map((c) => <Campo key={c.clave} c={c} valor={valores[c.clave] ?? ""} error={errores[c.clave]} editable={editable} alCambiar={(v) => cambiar(c, v)} />);
  return (
    <form onSubmit={guardar} noValidate className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Bloque titulo="Datos de la marca" texto="Nombre y horario que ve el cliente en la web." icono={Building2}>{bloque(CAMPOS_MARCA)}</Bloque>
        <Bloque titulo="Contacto" texto="Dónde te escriben y te encuentran." icono={Mail}>{bloque(CAMPOS_CONTACTO)}</Bloque>
      </div>
      <Bloque titulo="Redes sociales" texto="TikTok, WhatsApp, Instagram, Facebook y X. Una red sin enlace no se muestra en el login ni en el pie." icono={Share2} dos>{bloque(CAMPOS_REDES)}</Bloque>
      {editable ? (
        <div className="flex justify-center">
          <button type="submit" disabled={guardando || hayError} className="flex h-12 items-center gap-2 rounded-xl bg-fucsia px-8 font-extrabold text-white shadow-md shadow-fucsia/30 hover:bg-fucsia-hondo disabled:opacity-50">
            {guardando ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Save className="size-5" aria-hidden="true" />} Guardar ajustes
          </button>
        </div>
      ) : <p className="text-center text-sm font-bold">Tu rol solo permite ver los ajustes.</p>}
    </form>
  );
}
