"use client";

import { useOpciones } from "../modulos/useOpciones";
import { iconoDeCampo } from "./iconos-campo";
import type { CampoForm } from "../modulos/tipos";

type Props = { c: CampoForm; valor: string; error?: string; alCambiar: (v: string) => void };
const ENTRADA = "h-11 w-full rounded-xl border bg-white pr-3 pl-10 text-sm font-semibold text-grafito transition hover:border-fucsia/50 focus:border-fucsia focus:ring-4 focus:ring-fucsia/15 focus:outline-none";

/** Un campo de formulario según su tipo, con etiqueta, ayuda y mensaje de error. */
export function CampoFormulario({ c, valor, error, alCambiar }: Props) {
  const remotas = useOpciones(c.de);
  const opciones = c.opciones ?? remotas;
  const borde = error ? "border-fucsia" : "border-grafito/15";
  const comun = { "aria-invalid": Boolean(error), "aria-required": c.requerido };
  let control: React.ReactNode;
  if (c.tipo === "enum" || c.tipo === "ref") {
    control = (
      <select {...comun} value={valor} onChange={(e) => alCambiar(e.target.value)} className={`${ENTRADA} ${borde}`}>
        {(c.tipo === "ref" || !c.requerido) && <option value="">{c.tipo === "ref" && !c.requerido ? "Sin asignar" : "Elige una opción"}</option>}
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    );
  } else if (c.tipo === "area") {
    control = <textarea {...comun} rows={3} value={valor} onChange={(e) => alCambiar(e.target.value)} className={`${ENTRADA} h-auto py-2 ${borde}`} />;
  } else if (c.tipo === "bool") {
    control = (
      <button type="button" role="switch" aria-checked={valor === "1"} onClick={() => alCambiar(valor === "1" ? "0" : "1")}
        className={`flex h-11 items-center gap-3 rounded-xl border px-3 text-sm font-bold ${valor === "1" ? "border-menta-hondo/40 bg-menta-pastel text-menta-hondo" : "border-grafito/15 bg-white"}`}>
        <span className={`relative h-6 w-11 rounded-full transition ${valor === "1" ? "bg-menta-hondo" : "bg-grafito/25"}`}><span className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${valor === "1" ? "left-5.5" : "left-0.5"}`} /></span>
        {valor === "1" ? "Sí" : "No"}
      </button>
    );
  } else if (c.tipo === "color") {
    control = (
      <span className={`flex h-11 items-center gap-3 rounded-xl border bg-white px-3 ${borde}`}>
        <input type="color" aria-label={c.etiqueta} value={valor || "#16181d"} onChange={(e) => alCambiar(e.target.value)} className="size-7 cursor-pointer rounded border-0 bg-transparent p-0" />
        <code className="text-sm font-bold">{valor || "#16181d"}</code>
      </span>
    );
  } else {
    const tipo = c.tipo === "fecha" ? "date" : c.tipo === "email" ? "email" : c.tipo === "clave" ? "password" : "text";
    control = <input {...comun} type={tipo} value={valor} autoComplete={c.tipo === "clave" ? "new-password" : "off"} onChange={(e) => alCambiar(e.target.value)} className={`${ENTRADA} ${borde}`} />;
  }
  const Icono = iconoDeCampo(c.nombre, c.tipo);
  const conIcono = c.tipo !== "bool" && c.tipo !== "color";
  return (
    <label className={`group flex min-w-0 flex-col gap-1 text-sm font-extrabold ${c.ancho === "completo" ? "sm:col-span-2" : ""}`}>
      <span>{c.etiqueta}{c.requerido && <span className="text-fucsia" aria-hidden="true"> *</span>}</span>
      {conIcono ? (
        <span className="relative block">
          <Icono className={`pointer-events-none absolute left-3 size-4.5 text-fucsia transition group-focus-within:scale-110 group-focus-within:text-menta-hondo ${c.tipo === "area" ? "top-3" : "top-1/2 -translate-y-1/2"}`} aria-hidden="true" />
          {control}
        </span>
      ) : control}
      {error ? <span role="alert" className="text-xs font-bold text-fucsia-hondo">{error}</span> : c.ayuda && <span className="text-xs font-medium text-grafito/70">{c.ayuda}</span>}
    </label>
  );
}
