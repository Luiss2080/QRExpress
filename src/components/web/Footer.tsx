import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/marca/Logo";
import { Redes, type RedVisible } from "@/components/ui/Redes";
import { PIE_AYUDA, PIE_PRODUCTO } from "@/data/navegacion";
import { CampoWhatsApp } from "./CampoWhatsApp";
import { Atencion } from "./Atencion";
import { VolverArriba } from "./VolverArriba";
import { CopiarNumero } from "./CopiarNumero";
import { QrEscaneame } from "./QrEscaneame";

type Datos = { redes: RedVisible[]; direccion: string; horario: string; whatsapp: string };

function Columna({ titulo, items }: { titulo: string; items: { nombre: string; href: string; icono: React.ComponentType<{ className?: string }> }[] }) {
  return (
    <div className="revelar text-center">
      <h3 className="mb-4 flex items-center justify-center gap-2.5 text-base font-bold text-white">
        <span aria-hidden="true" className="size-2.5 rotate-45 rounded-xs bg-fucsia" />
        {titulo}
      </h3>
      <ul className="space-y-1.5">
        {items.map(({ nombre, href, icono: Icono }) => (
          <li key={nombre}>
            <Link href={href} className="group inline-flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/80 transition hover:text-menta">
              <Icono className="size-4 text-menta transition group-hover:scale-125 group-hover:-rotate-6" aria-hidden="true" />
              {nombre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ redes, direccion, horario, whatsapp }: Datos) {
  return (
    <footer className="relative overflow-hidden fondo-modulos-oscuro">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px animate-pulso bg-linear-to-r from-transparent via-fucsia to-transparent" />
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-menta/70 to-transparent [mask-image:linear-gradient(90deg,transparent,#000_30%,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.18em] text-menta uppercase">Escríbenos por WhatsApp</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Cuéntanos qué <span className="text-fucsia-claro">necesitas</span> y te armamos el código
          </h2>
          <div className="mt-6">
            <CampoWhatsApp numero={whatsapp} />
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="revelar flex flex-col items-center gap-4 text-center">
            <Logo />
            <p className="max-w-xs text-sm text-white/80">Códigos QR que cambias sin reimprimir, con estadísticas por campaña. Hecho en Santa Cruz de la Sierra.</p>
            <Redes redes={redes} />
            <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 p-2.5 text-left">
              <QrEscaneame lado={72} />
              <p className="max-w-32 text-xs leading-snug text-white/80"><b className="block text-sm text-white">Escanéame</b>Abre QRExpress en tu celular.</p>
            </div>
          </div>
          <Columna titulo="Producto" items={PIE_PRODUCTO} />
          <Columna titulo="Ayuda" items={PIE_AYUDA} />
          <div className="revelar text-center">
            <h3 className="mb-4 flex items-center justify-center gap-2.5 text-base font-bold">
              <span aria-hidden="true" className="size-2.5 rotate-45 rounded-xs bg-menta" />
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start justify-center gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-menta" aria-hidden="true" />
                <span>{direccion}</span>
              </li>
              <li className="flex items-center justify-center gap-2.5">
                <Phone className="size-4 shrink-0 text-menta" aria-hidden="true" />
                <a href={`https://wa.me/${whatsapp}`} className="font-bold tabular-nums text-white hover:text-menta">+{whatsapp.replace(/(\d{3})(\d{8})/, "$1 $2")}</a>
                <CopiarNumero numero={whatsapp} />
              </li>
              <li className="flex items-start justify-center gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-menta" aria-hidden="true" />
                <Atencion horario={horario} />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/65">
          <p className="w-full text-balance text-center sm:w-auto">© {new Date().getFullYear()} QRExpress · Santa Cruz de la Sierra, Bolivia · Los cobros del panel de demostración son simulados.</p>
          {[["Privacidad", "/privacidad"], ["Términos", "/terminos"], ["Créditos de fotos", "/creditos"]].map(([n, h]) => (
            <Link key={h} href={h} className="py-2 font-bold transition hover:text-menta">{n}</Link>
          ))}
          <VolverArriba />
        </div>
      </div>
    </footer>
  );
}
