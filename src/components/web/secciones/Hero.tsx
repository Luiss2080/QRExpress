import Link from "next/link";
import { ArrowRight, PlayCircle, ScanLine } from "lucide-react";
import { MallaViva } from "@/components/ui/MallaViva";
import { QrVivo } from "@/components/ui/QrVivo";
import { Contador } from "../Contador";
import { Generador } from "../Generador";

const CIFRAS = [
  { valor: 5, sufijo: "", texto: "tipos de código en el generador" },
  { valor: 720, sufijo: " px", texto: "de PNG nítido para imprimir" },
  { valor: 0, sufijo: " datos", texto: "salen de tu navegador al crear" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden fondo-modulos-oscuro px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
      <MallaViva columnas={14} filas={12} className="top-24 -left-4 hidden h-72 w-80 opacity-70 xl:block" />
      <MallaViva columnas={14} filas={12} tono="menta" className="top-40 -right-4 hidden h-72 w-80 opacity-60 xl:block" />
      <figure className="absolute top-36 left-6 -z-10 hidden w-44 -rotate-6 animate-flotar text-center 2xl:block [--giro:-6deg]">
        <QrVivo texto="https://qrexpress.bo/carta" etiqueta="Ejemplo de código de una carta" />
        <figcaption className="mt-2 text-sm font-bold text-white/85">Carta del día</figcaption>
      </figure>
      <figure className="absolute top-44 right-6 -z-10 hidden w-44 rotate-6 animate-flotar text-center [animation-delay:-3s] 2xl:block [--giro:6deg]">
        <QrVivo texto="https://wa.me/59175522261" etiqueta="Ejemplo de código de WhatsApp" />
        <figcaption className="mt-2 text-sm font-bold text-white/85">Pedidos por WhatsApp</figcaption>
      </figure>
      <div className="mx-auto max-w-5xl text-center">
        <p className="mx-auto inline-flex animate-aparecer items-center gap-2 rounded-full border border-menta/40 bg-menta/10 px-4 py-1.5 text-sm font-bold text-menta">
          <ScanLine className="size-4" aria-hidden="true" />
          Hecho en Santa Cruz de la Sierra
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold sm:text-6xl lg:text-7xl">
          <span className="block animate-aparecer">Códigos QR que</span>
          <span className="block animate-aparecer bg-linear-to-r from-fucsia-claro via-fucsia-claro via-40% to-menta bg-clip-text text-transparent [animation-delay:120ms]">cambias sin reimprimir</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl animate-aparecer text-lg text-pretty text-white/85 [animation-delay:240ms] sm:text-xl">
          Crea el código, imprímelo una vez y actualiza su destino cuando quieras. Mide cuántas personas lo escanean, desde qué ciudad y en qué celular.
        </p>
        <div className="mt-8 flex animate-aparecer flex-col items-center justify-center gap-3 [animation-delay:360ms] sm:flex-row">
          <Link href="#generador" className="inline-flex h-14 items-center gap-2 rounded-full bg-fucsia px-8 text-lg font-extrabold shadow-xl shadow-fucsia/40 transition hover:-translate-y-1 hover:bg-fucsia-claro">
            Crear mi código gratis <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
          <Link href="#dinamico" className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-menta px-8 text-lg font-extrabold text-menta transition hover:-translate-y-1 hover:bg-menta hover:text-grafito">
            <PlayCircle className="size-5" aria-hidden="true" /> Ver cómo cambia
          </Link>
        </div>
        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
          {CIFRAS.map((c, i) => (
            <li key={c.texto} className="animate-aparecer rounded-2xl border border-white/15 bg-white/6 px-2 py-3 sm:px-4" style={{ animationDelay: `${480 + i * 100}ms` }}>
              <p className="font-titulo text-xl font-extrabold text-menta sm:text-3xl">
                <Contador valor={c.valor} sufijo={c.sufijo} />
              </p>
              <p className="text-xs text-white/80 sm:text-sm">{c.texto}</p>
            </li>
          ))}
        </ul>
      </div>
      <div id="generador" className="mx-auto mt-14 max-w-5xl scroll-mt-24">
        <Generador />
      </div>
    </section>
  );
}
