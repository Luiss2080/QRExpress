import Link from "next/link";
import { ChevronRight, House, type LucideIcon } from "lucide-react";

type Props = { grupo: string; titulo: string; resalte: string; etiqueta: string; texto: string; icono: LucideIcon; acciones?: React.ReactNode };

/** Migas, icono, etiqueta, título resaltado, texto y acciones al abrir cada módulo. */
export function CabeceraPagina({ grupo, titulo, resalte, etiqueta, texto, icono: Icono, acciones }: Props) {
  return (
    <section className="animate-aparecer">
      <nav aria-label="Miga de pan" className="flex flex-wrap items-center gap-1.5 text-sm text-grafito/70">
        <Link href="/panel" className="flex items-center gap-1.5 font-semibold hover:text-fucsia"><House className="size-4" aria-hidden="true" /> Sistema</Link>
        <ChevronRight className="size-4" aria-hidden="true" />
        <span>{grupo}</span>
        <ChevronRight className="size-4" aria-hidden="true" />
        <b className="text-grafito">{titulo} {resalte}</b>
      </nav>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-fucsia to-fucsia-hondo text-white shadow-lg shadow-fucsia/30">
          <Icono className="size-8" aria-hidden="true" />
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
