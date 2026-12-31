import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, BarChart3, Clock, Megaphone, MessageSquareText, Plus, QrCode, ScanLine } from "lucide-react";
import { CabeceraPagina } from "@/components/panel/CabeceraPagina";
import { Cifras } from "@/components/panel/Cifras";
import { GraficosInicio } from "@/components/panel/GraficosInicio";
import { leerResumen, variacion } from "@/server/resumen";

export const metadata: Metadata = { title: "Inicio del panel" };
export const dynamic = "force-dynamic";

export default async function Inicio() {
  const r = await leerResumen();
  return (
    <>
      <CabeceraPagina
        grupo="Operación" titulo="Resumen" resalte="del mes" etiqueta="Centro de control" icono={BarChart3}
        texto="Lo que pasó con tus códigos en los últimos 30 días, comparado con los 30 anteriores."
        acciones={
          <>
            <Link href="/panel/escaneos" className="flex h-11 items-center gap-2 rounded-xl border border-grafito/15 bg-white px-4 text-sm font-bold hover:border-fucsia"><ScanLine className="size-4" aria-hidden="true" /> Ver escaneos</Link>
            <Link href="/panel/codigos?nuevo=1" className="flex h-11 items-center gap-2 rounded-xl bg-fucsia px-4 text-sm font-extrabold text-white shadow-md shadow-fucsia/30 hover:bg-fucsia-hondo"><Plus className="size-4" aria-hidden="true" /> Nuevo código</Link>
          </>
        }
      />
      <Cifras
        items={[
          { icono: ScanLine, etiqueta: "Escaneos del mes", valor: r.escaneos30.toLocaleString("es-BO"), variacion: variacion(r.escaneos30, r.escaneosPrev30) },
          { icono: QrCode, etiqueta: "Códigos activos", valor: String(r.codigosActivos), tono: "menta", detalle: `${r.campanasActivas} campañas en marcha` },
          { icono: Clock, etiqueta: "Hora pico", valor: r.horaPico === null ? "Sin datos" : `${String(r.horaPico).padStart(2, "0")}:00`, tono: "grafito", detalle: "Cuando más escanean" },
          { icono: Banknote, etiqueta: "Cobros simulados", valor: `Bs ${r.ingresos30.toLocaleString("es-BO")}`, tono: "menta", detalle: "Aprobados en 30 días (simulado)" },
        ]}
      />
      <GraficosInicio resumen={r} />
      <section className="grid gap-4 md:grid-cols-2">
        <Link href="/panel/consultas" className="group flex items-center gap-4 rounded-2xl border border-grafito/10 bg-white p-5 transition hover:-translate-y-1 hover:border-fucsia hover:shadow-lg">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-fucsia-pastel text-fucsia transition group-hover:scale-110"><MessageSquareText className="size-7" aria-hidden="true" /></span>
          <span><b className="block text-lg">{r.consultasNuevas} consultas nuevas</b><span className="text-sm text-grafito/70">Llegaron por el chat, el formulario o WhatsApp.</span></span>
        </Link>
        <Link href="/panel/campanas" className="group flex items-center gap-4 rounded-2xl border border-grafito/10 bg-white p-5 transition hover:-translate-y-1 hover:border-menta-hondo hover:shadow-lg">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-menta-pastel text-menta-hondo transition group-hover:scale-110"><Megaphone className="size-7" aria-hidden="true" /></span>
          <span><b className="block text-lg">{r.campanasActivas} campañas activas</b><span className="text-sm text-grafito/70">Agrupa tus códigos para comparar resultados.</span></span>
        </Link>
      </section>
    </>
  );
}
