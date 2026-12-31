"use client";

import { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";
import { Mascota } from "@/components/marca/Mascota";
import { LogoRed } from "@/components/ui/Redes";
import { responder, SALUDO, SUGERENCIAS } from "@/data/chat";

type Mensaje = { de: "cuadri" | "yo"; texto: string };

/** Mascota con chat a la izquierda y botón de WhatsApp a la derecha. */
export function MascotaChat({ whatsapp }: { whatsapp: string }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ de: "cuadri", texto: SALUDO }]);
  const [texto, setTexto] = useState("");
  const [formulario, setFormulario] = useState(false);
  const [datos, setDatos] = useState({ nombre: "", contacto: "", mensaje: "" });
  const [enviando, setEnviando] = useState(false);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => fin.current?.scrollIntoView({ block: "end" }), [mensajes, formulario, abierto]);
  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  const preguntar = (pregunta: string) => {
    const limpia = pregunta.trim();
    if (!limpia) return;
    if (limpia === "Dejar una consulta") {
      setMensajes((m) => [...m, { de: "yo", texto: limpia }, { de: "cuadri", texto: "Con gusto. Déjame tu nombre, un contacto y qué necesitas, y el equipo te responde." }]);
      setFormulario(true);
      return;
    }
    const resp = responder(limpia);
    setMensajes((m) => [
      ...m,
      { de: "yo", texto: limpia },
      { de: "cuadri", texto: resp ?? "Eso lo ve mejor una persona del equipo. Puedes dejarme tu consulta o escribirnos por WhatsApp." },
    ]);
    if (!resp) setFormulario(true);
    setTexto("");
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    const r = await fetch("/api/consultas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...datos, origen: "chat" }) });
    setEnviando(false);
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      setMensajes((m) => [...m, { de: "cuadri", texto: "¡Listo! Recibimos tu consulta y te responderemos pronto." }]);
      setFormulario(false);
      setDatos({ nombre: "", contacto: "", mensaje: "" });
    } else {
      setMensajes((m) => [...m, { de: "cuadri", texto: j.error ?? "No pude enviarla. Inténtalo otra vez." }]);
    }
  };

  const campo = "h-11 w-full rounded-xl border border-white/15 bg-grafito px-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-menta";

  return (
    <>
      {abierto && (
        <section aria-label="Chat con Cuadri" className="fixed bottom-24 left-3 z-50 flex max-h-[min(34rem,calc(100dvh-7rem))] w-[calc(100vw-1.5rem)] max-w-sm animate-abrir flex-col overflow-hidden rounded-3xl border border-white/15 bg-grafito-2 shadow-2xl shadow-black/60">
          <header className="flex items-center gap-3 bg-linear-to-r from-fucsia to-fucsia-hondo px-4 py-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-grafito"><Mascota className="size-8" /></span>
            <div className="flex-1">
              <p className="font-titulo font-extrabold">Cuadri</p>
              <p className="text-xs text-white/90">Te ayuda con tus códigos QR</p>
            </div>
            <button onClick={() => setAbierto(false)} aria-label="Cerrar el chat" className="flex size-9 items-center justify-center rounded-full hover:bg-black/25">
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>
          <div className="flex-1 space-y-2.5 overflow-y-auto p-4" role="log" aria-live="polite">
            {mensajes.map((m, i) => (
              <p key={i} className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.de === "yo" ? "ml-auto rounded-br-sm bg-menta font-semibold text-grafito" : "rounded-bl-sm bg-white/10"}`}>
                {m.texto}
              </p>
            ))}
            {formulario && (
              <form onSubmit={enviar} className="space-y-2 rounded-2xl bg-white/6 p-3">
                <input required minLength={2} placeholder="Tu nombre" aria-label="Tu nombre" value={datos.nombre} onChange={(e) => setDatos({ ...datos, nombre: e.target.value })} className={campo} />
                <input required minLength={6} placeholder="Celular o correo" aria-label="Celular o correo" value={datos.contacto} onChange={(e) => setDatos({ ...datos, contacto: e.target.value })} className={campo} />
                <textarea required minLength={5} placeholder="¿Qué necesitas?" aria-label="¿Qué necesitas?" value={datos.mensaje} onChange={(e) => setDatos({ ...datos, mensaje: e.target.value })} rows={2} className={`${campo} h-auto py-2`} />
                <button disabled={enviando} className="h-11 w-full rounded-xl bg-fucsia font-extrabold disabled:opacity-60">{enviando ? "Enviando…" : "Enviar consulta"}</button>
              </form>
            )}
            <div ref={fin} />
          </div>
          <div className="space-y-2.5 border-t border-white/10 p-3">
            <div className="flex flex-wrap justify-center gap-1.5">
              {SUGERENCIAS.map((s) => (
                <button key={s} onClick={() => preguntar(s)} className="rounded-full border border-menta/50 px-3 py-1.5 text-xs font-bold text-menta transition hover:bg-menta hover:text-grafito">{s}</button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); preguntar(texto); }} className="flex gap-2">
              <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe tu pregunta" aria-label="Escribe tu pregunta" className={campo} maxLength={200} />
              <button aria-label="Enviar pregunta" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-menta text-grafito"><Send className="size-4.5" aria-hidden="true" /></button>
            </form>
          </div>
        </section>
      )}
      <button onClick={() => setAbierto((v) => !v)} aria-label={abierto ? "Cerrar el chat con Cuadri" : "Abrir el chat con Cuadri"} aria-expanded={abierto} className="fixed bottom-4 left-4 z-50 flex size-16 animate-flotar items-center justify-center rounded-2xl bg-grafito-2 shadow-xl shadow-black/50 ring-2 ring-fucsia transition hover:scale-110">
        <Mascota className="size-11" />
        <span aria-hidden="true" className="absolute -top-1 -right-1 size-4 animate-pulso rounded-full bg-menta ring-2 ring-grafito" />
      </button>
      <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hola QRExpress, quiero información.")}`} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed right-4 bottom-4 z-50 flex size-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/50 transition hover:scale-110">
        <LogoRed id="whatsapp" className="size-8" />
      </a>
    </>
  );
}
