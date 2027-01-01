import Link from "next/link";
import { Check, BadgeDollarSign } from "lucide-react";
import { Seccion } from "../Seccion";

const PLANES = [
  { nombre: "Libre", precio: "Bs 0", nota: "para empezar", codigos: "5 códigos dinámicos", escaneos: "1.000 escaneos al mes", extras: ["Generador sin límite", "Panel de estadísticas básico"], destacado: false },
  { nombre: "Negocio", precio: "Bs 79", nota: "al mes", codigos: "50 códigos dinámicos", escaneos: "25.000 escaneos al mes", extras: ["Campañas y carpetas", "Escaneos por ciudad y celular", "Colores y legibilidad"], destacado: true },
  { nombre: "Cadena", precio: "Bs 249", nota: "al mes", codigos: "500 códigos dinámicos", escaneos: "250.000 escaneos al mes", extras: ["Varios usuarios con roles", "Exportación de datos", "Atención prioritaria"], destacado: false },
];

export function Planes() {
  return (
    <Seccion icono={BadgeDollarSign} malla="izquierda" id="planes" fondo="fondo-modulos-oscuro" etiqueta="Planes" titulo="Precios en bolivianos," resalte="sin letra chica" texto="El generador es gratis. Pagas solo cuando necesitas más códigos dinámicos o más escaneos.">
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-3">
        {PLANES.map((p, i) => (
          <article key={p.nombre} style={{ animationDelay: `${i * 90}ms` }} className={`flex animate-aparecer flex-col items-center rounded-3xl border p-7 text-center transition duration-300 hover:-translate-y-2 ${p.destacado ? "border-fucsia bg-linear-to-b from-fucsia/25 to-grafito-2 shadow-2xl shadow-fucsia/25 lg:scale-105" : "border-white/15 bg-white/6"}`}>
            {p.destacado && <span className="mb-3 rounded-full bg-menta px-3 py-1 text-xs font-extrabold text-grafito uppercase">El más elegido para locales</span>}
            <h3 className="text-2xl font-extrabold">{p.nombre}</h3>
            <p className="mt-3 font-titulo text-5xl font-extrabold whitespace-nowrap text-menta">{p.precio}</p>
            <p className="text-sm text-white/75">{p.nota}</p>
            <ul className="mt-6 mb-7 w-full space-y-2.5 text-left">
              {[p.codigos, p.escaneos, ...p.extras].map((t) => (
                <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 size-5 shrink-0 text-menta" aria-hidden="true" /> {t}</li>
              ))}
            </ul>
            <Link href="/login" className={`mt-auto flex h-12 w-full items-center justify-center rounded-xl font-extrabold transition hover:-translate-y-0.5 ${p.destacado ? "bg-fucsia hover:bg-fucsia-claro" : "border-2 border-menta text-menta hover:bg-menta hover:text-grafito"}`}>
              Elegir {p.nombre}
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-white/75">En esta demostración, los cobros del panel son simulados: no se mueve dinero real.</p>
    </Seccion>
  );
}
