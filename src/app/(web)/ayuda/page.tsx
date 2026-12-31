import type { Metadata } from "next";
import { BarChart3, FolderKanban, LockKeyhole, QrCode, Repeat, UsersRound } from "lucide-react";
import { Seccion, Tarjeta } from "@/components/web/Seccion";

export const metadata: Metadata = { title: "Manual de uso" };

const GUIAS = [
  { icono: QrCode, titulo: "1. Crear un código", texto: "En la portada elige el tipo (enlace, WhatsApp, wifi, correo o texto), escribe el dato, elige colores con buena legibilidad y pulsa «Descargar PNG»." },
  { icono: LockKeyhole, titulo: "2. Entrar al panel", texto: "Ingresa con tu correo y clave. Si la olvidaste, usa «Recuperar clave»: el enlace que recibes sirve una sola vez y vence en una hora." },
  { icono: Repeat, titulo: "3. Cambiar el destino", texto: "En Códigos abre «Editar» sobre un código dinámico y cambia su destino. El papel impreso no cambia; el enlace corto sigue igual." },
  { icono: FolderKanban, titulo: "4. Ordenar por campañas", texto: "Agrupa tus códigos por campaña (feria, temporada, sucursal) para comparar escaneos entre ellas." },
  { icono: BarChart3, titulo: "5. Leer las cifras", texto: "Inicio muestra escaneos por día, ciudad, sistema y los códigos más escaneados. Escaneos lista cada lectura con su fecha." },
  { icono: UsersRound, titulo: "6. Dar acceso al equipo", texto: "En Usuarios crea cuentas con rol de administrador, editor o lector. El lector solo mira; el editor cambia códigos; el administrador lo gestiona todo." },
];

export default function Ayuda() {
  return (
    <div className="pt-16">
      <Seccion fondo="fondo-modulos-oscuro" etiqueta="Manual de uso" titulo="Aprende QRExpress en" resalte="seis pasos" texto="Una guía corta con lo que sí hace el producto, paso a paso.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIAS.map((g, i) => (
            <Tarjeta key={g.titulo} indice={i} icono={g.icono} titulo={g.titulo} texto={g.texto} />
          ))}
        </div>
      </Seccion>
    </div>
  );
}
