import { ChevronDown, CircleHelp } from "lucide-react";
import { Seccion } from "../Seccion";

const PREGUNTAS = [
  { p: "¿Qué diferencia hay entre un QR normal y uno dinámico?", r: "El normal guarda el destino dentro del dibujo: si cambia, hay que reimprimir. El dinámico guarda un enlace corto de QRExpress que redirige al destino actual; lo editas cuando quieras y el papel sigue igual." },
  { p: "¿Tengo que crear una cuenta para generar un código?", r: "No. El generador de la portada funciona en tu navegador y descarga el PNG sin registro. La cuenta es para códigos dinámicos, campañas y estadísticas." },
  { p: "¿Qué pasa con mis códigos si dejo de pagar?", r: "Los códigos estáticos del generador siguen funcionando siempre porque no dependen de nosotros. Los dinámicos pasan a pausados si superas el límite del plan." },
  { p: "¿Qué datos guardan de quien escanea?", r: "Solo el momento, el tipo de dispositivo, el sistema y la ciudad aproximada. No guardamos nombres, teléfonos ni identificadores personales." },
  { p: "¿Cómo evito que mi código no se lea al imprimirlo?", r: "Usa módulos oscuros sobre fondo claro, deja un margen blanco alrededor y revisa el medidor de legibilidad del generador. Imprime al menos 2 cm de lado." },
  { p: "¿Los pagos del panel son reales?", r: "No en esta demostración: están marcados como simulados y no mueven dinero." },
];

export function Preguntas() {
  return (
    <Seccion icono={CircleHelp} malla="derecha" id="preguntas" fondo="fondo-menta" oscuro={false} etiqueta="Preguntas" titulo="Lo que nos preguntan" resalte="antes de empezar">
      <div className="mx-auto max-w-3xl space-y-3">
        {PREGUNTAS.map(({ p, r }) => (
          <details key={p} className="group rounded-2xl border border-grafito/10 bg-white shadow-md transition open:border-fucsia open:shadow-lg open:shadow-fucsia/15">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-left font-titulo text-lg font-bold [&::-webkit-details-marker]:hidden">
              {p}
              <ChevronDown className="size-5 shrink-0 text-fucsia transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 text-pretty text-grafito/85">{r}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
