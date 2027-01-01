import type { ComponentType, ReactNode } from "react";
import { MallaViva } from "@/components/ui/MallaViva";

type Props = {
  id?: string;
  fondo: string;
  oscuro?: boolean;
  /** Fondo fucsia: etiqueta blanca y parte resaltada en grafito, para que se lean. */
  sobreFucsia?: boolean;
  etiqueta: string;
  titulo: string;
  resalte: string;
  texto?: string;
  /** Icono grande sobre la etiqueta, con las esquinas de localizador del QR. */
  icono?: ComponentType<{ className?: string }>;
  /** Lado de la cuadrícula viva de fondo. */
  malla?: "izquierda" | "derecha";
  children: ReactNode;
  className?: string;
};

/** Sección con fondo creativo y cabecera centrada: etiqueta, título con parte resaltada y descripción. */
export function Seccion({ id, fondo, oscuro = true, sobreFucsia = false, etiqueta, titulo, resalte, texto, icono: Icono, malla = "izquierda", children, className = "" }: Props) {
  return (
    <section id={id} className={`relative isolate scroll-mt-16 overflow-hidden px-4 py-16 sm:px-6 sm:py-20 ${fondo} ${oscuro ? "text-white" : "text-grafito"} ${className}`}>
      <MallaViva columnas={10} filas={8} tono={sobreFucsia ? "grafito" : oscuro ? "mixto" : "fucsia"} className={`top-6 hidden h-56 w-72 opacity-50 lg:block ${malla === "izquierda" ? "-left-6" : "-right-6"}`} />
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-2xl text-center">
          {Icono && (
            <span className="relative mx-auto mb-4 flex size-20 items-center justify-center">
              {["top-0 left-0 border-t-4 border-l-4 rounded-tl-xl", "top-0 right-0 border-t-4 border-r-4 rounded-tr-xl", "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-xl", "bottom-0 right-0 border-b-4 border-r-4 rounded-br-xl"].map((c) => (
                <i key={c} aria-hidden="true" className={`absolute size-5 ${c} ${sobreFucsia ? "border-white" : oscuro ? "border-menta" : "border-fucsia"}`} />
              ))}
              <span className={`flex size-12 animate-flotar items-center justify-center rounded-xl shadow-lg ${sobreFucsia ? "bg-white text-fucsia" : "bg-fucsia text-white shadow-fucsia/40"}`}><Icono className="size-6" /></span>
            </span>
          )}
          <p className={`text-sm font-extrabold tracking-[0.18em] uppercase ${sobreFucsia ? "text-white" : oscuro ? "text-menta" : "text-fucsia-hondo"}`}>{etiqueta}</p>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold sm:text-5xl">
            {titulo} <span className={sobreFucsia ? "text-grafito" : oscuro ? "text-fucsia-claro" : "text-fucsia"}>{resalte}</span>
          </h2>
          {texto && <p className={`mt-4 text-lg text-pretty ${oscuro ? "text-white/85" : "text-grafito/80"}`}>{texto}</p>}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

type TarjetaProps = {
  icono: React.ComponentType<{ className?: string }>;
  titulo: string;
  texto: string;
  indice?: number;
  claro?: boolean;
  pie?: ReactNode;
};

/** Card centrada: icono vectorial animado, título, texto y dato. */
export function Tarjeta({ icono: Icono, titulo, texto, indice = 0, claro = false, pie }: TarjetaProps) {
  return (
    <article
      style={{ animationDelay: `${indice * 80}ms` }}
      className={`group destello flex h-full animate-aparecer flex-col items-center rounded-3xl border p-6 text-center transition duration-300 hover:-translate-y-2 ${claro ? "border-grafito/10 bg-white shadow-lg shadow-fucsia/10 hover:border-fucsia hover:shadow-xl hover:shadow-fucsia/20" : "border-white/15 bg-white/8 backdrop-blur-sm hover:border-menta hover:bg-white/12"}`}
    >
      <span className={`flex size-16 items-center justify-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:animate-brillo ${claro ? "bg-menta-pastel text-menta-hondo group-hover:bg-menta" : "bg-menta/15 text-menta group-hover:bg-menta group-hover:text-grafito"}`}>
        <Icono className="size-8" />
      </span>
      <h3 className="mt-4 text-xl font-extrabold">{titulo}</h3>
      <p className={`mt-2 text-pretty ${claro ? "text-grafito/80" : "text-white/80"}`}>{texto}</p>
      {pie && <div className="mt-auto pt-4">{pie}</div>}
    </article>
  );
}
