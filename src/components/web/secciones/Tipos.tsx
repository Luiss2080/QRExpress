import { Link2, Mail, MapPin, MessageCircle, Type, Utensils, Wifi, Zap, QrCode } from "lucide-react";
import { Seccion, Tarjeta } from "../Seccion";

const TIPOS = [
  { icono: Link2, titulo: "Enlace", texto: "Lleva a tu web, tienda en línea o formulario. Se normaliza solo: escribe «mitienda.bo» y queda con https.", dato: "Lo más usado" },
  { icono: MessageCircle, titulo: "WhatsApp", texto: "Abre un chat contigo con el mensaje ya escrito. Acepta celulares bolivianos de 8 dígitos.", dato: "Código 591 automático" },
  { icono: Wifi, titulo: "Wifi", texto: "Tus clientes se conectan escaneando, sin dictar la clave. Funciona con redes abiertas y con clave.", dato: "Formato estándar WIFI" },
  { icono: Mail, titulo: "Correo", texto: "Abre un correo nuevo dirigido a ti, con el asunto que elijas.", dato: "Asunto incluido" },
  { icono: MapPin, titulo: "Ubicación", texto: "En el panel, apunta a tu mapa para que lleguen a tu local sin preguntar.", dato: "Desde el panel" },
  { icono: Type, titulo: "Texto", texto: "Un aviso corto: horarios, normas de la casa o instrucciones de uso.", dato: "Hasta 600 letras" },
  { icono: Utensils, titulo: "Carta digital", texto: "Menú de restaurante que actualizas cuando cambian platos o precios, sin tocar la mesa.", dato: "Dinámico" },
  { icono: Zap, titulo: "Dinámico", texto: "Cualquier código con enlace corto propio: cambias el destino y cuentas cada escaneo.", dato: "Con estadísticas" },
];

export function Tipos() {
  return (
    <Seccion icono={QrCode} malla="derecha" id="tipos" fondo="fondo-menta" oscuro={false} etiqueta="Tipos de código" titulo="Un código para cada" resalte="cosa que haces" texto="Elige qué quieres que pase cuando alguien apunte su celular. El generador arma el formato correcto por ti.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TIPOS.map((t, i) => (
          <Tarjeta key={t.titulo} claro indice={i} icono={t.icono} titulo={t.titulo} texto={t.texto} pie={<span className="inline-block rounded-full bg-fucsia-pastel px-3 py-1 text-xs font-extrabold text-fucsia-hondo">{t.dato}</span>} />
        ))}
      </div>
    </Seccion>
  );
}
