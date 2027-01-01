"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Bell, CalendarDays, ChevronDown, LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { Logo, Marca } from "@/components/marca/Logo";
import { Mascota } from "@/components/marca/Mascota";
import { modulosVisibles, ROLES, type Rol } from "@/lib/permisos";
import { BuscadorModulos } from "./BuscadorModulos";
import { MallaViva } from "@/components/ui/MallaViva";
import { GRUPOS, type ConteoClave } from "./navegacion";

type Props = { usuario: { nombre: string; email: string; rol: Rol }; conteos: Record<ConteoClave, number>; children: React.ReactNode };

const TONO_GRUPO = {
  fucsia: "bg-fucsia/25 text-fucsia-claro ring-1 ring-fucsia/40",
  menta: "bg-menta/20 text-menta ring-1 ring-menta/40",
  mixto: "bg-linear-to-br from-fucsia/30 to-menta/30 text-white ring-1 ring-white/25",
};

function activo(ruta: string, href: string) {
  return href === "/panel" ? ruta === "/panel" : ruta.startsWith(href);
}

export function PanelShell({ usuario, conteos, children }: Props) {
  const ruta = usePathname();
  const router = useRouter();
  const [plegado, setPlegado] = useState(false);
  const [movil, setMovil] = useState(false);
  const [cerrados, setCerrados] = useState<Record<string, boolean>>({});
  const [perfil, setPerfil] = useState(false);
  const [ahora, setAhora] = useState<Date | null>(null);

  useEffect(() => {
    // Lectura única de datos del navegador tras la hidratación.
    /* eslint-disable react-hooks/set-state-in-effect */
    setPlegado(localStorage.getItem("qr-sidebar") === "plegado");
    setAhora(new Date());
    /* eslint-enable react-hooks/set-state-in-effect */
    const id = setInterval(() => setAhora(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && setPerfil(false);
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, []);

  const visibles = useMemo(() => new Set(modulosVisibles(usuario.rol)), [usuario.rol]);
  const grupos = GRUPOS.map((g) => ({ ...g, items: g.items.filter((i) => visibles.has(i.modulo)) })).filter((g) => g.items.length);
  const actual = grupos.flatMap((g) => g.items).find((i) => activo(ruta, i.href));

  const alternar = () => {
    const v = !plegado;
    setPlegado(v);
    localStorage.setItem("qr-sidebar", v ? "plegado" : "abierto");
  };
  const salir = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };
  const fecha = ahora?.toLocaleDateString("es-BO", { weekday: "short", day: "numeric", month: "short" });
  const hora = ahora?.toLocaleTimeString("es-BO", { hour: "2-digit", minute: "2-digit" });
  const iniciales = usuario.nombre.split(" ").slice(0, 2).map((p) => p[0]).join("");

  return (
    <div className="flex min-h-dvh bg-tiza text-grafito">
      {movil && <button aria-label="Cerrar el menú" onClick={() => setMovil(false)} className="fixed inset-0 z-30 bg-grafito/60 backdrop-blur-sm lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col overflow-hidden bg-linear-to-b from-grafito via-grafito to-[#2a0f22] text-white transition-all duration-300 lg:sticky lg:top-0 lg:h-dvh ${movil ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} ${plegado ? "w-72 lg:w-20" : "w-72"}`}>
        <div className="flex h-18 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4">
          {plegado ? <Marca className="mx-auto hidden size-9 lg:block" /> : null}
          <Link href="/panel" aria-label="QRExpress, inicio del panel" className={plegado ? "lg:hidden" : ""}><Logo /></Link>
          <button onClick={alternar} aria-label={plegado ? "Abrir menú lateral" : "Cerrar menú lateral"} aria-expanded={!plegado} className="hidden size-9 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:flex">
            {plegado ? <PanelLeftOpen className="size-5" aria-hidden="true" /> : <PanelLeftClose className="size-5" aria-hidden="true" />}
          </button>
          <button onClick={() => setMovil(false)} aria-label="Cerrar navegación" className="flex size-9 items-center justify-center rounded-lg hover:bg-white/10 lg:hidden"><X className="size-5" aria-hidden="true" /></button>
        </div>
        <MallaViva columnas={16} filas={10} tono="mixto" className="right-0 bottom-0 h-64 w-72 opacity-25" />
        <nav aria-label="Módulos del panel" className="relative z-10 flex-1 space-y-2 overflow-y-auto p-3">
          {grupos.map((g) => (
            <section key={g.titulo} aria-label={g.titulo}>
              <button onClick={() => setCerrados((c) => ({ ...c, [g.titulo]: !c[g.titulo] }))} aria-expanded={!cerrados[g.titulo]} title={g.titulo} className="group/g flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-white/6">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition group-hover/g:scale-110 ${TONO_GRUPO[g.tono]}`}><g.icono className="size-5" aria-hidden="true" /></span>
                <span className={`min-w-0 flex-1 ${plegado ? "lg:hidden" : ""}`}>
                  <b className="block text-sm">{g.titulo}</b>
                  <small className="block text-xs text-white/65">{g.detalle}</small>
                </span>
                <ChevronDown className={`size-4 text-white/60 transition ${cerrados[g.titulo] ? "-rotate-90" : ""} ${plegado ? "lg:hidden" : ""}`} aria-hidden="true" />
              </button>
              {!cerrados[g.titulo] && (
                <div className="mt-1 space-y-0.5">
                  {g.items.map((i) => {
                    const on = activo(ruta, i.href);
                    const n = i.conteo ? conteos[i.conteo] : undefined;
                    return (
                      <Link key={i.href} href={i.href} onClick={() => setMovil(false)} title={i.texto} aria-current={on ? "page" : undefined} className={`group relative flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${on ? "bg-menta text-grafito shadow-[0_0_24px_rgb(62_230_168/0.5)] before:absolute before:top-2 before:-left-3 before:h-7 before:w-1.5 before:rounded-full before:bg-fucsia" : "text-white/85 hover:translate-x-1 hover:bg-white/8 hover:text-white"}`}>
                        <i.icono className="size-5 shrink-0 transition group-hover:scale-110" aria-hidden="true" />
                        <span className={`flex-1 ${plegado ? "lg:hidden" : ""}`}>{i.texto}</span>
                        {n !== undefined && <span className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${on ? "bg-grafito text-menta" : "bg-white/12"} ${plegado ? "lg:hidden" : ""}`}>{n}</span>}
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </nav>
        <div className={`relative z-10 m-3 flex items-center gap-3 rounded-2xl bg-white/6 p-3 ${plegado ? "lg:hidden" : ""}`}>
          <Mascota className="size-10 shrink-0" />
          <p className="text-xs text-white/80">Cuadri vigila tus códigos: pausa los que no usas para no gastar escaneos.</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-18 items-center gap-3 border-b border-grafito/10 bg-white/90 px-4 backdrop-blur-md sm:px-6">
          <button onClick={() => setMovil(true)} aria-label="Abrir navegación" className="flex size-11 items-center justify-center rounded-xl border border-grafito/15 lg:hidden"><Menu className="size-5" aria-hidden="true" /></button>
          <div className="hidden min-w-0 items-center gap-3 md:flex">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-menta-pastel text-menta-hondo">{actual ? <actual.icono className="size-5" aria-hidden="true" /> : null}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2"><b className="truncate">Panel de QRExpress</b><span className="rounded-full bg-fucsia-pastel px-2.5 py-0.5 text-[11px] whitespace-nowrap font-extrabold tracking-wide text-fucsia-hondo uppercase">{actual?.texto ?? "Panel"}</span></div>
              <small className="text-grafito/70">Centro de control de tus códigos</small>
            </div>
          </div>
          <BuscadorModulos rol={usuario.rol} />
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl bg-grafito/5 px-3 py-2 text-sm font-semibold xl:flex" suppressHydrationWarning>
              <CalendarDays className="size-4 text-fucsia" aria-hidden="true" />
              <span className="whitespace-nowrap capitalize">{fecha}</span><i aria-hidden="true" className="h-4 w-px bg-grafito/20" /><time className="whitespace-nowrap">{hora}</time>
            </div>
            {visibles.has("consultas") && (
              <Link href="/panel/consultas" aria-label={`Avisos: ${conteos.consultas} consultas nuevas`} className="relative flex size-11 items-center justify-center rounded-xl border border-grafito/15 hover:border-fucsia">
                <Bell className="size-5" aria-hidden="true" />
                {conteos.consultas > 0 && <span className="absolute -top-1 -right-1 flex min-w-5 items-center justify-center rounded-full bg-fucsia px-1 text-[11px] font-extrabold text-white">{conteos.consultas}</span>}
              </Link>
            )}
            <div className="relative">
              <button onClick={() => setPerfil((v) => !v)} aria-expanded={perfil} aria-haspopup="menu" className="flex h-11 items-center gap-2.5 rounded-xl border border-grafito/15 pr-3 pl-1.5 hover:border-fucsia">
                <span className="flex size-8 items-center justify-center rounded-lg bg-fucsia text-sm font-extrabold text-white">{iniciales}</span>
                <span className="hidden text-left text-sm leading-tight sm:block"><b className="block max-w-32 truncate">{usuario.nombre}</b><small className="text-grafito/70">{ROLES[usuario.rol]}</small></span>
              </button>
              {perfil && (
                <div role="menu" className="absolute right-0 mt-2 w-60 animate-abrir rounded-2xl border border-grafito/10 bg-white p-2 text-center shadow-2xl">
                  <p className="truncate px-2 pt-2 font-bold">{usuario.nombre}</p>
                  <p className="truncate px-2 pb-2 text-xs text-grafito/70">{usuario.email}</p>
                  <button role="menuitem" onClick={salir} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-grafito font-bold text-white hover:bg-fucsia"><LogOut className="size-4" aria-hidden="true" /> Cerrar sesión</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 space-y-6 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
