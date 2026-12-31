import Link from "next/link";
import { ArrowRight, CircleUser, LogIn, QrCode } from "lucide-react";
import { PanelDesplegable } from "./PanelDesplegable";
import { abrirChat } from "../eventos";

const OPCIONES = [
  { nombre: "Ingresar al panel", texto: "Tus códigos, escaneos y campañas.", href: "/login", icono: LogIn },
  { nombre: "Crear un QR gratis", texto: "Sin cuenta: lo descargas en PNG o SVG.", href: "/#generador", icono: QrCode },
];

/** Menú de cuenta para visitantes: misma forma que los paneles, con flecha hacia el icono de usuario. */
export function MenuCuenta({ flecha, alEntrar, alSalir, alElegir }: { flecha: number; alEntrar: () => void; alSalir: () => void; alElegir: () => void }) {
  return (
    <PanelDesplegable id="menu-cuenta" etiqueta="Mi cuenta" flecha={flecha} alEntrar={alEntrar} alSalir={alSalir}>
      <div className="w-80 px-5 py-4">
        <h3 className="mb-2 flex items-center gap-2.5 border-b border-menta/25 pb-2.5 text-sm font-extrabold">
          <span className="flex size-7 items-center justify-center rounded-lg bg-menta/15 text-menta"><CircleUser className="size-4" aria-hidden="true" /></span>
          Tu cuenta QRExpress
        </h3>
        <ul>
          {OPCIONES.map(({ nombre, texto, href, icono: Icono }, i) => (
            <li key={nombre} className="animate-abrir" style={{ animationDelay: `${80 + i * 50}ms` }}>
              <Link href={href} onClick={alElegir} className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/8">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-menta transition group-hover:-rotate-6 group-hover:bg-menta group-hover:text-grafito"><Icono className="size-4" aria-hidden="true" /></span>
                <span><span className="block text-sm font-bold">{nombre}</span><span className="block text-xs text-white/70">{texto}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-xl border border-dashed border-menta/30 bg-menta/5 p-3 text-left">
          <p className="text-xs leading-snug text-white/80">¿Solo quieres consultar? No necesitas cuenta.</p>
          <button type="button" onClick={() => { alElegir(); abrirChat(); }} className="group mt-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold text-menta">
            Hablar con Cuadri <ArrowRight className="size-3 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </PanelDesplegable>
  );
}
