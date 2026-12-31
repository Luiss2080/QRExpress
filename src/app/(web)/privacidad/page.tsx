import type { Metadata } from "next";
import { Database, EyeOff, QrCode } from "lucide-react";
import { Seccion, Tarjeta } from "@/components/web/Seccion";

export const metadata: Metadata = { title: "Privacidad" };

const PUNTOS = [
  { icono: QrCode, titulo: "El generador no guarda nada", texto: "Lo que escribes en el generador de la portada (enlaces, claves de wifi, mensajes) se queda en tu navegador. No se envía a ningún servidor." },
  { icono: Database, titulo: "Con cuenta, guardamos lo necesario", texto: "Tus códigos dinámicos, su destino y los escaneos (fecha, ciudad aproximada y tipo de celular) se guardan en la base de QRExpress para mostrarte estadísticas." },
  { icono: EyeOff, titulo: "Sin venta de datos", texto: "No vendemos ni compartimos tus datos. Las consultas del chat y del formulario solo las lee el equipo para responderte." },
];

export default function Privacidad() {
  return (
    <div className="pt-16">
      <Seccion fondo="fondo-modulos-oscuro" etiqueta="Legal" titulo="Tu información," resalte="en claro" texto="Esta es una demostración: los cobros son simulados y los datos del panel son de ejemplo.">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {PUNTOS.map((p, i) => <Tarjeta key={p.titulo} indice={i} icono={p.icono} titulo={p.titulo} texto={p.texto} />)}
        </div>
      </Seccion>
    </div>
  );
}
