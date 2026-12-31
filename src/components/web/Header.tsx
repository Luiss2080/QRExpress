"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogIn, Menu, QrCode, X } from "lucide-react";
import { Logo } from "@/components/marca/Logo";
import { MEGA_CODIGOS, MENU_PRINCIPAL } from "@/data/navegacion";

const CIERRE_MS = 160;

export function Header() {
  const [abierto, setAbierto] = useState(false);
  const [mega, setMega] = useState(false);
  const [bajo, setBajo] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const alDesplazar = () => setBajo(window.scrollY > 40);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega) {
        setMega(false);
        boton.current?.focus();
      } else setAbierto(false);
    };
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, [mega]);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const abrirMega = () => {
    clearTimeout(temporizador.current);
    setMega(true);
  };
  const cerrarMega = () => {
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setMega(false), CIERRE_MS);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${bajo || abierto ? "border-b border-white/10 bg-grafito/90 shadow-lg shadow-black/30 backdrop-blur-lg" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem]">
        <Link href="/" aria-label="QRExpress, inicio">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <div className="relative" onMouseEnter={abrirMega} onMouseLeave={cerrarMega}>
            <button
              ref={boton}
              aria-expanded={mega}
              aria-haspopup="true"
              onClick={() => setMega((v) => !v)}
              className="flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-bold text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              Códigos
              <ChevronDown className={`size-4 transition ${mega ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {mega && (
              <div className="absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-3 animate-abrir">
                <div className="relative rounded-3xl border border-white/15 bg-grafito-2 p-3 shadow-2xl shadow-black/60">
                  <span aria-hidden="true" className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-t border-l border-white/15 bg-grafito-2" />
                  <ul className="grid grid-cols-2 gap-1.5">
                    {MEGA_CODIGOS.map(({ nombre, texto, href, icono: Icono }, i) => (
                      <li key={nombre} className={i === 4 ? "col-span-2" : ""}>
                        <Link href={href} onClick={() => setMega(false)} className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-white/8">
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-menta/15 text-menta transition group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-menta group-hover:text-grafito">
                            <Icono className="size-5" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-extrabold text-white">{nombre}</span>
                            <span className="block text-xs text-white/70">{texto}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl border-t border-menta/15 bg-linear-to-r from-menta/10 via-white/3 to-fucsia/10 px-4 py-3">
                    <p className="flex items-center gap-2.5 text-left text-xs text-white/80">
                      <span aria-hidden="true" className="size-2 shrink-0 animate-pulso rounded-full bg-menta" />
                      Todos los tipos se crean gratis desde la portada.
                    </p>
                    <Link href="/#generador" onClick={() => setMega(false)} className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-fucsia px-4 text-xs font-extrabold transition hover:bg-fucsia-claro">
                      <QrCode className="size-3.5" aria-hidden="true" /> Crear QR
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          {MENU_PRINCIPAL.map((m) => (
            <Link key={m.nombre} href={m.href} className="flex h-11 items-center rounded-full px-4 text-sm font-bold text-white/90 transition hover:bg-white/10 hover:text-white">
              {m.nombre}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-bold transition hover:border-menta hover:text-menta sm:flex">
            <LogIn className="size-4" aria-hidden="true" />
            Ingresar
          </Link>
          <Link href="/#generador" className="hidden h-11 items-center gap-2 rounded-full bg-fucsia px-5 text-sm font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-claro md:flex">
            <QrCode className="size-4" aria-hidden="true" />
            Crear QR
          </Link>
          <button
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex size-11 items-center justify-center rounded-full border border-white/25 lg:hidden"
          >
            {abierto ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {abierto && (
        <nav aria-label="Menú móvil" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-grafito px-4 pt-3 pb-6 lg:hidden">
          <ul className="space-y-1.5 text-center">
            {[...MEGA_CODIGOS.slice(0, 2).map((m) => ({ nombre: m.nombre, href: m.href })), ...MENU_PRINCIPAL, { nombre: "Ingresar al panel", href: "/login" }].map((m) => (
              <li key={m.nombre}>
                <Link href={m.href} onClick={() => setAbierto(false)} className="flex h-12 items-center justify-center rounded-xl bg-white/6 font-bold hover:bg-white/12">
                  {m.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#generador" onClick={() => setAbierto(false)} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-fucsia font-extrabold">
                <QrCode className="size-4" aria-hidden="true" />
                Crear mi QR
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
