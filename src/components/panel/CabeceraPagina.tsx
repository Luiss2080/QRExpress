import Link from "next/link";
import { ChevronRight, House, type LucideIcon } from "lucide-react";
import { MallaViva } from "@/components/ui/MallaViva";

type Props = { grupo: string; titulo: string; resalte: string; etiqueta: string; texto: string; icono: LucideIcon; acciones?: React.ReactNode };

/** Banda de módulo: migas, icono grande, etiqueta, título resaltado, texto, acciones y adorno de cuadrícula. */
export function CabeceraPagina({ grupo, titulo, resalte, etiqueta, texto, icono: Icono, acciones }: Props) {
  return (
    <section className="relative isolate animate-aparecer overflow-hidden rounded-3xl border border-grafito/10 bg-linear-to-br from-white via-fucsia-pastel/60 to-menta-pastel p-4 shadow-sm sm:p-6">
      <MallaViva columnas={14} filas={8} className="-top-2 -right-2 hidden h-36 w-64 opacity-60 md:block" />
      <nav aria-label="Miga de pan" className="flex flex-wrap items-center gap-1.5 text-sm text-grafito/70">
        <Link href="/panel" className="flex items-center gap-1.5 font-semibold hover:text-fucsia"><House className="size-4" aria-hidden="true" /> Sistema</Link>
        <ChevronRight className="size-4" aria-hidden="true" />
        <span>{grupo}</span>
        <ChevronRight className="size-4" aria-hidden="true" />
        <b className="text-grafito">{titulo} {resalte}</b>
      </nav>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <span className="relative flex size-20 shrink-0 items-center justify-center">
          {["top-0 left-0 border-t-4 border-l-4 rounded-tl-lg", "top-0 right-0 border-t-4 border-r-4 rounded-tr-lg", "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-lg", "bottom-0 right-0 border-b-4 border-r-4 rounded-br-lg"].map((c) => <i key={c} aria-hidden="true" className={`absolute size-4 border-menta-hondo ${c}`} />)}
          <span className="flex size-14 animate-flotar items-center justify-center rounded-2xl bg-linear-to-br from-fucsia to-fucsia-hondo text-white shadow-lg shadow-fucsia/30"><Icono className="size-8" aria-hidden="true" /></span>
        </span>
        <div className="min-w-0 flex-1 basis-64">
          <p className="text-xs font-extrabold tracking-[0.16em] text-menta-hondo uppercase">{etiqueta}</p>
          <h1 className="font-titulo text-3xl font-extrabold text-grafito sm:text-4xl">{titulo} <em className="text-fucsia not-italic">{resalte}</em></h1>
          <p className="mt-1 text-pretty text-grafito/75">{texto}</p>
        </div>
        {acciones && <div className="flex flex-wrap items-center gap-2">{acciones}</div>}
      </div>
    </section>
  );
}
