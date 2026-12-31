import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Palette, Type } from "lucide-react";
import { FOTOS } from "@/data/fotos";
import { Seccion, Tarjeta } from "@/components/web/Seccion";

export const metadata: Metadata = { title: "Créditos" };

const HERRAMIENTAS = [
  { icono: Palette, titulo: "Iconos y logos", texto: "Iconos de Lucide (licencia ISC). Logos de redes de Simple Icons (CC0). La mascota Cuadri y las ilustraciones son propias." },
  { icono: Type, titulo: "Tipografías", texto: "Sora y Manrope, de Fontsource, bajo licencia SIL Open Font License 1.1." },
];

export default function Creditos() {
  return (
    <div className="pt-16">
      <Seccion fondo="fondo-modulos-oscuro" etiqueta="Créditos" titulo="Quién hizo cada" resalte="foto y cada pieza" texto="Las fotos son de Wikimedia Commons con licencia libre. Cada autor conserva su nombre; aquí están los enlaces a la ficha original.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOTOS.map((f) => (
            <li key={f.id} className="flex flex-col overflow-hidden rounded-3xl bg-white text-center text-grafito shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image src={f.archivo} alt={f.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col items-center gap-1.5 p-4 text-sm">
                <h3 className="text-base font-extrabold">{f.titulo}</h3>
                <p>Autor: <b>{f.autor}</b></p>
                <a href={f.licenciaUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">{f.licencia}</a>
                {f.nota && <p className="text-grafito/70">{f.nota}</p>}
                <a href={f.fuente} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-1 font-bold text-fucsia-hondo underline">Ficha original <ExternalLink className="size-3.5" aria-hidden="true" /></a>
              </div>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {HERRAMIENTAS.map((h, i) => (
            <Tarjeta key={h.titulo} indice={i} icono={h.icono} titulo={h.titulo} texto={h.texto} />
          ))}
        </div>
      </Seccion>
    </div>
  );
}
