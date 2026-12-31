import type { Metadata } from "next";
import { FileCheck2, Repeat2, ShieldAlert } from "lucide-react";
import { Seccion, Tarjeta } from "@/components/web/Seccion";

export const metadata: Metadata = { title: "Términos" };

const PUNTOS = [
  { icono: FileCheck2, titulo: "Uso permitido", texto: "Puedes crear códigos para tu negocio, tu evento o tu institución. No se permiten códigos que lleven a fraude, suplantación o contenido ilegal." },
  { icono: Repeat2, titulo: "Códigos dinámicos", texto: "El enlace corto de un código dinámico funciona mientras tu cuenta siga activa. Si dejas el plan, conserva el PNG o SVG de los códigos estáticos." },
  { icono: ShieldAlert, titulo: "Demostración", texto: "Los precios en bolivianos y los cobros del panel son simulados: no se hace ningún cargo real." },
];

export default function Terminos() {
  return (
    <div className="pt-16">
      <Seccion fondo="fondo-modulos-oscuro" etiqueta="Legal" titulo="Reglas simples" resalte="para usar QRExpress" texto="Lo esencial en un minuto de lectura.">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {PUNTOS.map((p, i) => <Tarjeta key={p.titulo} indice={i} icono={p.icono} titulo={p.titulo} texto={p.texto} />)}
        </div>
      </Seccion>
    </div>
  );
}
