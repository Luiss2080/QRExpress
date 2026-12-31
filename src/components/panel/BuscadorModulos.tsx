"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { modulosVisibles, type Rol } from "@/lib/permisos";
import { GRUPOS } from "./navegacion";

/** Buscador de módulos: se abre con Ctrl K, se mueve con flechas y se cierra con Escape. */
export function BuscadorModulos({ rol }: { rol: Rol }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const entrada = useRef<HTMLInputElement>(null);
  const id = useId();

  const items = useMemo(() => {
    const ok = new Set(modulosVisibles(rol));
    const todos = GRUPOS.flatMap((g) => g.items.filter((i) => ok.has(i.modulo)).map((i) => ({ ...i, grupo: g.titulo })));
    const n = q.trim().toLowerCase();
    return n ? todos.filter((i) => `${i.texto} ${i.grupo}`.toLowerCase().includes(n)) : todos;
  }, [rol, q]);

  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAbierto(true);
      }
    };
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, []);
  useEffect(() => {
    if (abierto) entrada.current?.focus();
  }, [abierto]);

  const cerrar = () => {
    setAbierto(false);
    setQ("");
    setSel(0);
  };

  const ir = (href: string) => {
    cerrar();
    router.push(href);
  };

  return (
    <>
      <button onClick={() => setAbierto(true)} aria-label="Buscar módulo (Ctrl K)" className="hidden h-11 w-full max-w-xs items-center gap-2.5 rounded-xl border border-grafito/15 bg-white px-3 text-sm text-grafito/70 transition hover:border-fucsia sm:flex">
        <Search className="size-4" aria-hidden="true" />
        <span className="flex-1 text-left">Buscar módulo…</span>
        <kbd className="rounded-md bg-grafito/8 px-1.5 py-0.5 text-xs font-bold">Ctrl K</kbd>
      </button>
      <button onClick={() => setAbierto(true)} aria-label="Buscar módulo" className="flex size-11 items-center justify-center rounded-xl border border-grafito/15 sm:hidden"><Search className="size-5" aria-hidden="true" /></button>
      {abierto && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-grafito/60 p-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && cerrar()}>
          <div role="dialog" aria-modal="true" aria-label="Buscar módulo" className="w-full max-w-lg animate-abrir overflow-hidden rounded-3xl bg-white shadow-2xl"
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.stopPropagation(); cerrar(); }
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(items.length - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter" && items[sel]) ir(items[sel].href);
            }}>
            <div className="flex items-center gap-3 border-b border-grafito/10 px-4">
              <Search className="size-5 text-fucsia" aria-hidden="true" />
              <input ref={entrada} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} placeholder="Ir a… códigos, campañas, usuarios" aria-label="Buscar módulo" aria-controls={id} className="h-14 flex-1 bg-transparent text-base outline-none" />
            </div>
            <ul id={id} role="listbox" className="max-h-80 overflow-y-auto p-2">
              {items.length === 0 && <li className="p-6 text-center text-grafito/70">No hay un módulo con ese nombre.</li>}
              {items.map((i, n) => (
                <li key={i.href} role="option" aria-selected={n === sel}>
                  <button onClick={() => ir(i.href)} onMouseEnter={() => setSel(n)} className={`flex h-13 w-full items-center gap-3 rounded-xl px-3 text-left ${n === sel ? "bg-menta-pastel" : ""}`}>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-fucsia-pastel text-fucsia"><i.icono className="size-5" aria-hidden="true" /></span>
                    <span className="flex-1"><b className="block text-sm">{i.texto}</b><small className="text-grafito/70">{i.grupo}</small></span>
                    {n === sel && <CornerDownLeft className="size-4 text-grafito/60" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
