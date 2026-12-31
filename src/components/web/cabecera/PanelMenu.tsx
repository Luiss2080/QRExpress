import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import type { MenuHeader } from "@/data/navegacion";
import { PanelDesplegable } from "./PanelDesplegable";
import { QrEscaneame } from "../QrEscaneame";

type Props = {
  menu: MenuHeader;
  flecha: number;
  whatsapp: string;
  horario: string;
  direccion: string;
  alEntrar: () => void;
  alSalir: () => void;
  alElegir: () => void;
  alAbrirWhatsApp: () => void;
};

/** Panel con columnas numeradas por cantidad, tarjeta de QR o de contacto y franja inferior con acción. */
export function PanelMenu({ menu, flecha, whatsapp, horario, direccion, alEntrar, alSalir, alElegir, alAbrirWhatsApp }: Props) {
  const esWhatsApp = menu.pie.href === "#whatsapp";
  return (
    <PanelDesplegable id={`menu-${menu.id}`} etiqueta={menu.etiqueta} flecha={flecha} alEntrar={alEntrar} alSalir={alSalir}>
      <div className="flex divide-x divide-white/8">
        {menu.columnas.map(({ titulo, icono: IconoCol, items }, c) => (
          <div key={titulo} className="w-72 animate-abrir px-5 py-4" style={{ animationDelay: `${c * 45}ms` }}>
            <h3 className="mb-2 flex items-center gap-2.5 border-b border-menta/25 pb-2.5 text-sm font-extrabold text-white">
              <span className="flex size-7 items-center justify-center rounded-lg bg-menta/15 text-menta"><IconoCol className="size-4" aria-hidden="true" /></span>
              {titulo}
              <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs font-bold text-white/80">{items.length}</span>
            </h3>
            <ul>
              {items.map(({ nombre, texto, href, icono: Icono }, i) => (
                <li key={nombre} className="animate-abrir" style={{ animationDelay: `${c * 45 + 80 + i * 30}ms` }}>
                  <Link href={href} onClick={alElegir} className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/8">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-menta transition group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-menta group-hover:text-grafito">
                      <Icono className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 transition group-hover:translate-x-0.5">
                      <span className="block text-sm font-bold text-white">{nombre}</span>
                      <span className="block text-xs leading-snug text-white/70">{texto}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {menu.conQr && (
          <div className="flex w-56 animate-abrir flex-col items-center justify-center gap-2 bg-linear-to-br from-fucsia/20 via-fucsia/5 to-transparent p-5 text-center" style={{ animationDelay: "90ms" }}>
            <QrEscaneame lado={132} />
            <p className="text-sm font-extrabold text-white">Escanéame</p>
            <p className="text-xs leading-snug text-white/75">Abre QRExpress en tu celular: así se ve un código real.</p>
          </div>
        )}
        {menu.conContacto && (
          <div className="flex w-72 animate-abrir flex-col gap-3 bg-linear-to-b from-menta/10 to-transparent p-5 text-sm" style={{ animationDelay: "90ms" }}>
            <h3 className="text-sm font-extrabold text-white">Datos de contacto</h3>
            <a href={`https://wa.me/${whatsapp}`} className="flex items-start gap-2.5 text-white/85 hover:text-menta"><Phone className="mt-0.5 size-4 shrink-0 text-menta" aria-hidden="true" />+{whatsapp.replace(/(\d{3})(\d{8})/, "$1 $2")}</a>
            <p className="flex items-start gap-2.5 text-white/85"><Clock className="mt-0.5 size-4 shrink-0 text-menta" aria-hidden="true" />{horario}</p>
            <p className="flex items-start gap-2.5 text-white/85"><MapPin className="mt-0.5 size-4 shrink-0 text-menta" aria-hidden="true" />{direccion}</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-menta/15 bg-linear-to-r from-menta/10 via-white/3 to-fucsia/10 px-5 py-3">
        <p className="flex items-center gap-2.5 text-left text-xs text-white/80">
          <span aria-hidden="true" className="size-2 shrink-0 animate-pulso rounded-full bg-menta" />
          {menu.pie.texto}
        </p>
        {esWhatsApp ? (
          <button type="button" onClick={alAbrirWhatsApp} className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-fucsia px-4 text-xs font-extrabold transition hover:bg-fucsia-claro">
            {menu.pie.enlace} <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        ) : (
          <Link href={menu.pie.href} onClick={alElegir} className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-fucsia px-4 text-xs font-extrabold transition hover:bg-fucsia-claro">
            {menu.pie.enlace} <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </PanelDesplegable>
  );
}
