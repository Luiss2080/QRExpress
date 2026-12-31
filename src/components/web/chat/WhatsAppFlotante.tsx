"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Ruler, Send, Wifi, X, MessageCircle } from "lucide-react";
import { LogoRed } from "@/components/ui/Redes";
import { EVENTO_WHATSAPP } from "../eventos";
import { Escribiendo } from "./Escribiendo";
import { useFocoAtrapado } from "./useFocoAtrapado";

// Cada opción deja un mensaje listo que la persona puede editar antes de enviarlo.
const CONSULTAS = [
  { icono: BookOpen, etiqueta: "QR para mi carta o menú", mensaje: "Hola QRExpress, quiero un QR para mi carta o menú." },
  { icono: Wifi, etiqueta: "Wifi o acceso de mi local", mensaje: "Hola QRExpress, quiero un QR de wifi para mi local." },
  { icono: MessageCircle, etiqueta: "Pedidos por WhatsApp", mensaje: "Hola QRExpress, quiero recibir pedidos por WhatsApp con un QR." },
  { icono: Ruler, etiqueta: "Imprimir códigos en cantidad", mensaje: "Hola QRExpress, necesito varios códigos para imprimir. Mi plan sería: " },
];
const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Ventana de WhatsApp: opciones, borrador editable que muestra «así llega» y envío con el mensaje armado. */
export function WhatsAppFlotante({ whatsapp }: { whatsapp: string }) {
  const [abierto, setAbierto] = useState(false);
  const [escribiendo, setEscribiendo] = useState(false);
  // El borrador se conserva aunque se cierre sin enviar.
  const [mensaje, setMensaje] = useState("");
  const caja = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const listo = Boolean(mensaje.trim());

  const abrir = useCallback(() => {
    setAbierto(true);
    setEscribiendo(!quieto());
    if (!quieto()) setTimeout(() => setEscribiendo(false), 900);
  }, []);
  const cerrar = useCallback(() => setAbierto(false), []);

  useFocoAtrapado(caja, abierto);
  useEffect(() => {
    window.addEventListener(EVENTO_WHATSAPP, abrir);
    return () => window.removeEventListener(EVENTO_WHATSAPP, abrir);
  }, [abrir]);
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    const fuera = (e: MouseEvent) => { if (!caja.current?.contains(e.target as Node)) cerrar(); };
    document.addEventListener("keydown", tecla);
    document.addEventListener("mousedown", fuera);
    return () => { document.removeEventListener("keydown", tecla); document.removeEventListener("mousedown", fuera); };
  }, [abierto, cerrar]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listo) return;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje.trim())}`, "_blank", "noopener,noreferrer");
    setMensaje("");
    cerrar();
  };

  return (
    <div ref={caja} className="fixed right-3 bottom-3 z-50 flex items-end justify-end sm:right-5 sm:bottom-5">
      {abierto ? (
        <div role="dialog" aria-label="Escribir a QRExpress por WhatsApp" className="flex max-h-[min(34rem,calc(100dvh-2rem))] w-[calc(100vw-1.5rem)] animate-abrir flex-col overflow-hidden rounded-3xl border border-[#25D366]/40 bg-grafito-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9),0_0_60px_-20px_rgb(37_211_102/0.5)] sm:w-96">
          <div className="flex items-center gap-3 bg-linear-to-r from-[#0f3a22] to-grafito-2 px-4 py-3.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-grafito shadow-[0_0_24px_rgb(37_211_102/0.35)]"><LogoRed id="whatsapp" className="size-7" /></span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-extrabold leading-tight">QRExpress</h2>
              <p className="truncate text-xs font-semibold text-[#4ade80]">{escribiendo ? "escribiendo…" : `WhatsApp · +${whatsapp.replace(/(\d{3})(\d{8})/, "$1 $2")}`}</p>
            </div>
            <button onClick={cerrar} aria-label="Cerrar WhatsApp" className="group flex size-9 items-center justify-center rounded-full border border-white/15 hover:border-[#25D366]/60 hover:text-[#4ade80]"><X className="size-4.5 transition group-hover:rotate-90" aria-hidden="true" /></button>
          </div>
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-grafito px-3.5 py-4">
            {escribiendo ? <Escribiendo /> : (
              <>
                <p className="max-w-[90%] animate-abrir rounded-2xl rounded-bl-sm border border-[#25D366]/25 bg-white/8 px-3.5 py-2.5 text-sm leading-relaxed">
                  ¡Hola! Cuéntanos qué código necesitas. <strong className="font-extrabold">¿Sobre qué quieres consultar?</strong>
                </p>
                <div className="flex flex-col gap-2">
                  {CONSULTAS.map(({ icono: Icono, etiqueta, mensaje: texto }, i) => {
                    const elegida = mensaje === texto;
                    return (
                      <button key={etiqueta} type="button" aria-pressed={elegida} onClick={() => { setMensaje(texto); campo.current?.focus({ preventScroll: true }); }} className={`group flex w-full animate-abrir items-center gap-3 rounded-2xl border px-3 py-2 text-left text-sm font-bold transition ${elegida ? "border-[#25D366] bg-[#25D366]/15" : "border-white/10 bg-white/4 hover:border-[#25D366]/60"}`} style={{ animationDelay: `${120 + i * 70}ms` }}>
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-xl transition ${elegida ? "bg-[#25D366] text-grafito" : "bg-[#25D366]/15 text-[#4ade80] group-hover:scale-110"}`}><Icono className="size-4" aria-hidden="true" /></span>
                        <span className="flex-1">{etiqueta}</span>
                        <ArrowRight className="size-3.5 text-white/40 transition group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
                {listo && (
                  <p className="ml-auto max-w-[88%] animate-abrir rounded-2xl rounded-br-sm bg-[#25D366] px-3.5 pt-2.5 pb-1.5 text-sm font-semibold leading-relaxed break-words text-grafito">
                    {mensaje}
                    <span className="mt-0.5 block text-right text-[11px] font-bold text-grafito/70">Así llega a WhatsApp</span>
                  </p>
                )}
              </>
            )}
          </div>
          <form onSubmit={enviar} className="border-t border-white/10 bg-grafito-2 p-3">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-grafito p-1.5 pl-4 focus-within:border-[#25D366]">
              <input ref={campo} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Escribe tu mensaje…" aria-label="Tu mensaje de WhatsApp" className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/50 sm:text-sm" />
              <button type="submit" disabled={!listo} aria-label="Abrir WhatsApp con este mensaje" className={`flex size-10 shrink-0 items-center justify-center rounded-full transition ${listo ? "bg-[#25D366] text-grafito shadow-[0_0_20px_rgb(37_211_102/0.5)] hover:rotate-12 hover:scale-105" : "bg-white/10 text-white/40"}`}><Send className="size-4.5" aria-hidden="true" /></button>
            </div>
          </form>
        </div>
      ) : (
        <button type="button" onClick={abrir} aria-label="Escribir por WhatsApp" className="group relative flex size-16 items-center justify-center rounded-full">
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border-2 border-[#25D366] [animation-duration:2.8s]" />
          <span className="relative flex size-full items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-6px_rgb(37_211_102/0.6)] ring-2 ring-grafito transition group-hover:scale-110"><LogoRed id="whatsapp" className="size-8 transition group-hover:rotate-12" /></span>
          <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 rounded-full border border-[#25D366]/40 bg-grafito-2 px-4 py-2 text-sm font-bold whitespace-nowrap opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">Escríbenos por WhatsApp</span>
        </button>
      )}
    </div>
  );
}
