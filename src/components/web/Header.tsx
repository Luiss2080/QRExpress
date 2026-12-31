"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, QrCode, UserRound, X } from "lucide-react";
import { Logo } from "@/components/marca/Logo";
import { MENUS_HEADER } from "@/data/navegacion";
import { MenuCuenta } from "./cabecera/MenuCuenta";
import { MenuMovil } from "./cabecera/MenuMovil";
import { PanelMenu } from "./cabecera/PanelMenu";
import { abrirWhatsApp } from "./eventos";

const CIERRE_MS = 160;
const ENLACES = [
  { nombre: "Planes", href: "/#planes" },
  { nombre: "Preguntas", href: "/#preguntas" },
];

type Datos = { whatsapp: string; horario: string; direccion: string };

export function Header({ whatsapp, horario, direccion }: Datos) {
  const [movil, setMovil] = useState(false);
  const [abierto, setAbierto] = useState<string | null>(null);
  const [flecha, setFlecha] = useState(0);
  const [bajo, setBajo] = useState(false);
  const pathname = usePathname();
  const [ruta, setRuta] = useState(pathname);
  // Al cambiar de página se cierra todo.
  if (ruta !== pathname) { setRuta(pathname); setAbierto(null); setMovil(false); }
  const temporizador = useRef<ReturnType<typeof setTimeout>>(undefined);
  const barra = useRef<HTMLElement>(null);
  const botones = useRef<Record<string, HTMLButtonElement | null>>({});

  const abrir = useCallback((id: string) => {
    clearTimeout(temporizador.current);
    const b = botones.current[id]?.getBoundingClientRect();
    const h = barra.current?.getBoundingClientRect();
    if (b && h) setFlecha(Math.round(b.left + b.width / 2 - (h.left + h.width / 2)));
    setAbierto(id);
  }, []);
  const cerrarConRetraso = () => {
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setAbierto(null), CIERRE_MS);
  };
  const cerrarYa = () => { clearTimeout(temporizador.current); setAbierto(null); };

  useEffect(() => {
    const alDesplazar = () => setBajo(window.scrollY > 40);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);


  // El menú móvil bloquea el fondo y devuelve el foco al botón al cerrarse.
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", movil);
    return () => document.body.classList.remove("overflow-hidden");
  }, [movil]);

  useEffect(() => {
    if (!abierto && !movil) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (abierto) { botones.current[abierto]?.focus(); cerrarYa(); } else setMovil(false);
    };
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, [abierto, movil]);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const boton = "relative flex h-11 items-center gap-1 px-3 text-sm font-bold whitespace-nowrap transition-colors";
  const menuActivo = MENUS_HEADER.find((m) => m.id === abierto);

  return (
    <>
    <header ref={barra} className={`fixed inset-x-0 top-0 z-[60] transition duration-300 ${bajo || movil ? "border-b border-white/10 bg-grafito/90 shadow-lg shadow-black/30 backdrop-blur-lg" : "bg-transparent"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${bajo ? "h-14" : "h-16 lg:h-[4.5rem]"}`}>
        <Link href="/" aria-label="QRExpress, inicio" onClick={() => setMovil(false)} className="transition hover:scale-[1.03]">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center lg:flex">
          {MENUS_HEADER.map((m) => {
            const activo = abierto === m.id;
            return (
              <div key={m.id} onMouseEnter={() => abrir(m.id)} onMouseLeave={cerrarConRetraso}>
                <button
                  ref={(n) => { botones.current[m.id] = n; }}
                  type="button"
                  aria-expanded={activo}
                  aria-controls={`menu-${m.id}`}
                  onClick={() => (activo ? cerrarYa() : abrir(m.id))}
                  className={`${boton} ${activo ? "text-white" : "text-white/85 hover:text-white"}`}
                >
                  {m.etiqueta}
                  <ChevronDown className={`size-3.5 transition duration-300 ${activo ? "rotate-180 text-menta" : ""}`} aria-hidden="true" />
                  <span aria-hidden="true" className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-menta transition duration-300 ${activo ? "scale-x-100" : "scale-x-0"}`} />
                </button>
              </div>
            );
          })}
          {ENLACES.map((e) => (
            <Link key={e.nombre} href={e.href} className={`${boton} text-white/85 hover:text-white`}>{e.nombre}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block" onMouseEnter={() => abrir("cuenta")} onMouseLeave={cerrarConRetraso}>
            <button
              ref={(n) => { botones.current.cuenta = n; }}
              type="button"
              aria-expanded={abierto === "cuenta"}
              aria-controls="menu-cuenta"
              aria-label="Mi cuenta: ingresar o crear un código"
              onClick={() => (abierto === "cuenta" ? cerrarYa() : abrir("cuenta"))}
              className={`flex size-11 items-center justify-center rounded-full border transition hover:scale-105 ${abierto === "cuenta" ? "border-menta bg-menta/10 text-menta" : "border-white/25 text-white/90 hover:border-menta/70 hover:text-menta"}`}
            >
              <UserRound className="size-5" aria-hidden="true" />
            </button>
          </div>
          <Link href="/#generador" className="group relative hidden h-11 items-center gap-2 overflow-hidden rounded-full bg-fucsia px-5 text-sm font-extrabold text-white shadow-lg shadow-fucsia/30 transition hover:-translate-y-0.5 hover:bg-fucsia-claro md:flex">
            <QrCode className="size-4 transition group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" />
            Crear QR
            <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-full" />
          </Link>
          <button type="button" onClick={() => setMovil((v) => !v)} aria-expanded={movil} aria-controls="menu-movil" aria-label={movil ? "Cerrar menú" : "Abrir menú"} className="flex size-11 items-center justify-center rounded-full border border-white/25 transition active:scale-95 lg:hidden">
            {movil ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="hidden lg:block">
        {menuActivo && (
          <PanelMenu menu={menuActivo} flecha={flecha} whatsapp={whatsapp} horario={horario} direccion={direccion} alEntrar={() => abrir(menuActivo.id)} alSalir={cerrarConRetraso} alElegir={cerrarYa} alAbrirWhatsApp={() => { cerrarYa(); abrirWhatsApp(); }} />
        )}
        {abierto === "cuenta" && <MenuCuenta flecha={flecha} alEntrar={() => abrir("cuenta")} alSalir={cerrarConRetraso} alElegir={cerrarYa} />}
      </div>
    </header>
    {/* Fuera de la cabecera: su desenfoque haría que el menú no cubriera la pantalla. */}
    <MenuMovil abierto={movil} cerrar={() => setMovil(false)} />
    </>
  );
}
