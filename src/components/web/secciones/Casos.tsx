import { Building2, GraduationCap, HeartPulse, Map, Store, Utensils, Users } from "lucide-react";
import { Seccion, Tarjeta } from "../Seccion";

// Casos de uso por rol: describen qué puede hacer cada persona, no son testimonios.
const CASOS = [
  { icono: Utensils, rol: "Dueño de restaurante", texto: "Un QR por mesa que lleva a la carta del día. Cambias platos y precios desde el celular, sin reimprimir.", cifra: "Carta digital" },
  { icono: Store, rol: "Comerciante del mercado", texto: "Un código en el puesto que abre WhatsApp con «Quiero hacer un pedido» ya escrito.", cifra: "Pedidos por WhatsApp" },
  { icono: Building2, rol: "Organizador de ferias", texto: "Un código por stand y una campaña por feria: ves qué punto recibió más visitas cada día.", cifra: "Campañas y reportes" },
  { icono: GraduationCap, rol: "Instituto o academia", texto: "El volante de matrícula apunta al formulario vigente; al cerrar la inscripción cambias el destino.", cifra: "Destino editable" },
  { icono: HeartPulse, rol: "Consultorio", texto: "Un código en recepción con horarios y botón de cita por WhatsApp. Sin guardar datos de pacientes.", cifra: "Horarios al día" },
  { icono: Map, rol: "Guía de turismo", texto: "Fichas en cada punto del Casco Viejo con mapa y datos, accesibles desde cualquier celular.", cifra: "Mapa y ficha" },
];

export function Casos() {
  return (
    <Seccion icono={Users} malla="derecha" id="casos" fondo="fondo-rosa" oscuro={false} etiqueta="Casos de uso" titulo="Lo que puede hacer cada" resalte="persona de tu equipo" texto="Ejemplos de uso por rol, pensados para negocios de Santa Cruz.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CASOS.map((c, i) => (
          <Tarjeta key={c.rol} claro indice={i} icono={c.icono} titulo={c.rol} texto={c.texto} pie={<span className="inline-block rounded-full bg-menta px-3 py-1 text-xs font-extrabold text-grafito">{c.cifra}</span>} />
        ))}
      </div>
    </Seccion>
  );
}
