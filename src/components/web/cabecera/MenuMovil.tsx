"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, LogIn, QrCode } from "lucide-react";
import { MENUS_HEADER } from "@/data/navegacion";
import { abrirChat } from "../eventos";

/** Menú a pantalla completa para celular: una sección plegable por panel del escritorio. */
export function MenuMovil({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  const [seccion, setSeccion] = useState<string | null>("codigos");
  return (
    <div id="menu-movil" role="dialog" aria-modal="true" aria-label="Menú móvil" inert={!abierto} className={`fixed inset-0 z-[55] flex flex-col overflow-y-auto fondo-modulos-oscuro px-4 pt-20 pb-8 transition duration-300 lg:hidden ${abierto ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}>
      <Link href="/#generador" onClick={cerrar} className="mb-4 flex h-14 items-center justify-center gap-2 rounded-2xl bg-fucsia text-sm font-extrabold tracking-wide uppercase shadow-lg shadow-fucsia/30 active:scale-95">
        <QrCode className="size-5" aria-hidden="true" /> Crear mi QR gratis
      </Link>
      <div className="space-y-2">
        {MENUS_HEADER.map((m) => {
          const Icono = m.icono;
          const activa = seccion === m.id;
          return (
            <div key={m.id} className="rounded-2xl border border-white/12 bg-grafito/70">
              <button type="button" aria-expanded={activa} aria-controls={`mov-${m.id}`} onClick={() => setSeccion(activa ? null : m.id)} className="flex h-14 w-full items-center justify-between px-4 text-left">
                <span className="flex items-center gap-3 font-bold"><Icono className="size-5 text-menta" aria-hidden="true" />{m.etiqueta}</span>
                <ChevronDown className={`size-4 text-white/70 transition ${activa ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {activa && (
                <div id={`mov-${m.id}`} className="space-y-3 px-2 pb-3">
                  {m.columnas.map((c) => (
                    <div key={c.titulo}>
                      <p className="mb-1 px-3 text-xs font-bold tracking-[0.16em] text-white/60 uppercase">{c.titulo}</p>
                      {c.items.map(({ nombre, href, icono: I }) => (
                        <Link key={nombre} href={href} onClick={cerrar} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-white/90 active:bg-menta/15">
                          <I className="size-4 text-menta" aria-hidden="true" />{nombre}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mx-auto mt-6 flex w-full max-w-md flex-col gap-3 border-t border-white/12 pt-5">
        <Link href="/login" onClick={cerrar} className="flex h-12 items-center justify-center gap-2.5 rounded-2xl border border-menta/40 font-bold transition hover:bg-menta/10 hover:text-menta">
          <LogIn className="size-4" aria-hidden="true" /> Ingresar al panel
        </Link>
        <button type="button" onClick={() => { cerrar(); abrirChat(); }} className="h-12 rounded-2xl bg-white font-extrabold text-grafito active:scale-95">Hablar con Cuadri</button>
      </div>
    </div>
  );
}
