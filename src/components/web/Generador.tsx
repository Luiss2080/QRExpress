"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Link2, Mail, MessageCircle, ShieldCheck, TriangleAlert, Type, Wifi } from "lucide-react";
import { toast } from "sonner";
import { armarContenido, type TipoGenerador } from "@/lib/contenido-qr";
import { medirLegibilidad } from "@/lib/legibilidad";
import { generateQrDataUrl } from "@/lib/qr-utils";

const TIPOS: { id: TipoGenerador; nombre: string; icono: typeof Link2; etiqueta: string; ayuda: string }[] = [
  { id: "url", nombre: "Enlace", icono: Link2, etiqueta: "Dirección de la página", ayuda: "qrexpress.bo/menu" },
  { id: "whatsapp", nombre: "WhatsApp", icono: MessageCircle, etiqueta: "Número de celular", ayuda: "7552 2261" },
  { id: "wifi", nombre: "Wifi", icono: Wifi, etiqueta: "Nombre de la red", ayuda: "Salon-Equipetrol" },
  { id: "correo", nombre: "Correo", icono: Mail, etiqueta: "Correo de destino", ayuda: "hola@mitienda.bo" },
  { id: "texto", nombre: "Texto", icono: Type, etiqueta: "Mensaje", ayuda: "Atendemos de lunes a sábado" },
];

const PARES = [
  { nombre: "Grafito y blanco", modulo: "#16181d", fondo: "#ffffff" },
  { nombre: "Fucsia y blanco", modulo: "#a80e5a", fondo: "#ffffff" },
  { nombre: "Verde y menta", modulo: "#0b4f39", fondo: "#e4fdf3" },
  { nombre: "Menta sobre grafito", modulo: "#3ee6a8", fondo: "#16181d" },
];

const CLASE_CAMPO =
  "h-12 w-full rounded-xl border border-white/15 bg-grafito/70 px-4 text-base text-white outline-none transition placeholder:text-white/45 focus:border-menta focus:ring-2 focus:ring-menta/30";

const NIVEL = {
  excelente: "bg-menta text-grafito",
  buena: "bg-menta-claro text-grafito",
  arriesgada: "bg-amber-300 text-grafito",
  ilegible: "bg-fucsia text-white",
} as const;

