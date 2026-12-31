import Link from "next/link";
import { ArrowLeft, BarChart3, FolderKanban, Repeat } from "lucide-react";
import { Logo } from "@/components/marca/Logo";
import { Mascota } from "@/components/marca/Mascota";
import { Redes } from "@/components/ui/Redes";
import { leerAjustes, redesVisibles } from "@/server/ajustes";
import { EscenaModulos } from "./EscenaModulos";
import { Pestanas } from "./Pestanas";

type Props = { titulo: string; texto: string; pestana?: "ingresar" | "recuperar"; antes?: React.ReactNode; children: React.ReactNode };

const VENTAJAS = [
  { icono: Repeat, titulo: "Cambia destinos", texto: "Sin reimprimir nada." },
  { icono: BarChart3, titulo: "Mide escaneos", texto: "Por día, ciudad y celular." },
  { icono: FolderKanban, titulo: "Ordena campañas", texto: "Agrupa y compara." },
];

/** Acceso a pantalla completa en dos zonas: escena con titular y ventajas, y tarjeta con mascota y formulario. */
export async function CuentaLayout({ titulo, texto, pestana, antes, children }: Props) {
  const redes = redesVisibles(await leerAjustes());
  return (
    <div className="grid min-h-dvh bg-grafito text-white max-lg:grid-rows-[auto_1fr] lg:grid-cols-[1.1fr_1fr]">
      <section className="relative isolate flex flex-col items-center overflow-hidden px-4 pt-5 pb-8 text-center lg:px-12 lg:pb-16" aria-label="Lo que encuentras en tu cuenta">
        <EscenaModulos />
        <div className="flex w-full items-center justify-between">
          <Link href="/" aria-label="QRExpress, inicio"><Logo /></Link>
          <Link href="/" className="flex h-11 items-center gap-2 rounded-full border border-white/35 bg-grafito/60 px-5 text-sm font-bold backdrop-blur transition hover:border-menta hover:bg-menta hover:text-grafito">
            <ArrowLeft className="size-4" aria-hidden="true" /> Ir a la web
          </Link>
        </div>
        <div className="my-auto w-full max-w-2xl py-8 max-lg:hidden">
          <p className="animate-aparecer text-sm font-extrabold tracking-[0.2em] text-menta uppercase">Tu espacio QRExpress</p>
          <p className="mt-4 font-titulo text-6xl leading-[1.02] font-extrabold tracking-tight xl:text-7xl">
            <span className="block animate-aparecer">Tus códigos,</span>
            <span className="block animate-aparecer text-fucsia-claro [animation-delay:120ms]">siempre al día</span>
          </p>
          <ul className="mt-9 grid grid-cols-3 gap-3">
            {VENTAJAS.map(({ icono: Icono, titulo: t, texto: d }, i) => (
              <li key={t} style={{ animationDelay: `${300 + i * 110}ms` }} className="group animate-aparecer rounded-3xl border border-white/20 bg-grafito/80 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-menta">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-menta/15 text-menta transition duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icono className="size-6" aria-hidden="true" />
                </span>
                <span className="mt-3 block font-titulo text-lg font-bold">{t}</span>
                <span className="mt-1 block text-sm text-white/85">{d}</span>
              </li>
            ))}
          </ul>
          {redes.length > 0 && <p className="mt-8 font-bold">Síguenos</p>}
          <Redes redes={redes} className="mt-3" />
        </div>
      </section>

      <section className="relative isolate flex items-center justify-center overflow-hidden bg-linear-to-br from-fucsia-hondo via-grafito-2 to-grafito px-4 pt-20 pb-12" aria-labelledby="titulo-acceso">
        <div className="relative w-full max-w-[29rem] animate-abrir rounded-[2rem] border-t-8 border-menta bg-white px-5 pt-14 pb-7 text-center text-grafito shadow-2xl shadow-black/50 sm:px-8">
          <span className="absolute -top-12 left-1/2 flex size-24 -translate-x-1/2 items-center justify-center rounded-3xl bg-grafito shadow-xl ring-4 ring-white">
            <Mascota className="size-16" />
          </span>
          <h1 id="titulo-acceso" className="font-titulo text-3xl font-extrabold tracking-tight">{titulo}</h1>
          <p className="mt-1.5 text-pretty text-grafito/75">{texto}</p>
          {pestana && <Pestanas activa={pestana} />}
          <div className="mt-5">
            {antes}
            {children}
          </div>
          <Redes redes={redes} className="mt-6 border-t border-grafito/10 pt-5 lg:hidden" />
        </div>
      </section>
    </div>
  );
}
