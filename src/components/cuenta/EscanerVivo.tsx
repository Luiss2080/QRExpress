import { ScanLine } from "lucide-react";
import { QrVivo } from "@/components/ui/QrVivo";

/** Pieza del rubro en el acceso: un celular que lee un código real y anota el escaneo. */
export function EscanerVivo() {
  return (
    <div aria-hidden="true" className="relative mx-auto flex w-40 shrink-0 animate-flotar flex-col items-center [--giro:-5deg]">
      <div className="w-full rounded-[1.75rem] border-4 border-white/80 bg-grafito p-2.5 shadow-2xl shadow-fucsia/30">
        <span className="mx-auto mb-2 block h-1.5 w-12 rounded-full bg-white/40" />
        <QrVivo texto="https://qrexpress.bo" className="aspect-square w-full !rounded-2xl !p-2" etiqueta="Código de muestra" />
        <span className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-menta py-1.5 text-xs font-extrabold text-grafito"><ScanLine className="size-4" /> Leyendo…</span>
      </div>
      <span className="absolute top-6 -right-12 animate-pulso rounded-full bg-fucsia px-3 py-1 text-xs font-extrabold text-white shadow-lg">+1 escaneo</span>
    </div>
  );
}
