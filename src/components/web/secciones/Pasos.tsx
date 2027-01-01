import { BarChart3, Download, Palette, PenLine, ListOrdered } from "lucide-react";
import { Seccion } from "../Seccion";

const PASOS = [
  { icono: PenLine, titulo: "Escribe lo que quieres compartir", texto: "Un enlace, un número de WhatsApp, el wifi o un aviso. El generador arma el formato exacto." },
  { icono: Palette, titulo: "Elige colores que se lean", texto: "El medidor de legibilidad compara módulo y fondo y te avisa antes de imprimir un código que falla." },
  { icono: Download, titulo: "Descarga en PNG nítido", texto: "720 píxeles, listo para menú, vidriera, factura o volante. Sin marca de agua." },
  { icono: BarChart3, titulo: "Cambia y mide desde el panel", texto: "Con cuenta, tu código pasa a dinámico: cambias el destino y ves escaneos por día, ciudad y celular." },
];

export function Pasos() {
  return (
    <Seccion icono={ListOrdered} malla="izquierda" id="pasos" fondo="fondo-pizarra" etiqueta="Cómo funciona" titulo="De la idea al código en" resalte="cuatro pasos">
      <ol className="relative mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        <span aria-hidden="true" className="absolute top-10 right-[12%] left-[12%] hidden h-1 rounded bg-linear-to-r from-fucsia via-menta to-fucsia opacity-50 lg:block" />
        {PASOS.map(({ icono: Icono, titulo, texto }, i) => (
          <li key={titulo} style={{ animationDelay: `${i * 100}ms` }} className="group relative animate-aparecer rounded-3xl border border-white/15 bg-grafito/80 p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-fucsia">
            <span className="relative mx-auto flex size-20 items-center justify-center rounded-2xl bg-linear-to-br from-fucsia to-fucsia-hondo shadow-lg shadow-fucsia/40 transition group-hover:rotate-6 group-hover:scale-110">
              <Icono className="size-9" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-lg bg-menta font-titulo font-extrabold text-grafito">{i + 1}</span>
            </span>
            <h3 className="mt-5 text-xl font-extrabold">{titulo}</h3>
            <p className="mt-2 text-pretty text-white/80">{texto}</p>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
