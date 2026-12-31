import { CalendarCheck, GraduationCap, HeartPulse, MapPinned, MessageCircle, Store, Utensils, Wifi } from "lucide-react";

const ITEMS = [
  { icono: Utensils, texto: "Cartas de restaurante" },
  { icono: MessageCircle, texto: "Pedidos por WhatsApp" },
  { icono: Wifi, texto: "Wifi sin claves a gritos" },
  { icono: Store, texto: "Catálogos de tienda" },
  { icono: CalendarCheck, texto: "Entradas y ferias" },
  { icono: HeartPulse, texto: "Citas de consultorio" },
  { icono: GraduationCap, texto: "Matrícula de institutos" },
  { icono: MapPinned, texto: "Cómo llegar al local" },
];

/** Cinta en movimiento con los usos del código. */
export function Cinta() {
  const fila = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y-4 border-grafito bg-menta py-4 text-grafito" aria-label="Usos de los códigos QR">
      <ul className="flex w-max animate-cinta gap-10 hover:[animation-play-state:paused]" aria-hidden="true">
        {fila.map(({ icono: Icono, texto }, i) => (
          <li key={i} className="flex items-center gap-3 font-titulo text-lg font-extrabold whitespace-nowrap">
            <Icono className="size-6 text-fucsia" />
            {texto}
            <span className="ml-7 size-2.5 rotate-45 bg-fucsia" />
          </li>
        ))}
      </ul>
    </div>
  );
}