export function Generador() {
  const [tipo, setTipo] = useState<TipoGenerador>("url");
  const [valor, setValor] = useState("qrexpress.bo/menu");
  const [mensaje, setMensaje] = useState("");
  const [clave, setClave] = useState("");
  const [par, setPar] = useState(0);
  const [modulo, setModulo] = useState(PARES[0].modulo);
  const [fondo, setFondo] = useState(PARES[0].fondo);
  const [imagen, setImagen] = useState("");
  const [error, setError] = useState<string | null>(null);

  const contenido = useMemo(() => armarContenido(tipo, { valor, mensaje, clave }), [tipo, valor, mensaje, clave]);
  const legible = useMemo(() => medirLegibilidad(modulo, fondo), [modulo, fondo]);
  const actual = TIPOS.find((t) => t.id === tipo)!;

  useEffect(() => {
    if (!contenido) return;
    let cancelado = false;
    generateQrDataUrl(contenido, { color: { dark: modulo, light: fondo }, width: 720, margin: 2, errorCorrectionLevel: "M" }).then((r) => {
      if (cancelado) return;
      setImagen(r.ok ? r.dataUrl : "");
      setError(r.ok ? null : "Ese texto es demasiado largo para un QR. Acórtalo un poco.");
    });
    return () => {
      cancelado = true;
    };
  }, [contenido, modulo, fondo]);

  const elegirPar = (i: number) => {
    setPar(i);
    setModulo(PARES[i].modulo);
    setFondo(PARES[i].fondo);
  };

  const descargar = () => {
    const a = document.createElement("a");
    a.href = imagen;
    a.download = "codigo-qrexpress.png";
    a.click();
    toast.success("Tu código QR se descargó en PNG");
  };

  const mostrar = contenido && !error ? imagen : "";

  return (
    <div className="grid gap-5 rounded-3xl border border-white/15 bg-grafito-2/85 p-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-6 lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col gap-4 text-left">
        <div role="tablist" aria-label="Tipo de código" className="grid grid-cols-5 gap-1.5 rounded-2xl bg-grafito p-1.5">
          {TIPOS.map(({ id, nombre, icono: Icono }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tipo === id}
              onClick={() => setTipo(id)}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-bold transition ${tipo === id ? "bg-menta text-grafito shadow-md" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
            >
              <Icono className="size-4.5" aria-hidden="true" />
              {nombre}
            </button>
          ))}
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-menta-claro">{actual.etiqueta}</span>
          <input value={valor} onChange={(e) => setValor(e.target.value)} placeholder={actual.ayuda} className={CLASE_CAMPO} maxLength={600} />
        </label>
        {(tipo === "whatsapp" || tipo === "correo") && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-menta-claro">{tipo === "whatsapp" ? "Mensaje inicial (opcional)" : "Asunto (opcional)"}</span>
            <input value={mensaje} onChange={(e) => setMensaje(e.target.value)} className={CLASE_CAMPO} maxLength={200} />
          </label>
        )}
        {tipo === "wifi" && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-menta-claro">Clave de la red (opcional)</span>
            <input value={clave} onChange={(e) => setClave(e.target.value)} className={CLASE_CAMPO} maxLength={63} autoComplete="off" />
          </label>
        )}

        <fieldset>
          <legend className="mb-2 text-sm font-bold text-menta-claro">Colores</legend>
          <div className="flex flex-wrap gap-2">
            {PARES.map((p, i) => (
              <button
                key={p.nombre}
                onClick={() => elegirPar(i)}
                aria-pressed={par === i}
                aria-label={p.nombre}
                title={p.nombre}
                className={`flex h-11 items-center gap-1 rounded-xl border px-2.5 transition ${par === i ? "border-menta bg-white/10" : "border-white/15 hover:border-white/40"}`}
              >
                <span className="size-5 rounded-md ring-1 ring-white/30" style={{ background: p.modulo }} />
                <span className="size-5 rounded-md ring-1 ring-white/30" style={{ background: p.fondo }} />
              </button>
            ))}
            {[
              ["Módulo", modulo, setModulo],
              ["Fondo", fondo, setFondo],
            ].map(([nombre, v, set]) => (
              <label key={nombre as string} className="flex h-11 items-center gap-2 rounded-xl border border-white/15 px-2.5 text-xs font-bold text-white/80">
                {nombre as string}
                <input type="color" value={v as string} onChange={(e) => (set as (x: string) => void)(e.target.value)} className="size-6 cursor-pointer rounded border-0 bg-transparent p-0" />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-auto rounded-2xl border border-white/15 bg-grafito/70 p-3.5" aria-live="polite">
          <div className="flex items-center justify-between gap-2 text-sm font-bold">
            <span className="flex items-center gap-2">
              {legible.nivel === "excelente" || legible.nivel === "buena" ? <ShieldCheck className="size-4.5 text-menta" aria-hidden="true" /> : <TriangleAlert className="size-4.5 text-amber-300" aria-hidden="true" />}
              Legibilidad
            </span>
            <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold uppercase ${NIVEL[legible.nivel]}`}>
              {legible.nivel} · {legible.puntaje}/100
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-linear-to-r from-fucsia via-amber-300 to-menta transition-all duration-500" style={{ width: `${legible.puntaje}%` }} />
          </div>
          <p className="mt-2 text-sm text-white/75">{legible.consejo}</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white/6 p-4 text-center">
        <div className="relative w-full max-w-72 overflow-hidden rounded-2xl p-3 shadow-xl shadow-black/40 ring-4 ring-menta/40" style={{ background: fondo }}>
          {mostrar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mostrar} alt={`Código QR de ${actual.nombre}`} className="aspect-square w-full" />
          ) : (
            <div className="grid aspect-square place-items-center p-6 text-sm font-semibold text-grafito/70" role="alert">
              {error ?? "Escribe algo y tu código aparece aquí."}
            </div>
          )}
          {mostrar && <span aria-hidden="true" className="absolute inset-x-3 h-0.5 animate-barrido rounded-full bg-fucsia shadow-[0_0_12px_3px_rgb(229_23_126/0.7)]" />}
        </div>
        <button
          onClick={descargar}
          disabled={!mostrar}
          className="inline-flex h-12 w-full max-w-72 items-center justify-center gap-2 rounded-xl bg-fucsia px-5 font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-claro disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="size-5" aria-hidden="true" />
          Descargar PNG
        </button>
        <p className="text-xs text-white/65">Se genera en tu navegador: lo que escribes no sale de tu equipo.</p>
      </div>
    </div>
  );
}
