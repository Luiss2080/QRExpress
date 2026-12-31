"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { Mascota } from "@/components/marca/Mascota";
import { LogoRed } from "@/components/ui/Redes";

const EJEMPLOS = ["un QR para mi carta de comidas", "el wifi de mi hostal", "códigos para una feria", "un QR para mi consultorio"];

/** Campo «Necesito…» que arma el mensaje de WhatsApp; Cuadri se alegra cuando empiezas a escribir. */
export function CampoWhatsApp({ numero }: { numero: string }) {
  const [texto, setTexto] = useState("");
  const [ejemplo, setEjemplo] = useState(0);
  const vacio = texto.trim() === "";

  useEffect(() => {
    if (!vacio || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setEjemplo((i) => (i + 1) % EJEMPLOS.length), 2800);
    return () => clearInterval(id);
  }, [vacio]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const mensaje = vacio ? "Hola QRExpress, quiero información." : `Hola QRExpress, necesito ${texto.trim()}`;
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={enviar} className="relative mx-auto w-full max-w-2xl pt-10">
      <Mascota animo={vacio ? "normal" : "contento"} className={`absolute top-0 left-1/2 size-14 -translate-x-1/2 transition ${vacio ? "" : "-translate-y-1 scale-110"}`} />
      <div className="flex items-center gap-2 rounded-full border border-menta/50 bg-grafito p-1.5 sm:p-2">
        <label className="flex h-12 min-w-0 flex-1 items-center gap-1.5 pl-4 text-base font-medium">
          <span className="shrink-0 font-extrabold text-menta">Necesito</span>
          <span className="relative min-w-0 flex-1">
            <input value={texto} maxLength={300} onChange={(e) => setTexto(e.target.value)} aria-label="Necesito… cuéntanos qué" className="h-12 w-full border-0 bg-transparent text-white outline-none" />
            {vacio && (
              <span key={ejemplo} aria-hidden="true" className="pointer-events-none absolute inset-0 flex animate-aparecer items-center">
                <span className="truncate text-white/60">{EJEMPLOS[ejemplo]}…</span>
              </span>
            )}
          </span>
        </label>
        <button type="submit" aria-label="Enviar por WhatsApp" className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-menta px-4 text-sm font-extrabold text-grafito transition hover:scale-105 sm:px-6">
          <LogoRed id="whatsapp" className="size-5" />
          <span className="hidden sm:inline">Enviar por WhatsApp</span>
          <Send className="size-4 sm:hidden" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
