"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Ruler, Send, Wifi, X, MessageCircle, Wallet } from "lucide-react";
import { Mascota } from "@/components/marca/Mascota";
import { LogoRed } from "@/components/ui/Redes";
import { MEDIR_QR, mensajeParaWhatsApp, responderConEnlace, SALUDO, TEMAS, type Enlace } from "@/data/chat";
import { EVENTO_CHAT } from "../eventos";
import { Escribiendo } from "./Escribiendo";
import { useFocoAtrapado } from "./useFocoAtrapado";
import { VerificadorQr } from "./VerificadorQr";

type Mensaje = { de: "cuadri" | "yo"; texto: string; hora?: string; enlace?: Enlace };
const ahora = () => new Date().toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });
const CLAVE = "qrx-chat";
const ICONOS = { carta: BookOpen, wifi: Wifi, pedidos: MessageCircle, medir: Ruler, precio: Wallet };
const campo = "h-11 w-full rounded-xl border border-white/15 bg-grafito px-3 text-base text-white outline-none placeholder:text-white/45 focus:border-menta sm:text-sm";
const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Chat de Cuadri: respuestas guiadas, «escribiendo», memoria de la charla y paso a WhatsApp con el mensaje armado. */
export function ChatCuadri({ whatsapp, enLinea }: { whatsapp: string; enLinea: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ de: "cuadri", texto: SALUDO }]);
  const [texto, setTexto] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [formulario, setFormulario] = useState(false);
  const [medir, setMedir] = useState(false);
  const [datos, setDatos] = useState({ nombre: "", contacto: "", mensaje: "" });
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState(true);
  const caja = useRef<HTMLElement>(null);
  const fin = useRef<HTMLDivElement>(null);
  const cargado = useRef(false);

  const abrir = useCallback(() => {
    if (!cargado.current) {
      cargado.current = true;
      try {
        const guardado = JSON.parse(sessionStorage.getItem(CLAVE) ?? "null");
        if (Array.isArray(guardado) && guardado.length) setMensajes(guardado);
      } catch { /* sin memoria: se empieza de cero */ }
    }
    setAviso(false);
    setAbierto(true);
  }, []);
  const cerrar = useCallback(() => setAbierto(false), []);

  useFocoAtrapado(caja, abierto);
  useEffect(() => { sessionStorage.setItem(CLAVE, JSON.stringify(mensajes.slice(-30))); }, [mensajes]);
  useEffect(() => { fin.current?.scrollIntoView({ block: "end", behavior: quieto() ? "auto" : "smooth" }); }, [mensajes, formulario, medir, escribiendo, abierto]);
  useEffect(() => {
    window.addEventListener(EVENTO_CHAT, abrir);
    return () => window.removeEventListener(EVENTO_CHAT, abrir);
  }, [abrir]);
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    const fuera = (e: MouseEvent) => { if (!caja.current?.contains(e.target as Node) && !(e.target as Element).closest("[data-chat-boton]")) cerrar(); };
    document.addEventListener("keydown", tecla);
    document.addEventListener("mousedown", fuera);
    return () => { document.removeEventListener("keydown", tecla); document.removeEventListener("mousedown", fuera); };
  }, [abierto, cerrar]);
  useEffect(() => {
    const id = setTimeout(() => setAviso(false), 14000);
    return () => clearTimeout(id);
  }, []);

  /** Cuadri contesta después de un instante, con el indicador de escritura. */
  const contestar = (respuesta: string, despues?: () => void, enlace?: Enlace) => {
    setEscribiendo(true);
    setTimeout(() => {
      setEscribiendo(false);
      setMensajes((m) => [...m, { de: "cuadri", texto: respuesta, hora: ahora(), enlace }]);
      despues?.();
    }, quieto() ? 0 : 800);
  };

  const preguntar = (pregunta: string) => {
    const limpia = pregunta.trim();
    if (!limpia || escribiendo) return;
    setTexto("");
    setMensajes((m) => [...m, { de: "yo", texto: limpia, hora: ahora() }]);
    if (limpia === "Dejar una consulta") return contestar("Con gusto. Déjame tu nombre, un contacto y qué necesitas, y el equipo te responde.", () => setFormulario(true));
    if (limpia === MEDIR_QR) return contestar("Pega el enlace o texto de tu código y lo mido con el mismo generador del sitio.", () => setMedir(true));
    const resp = responderConEnlace(limpia);
    contestar(resp?.texto ?? "Eso lo ve mejor una persona del equipo. Déjame tu consulta o escríbenos por WhatsApp.", () => !resp && setFormulario(true), resp?.enlace);
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    const r = await fetch("/api/consultas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...datos, origen: "chat" }) });
    setEnviando(false);
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      setFormulario(false);
      setDatos({ nombre: "", contacto: "", mensaje: "" });
      contestar("¡Listo! Recibimos tu consulta y te responderemos pronto.");
    } else contestar(j.error ?? "No pude enviarla. Inténtalo otra vez.");
  };

  const aWhatsApp = `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensajeParaWhatsApp(mensajes))}`;
  const nueva = () => { setMensajes([{ de: "cuadri", texto: SALUDO }]); setFormulario(false); setMedir(false); };
  const conTemas = mensajes.length <= 2 && !formulario && !medir;

  return (
    <>
      {abierto && (
        <section ref={caja} role="dialog" aria-label="Chat con Cuadri" className="fixed bottom-24 left-3 z-50 flex max-h-[min(36rem,calc(100dvh-7rem))] w-[calc(100vw-1.5rem)] max-w-sm animate-abrir flex-col overflow-hidden rounded-3xl border border-fucsia/40 bg-grafito-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9),0_0_60px_-20px_rgb(229_23_126/0.5)]">
          <header className="flex items-center gap-3 bg-linear-to-r from-fucsia to-fucsia-hondo px-4 py-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-grafito"><Mascota className="size-8" animo={escribiendo ? "contento" : "normal"} /></span>
            <div className="min-w-0 flex-1">
              <h2 className="font-titulo font-extrabold">Cuadri</h2>
              <p className="flex items-center gap-1.5 text-xs text-white/95">
                <span aria-hidden="true" className={`size-2 rounded-full ${enLinea ? "bg-menta" : "bg-white/50"}`} />
                {escribiendo ? "escribiendo…" : enLinea ? "En línea · al instante" : "Respondo yo; el equipo vuelve mañana"}
              </p>
            </div>
            <button onClick={nueva} aria-label="Empezar una charla nueva" title="Charla nueva" className="rounded-full px-2.5 py-1.5 text-xs font-bold hover:bg-black/25">Nueva</button>
            <button onClick={cerrar} aria-label="Cerrar el chat" className="group flex size-9 items-center justify-center rounded-full hover:bg-black/25"><X className="size-5 transition group-hover:rotate-90" aria-hidden="true" /></button>
          </header>
          <div className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain p-4" role="log" aria-live="polite">
            {mensajes.map((m, i) => (
              <div key={i} className={`flex max-w-[85%] animate-abrir flex-col gap-1.5 ${m.de === "yo" ? "ml-auto items-end" : "items-start"}`}>
                <p className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.de === "yo" ? "rounded-br-sm bg-menta font-semibold text-grafito" : "rounded-bl-sm bg-white/10"}`}>
                  {m.texto}
                  {m.hora && <span className={`mt-1 block text-[10px] tabular-nums ${m.de === "yo" ? "text-grafito/70" : "text-white/55"}`}>{m.hora}</span>}
                </p>
                {m.enlace && (
                  <Link href={m.enlace.href} onClick={cerrar} className="group flex items-center gap-2 rounded-xl border border-menta/40 bg-grafito/60 px-3 py-2 text-xs font-extrabold text-menta transition hover:bg-menta hover:text-grafito">
                    {m.enlace.nombre}<ArrowRight className="size-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
            {escribiendo && <Escribiendo />}
            {conTemas && !escribiendo && (
              <div className="space-y-1.5">
                {TEMAS.map((t, i) => {
                  const Icono = ICONOS[t.icono];
                  return (
                    <button key={t.etiqueta} onClick={() => preguntar(t.pregunta)} className="group flex w-full animate-abrir items-center gap-3 rounded-2xl border border-white/10 bg-grafito/60 px-3 py-2 text-left text-sm font-bold transition hover:border-menta/60" style={{ animationDelay: `${i * 70}ms` }}>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-menta/15 text-menta transition group-hover:scale-110"><Icono className="size-4" aria-hidden="true" /></span>
                      <span className="flex-1">{t.etiqueta}</span>
                      <ArrowRight className="size-3.5 text-white/40 transition group-hover:translate-x-1 group-hover:text-menta" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}
            {medir && <VerificadorQr alMedir={(r) => contestar(r)} />}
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
            {!conTemas && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {["¿Qué es un QR dinámico?", "¿Cuánto cuesta?", "Dejar una consulta"].map((s) => (
                  <button key={s} onClick={() => preguntar(s)} className="rounded-full border border-menta/50 px-3 py-1.5 text-xs font-bold text-menta transition hover:bg-menta hover:text-grafito">{s}</button>
                ))}
                <a href={aWhatsApp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-extrabold text-grafito"><LogoRed id="whatsapp" className="size-3.5" />Seguir por WhatsApp</a>
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); preguntar(texto); }} className="flex gap-2">
              <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe tu pregunta" aria-label="Escribe tu pregunta" className={campo} maxLength={200} />
              <button aria-label="Enviar pregunta" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-menta text-grafito"><Send className="size-4.5" aria-hidden="true" /></button>
            </form>
          </div>
        </section>
      )}
      {!abierto && aviso && (
        <p className="fixed bottom-6 left-24 z-50 flex max-w-52 animate-abrir items-start gap-2 rounded-2xl rounded-bl-sm border border-menta/40 bg-grafito-2 py-2.5 pr-2 pl-3.5 text-sm font-bold shadow-xl shadow-black/50">
          ¿Tu QR se leerá bien? Pregúntame
          <button onClick={() => setAviso(false)} aria-label="Cerrar el aviso" className="rounded-full p-1 text-white/70 hover:text-white"><X className="size-3.5" aria-hidden="true" /></button>
        </p>
      )}
      <button data-chat-boton onClick={() => (abierto ? cerrar() : abrir())} aria-label={abierto ? "Cerrar el chat con Cuadri" : "Abrir el chat con Cuadri"} aria-expanded={abierto} className="group fixed bottom-4 left-4 z-50 flex size-16 items-center justify-center rounded-2xl bg-grafito-2 shadow-xl shadow-black/50 ring-2 ring-fucsia transition hover:scale-110">
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-2xl bg-fucsia/30 [animation-duration:2.8s]" />
        <Mascota className="relative size-11 animate-flotar" />
        <span aria-hidden="true" className="absolute -top-1 -right-1 size-4 animate-pulso rounded-full bg-menta ring-2 ring-grafito" />
      </button>
    </>
  );
}
