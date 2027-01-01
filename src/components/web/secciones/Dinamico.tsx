"use client";

import { useEffect, useState } from "react";
import { Printer, ScanLine, Smartphone, Zap } from "lucide-react";
import { generateQrDataUrl } from "@/lib/qr-utils";
import { Seccion } from "../Seccion";

const DESTINOS = [
  { id: "almuerzo", nombre: "Menú del almuerzo", linea: "Sopa de maní, silpancho y refresco", hora: "de 11:30 a 15:00" },
  { id: "cena", nombre: "Carta de la cena", linea: "Parrillada para dos y vino de Tarija", hora: "desde las 19:00" },
  { id: "promo", nombre: "Promo del sábado", linea: "2 × 1 en jugos naturales", hora: "solo este sábado" },
];

/** Demostración de la idea central: el papel no cambia, el destino sí. */
export function Dinamico() {
  const [destino, setDestino] = useState(0);
  const [escaneos, setEscaneos] = useState(128);
  const [qr, setQr] = useState("");
  const d = DESTINOS[destino];

  useEffect(() => {
    generateQrDataUrl("https://qrexpress.bo/r/mesa4", { color: { dark: "#16181d", light: "#ffffff" }, width: 400, margin: 1 }).then((r) => r.ok && setQr(r.dataUrl));
  }, []);

  return (
    <Seccion icono={Zap} malla="derecha" id="dinamico" fondo="fondo-fucsia" sobreFucsia etiqueta="La idea de QRExpress" titulo="Imprimes una vez," resalte="cambias cuando quieras" texto="El código de la mesa apunta a un enlace corto. Tú decides adónde lleva hoy, y cada escaneo se cuenta.">
      <div className="mx-auto grid max-w-5xl items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-6 text-center text-grafito shadow-2xl shadow-black/30">
          <span className="flex items-center gap-2 rounded-full bg-menta-pastel px-3 py-1 text-sm font-extrabold text-menta-hondo"><Printer className="size-4" aria-hidden="true" /> Impreso en la mesa 4</span>
          <div className="mt-4 rounded-2xl border-4 border-grafito p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {qr ? <img src={qr} alt="Código QR de la mesa 4" className="size-48" /> : <div className="size-48" />}
          </div>
          <p className="mt-3 text-sm font-semibold text-grafito/70">qrexpress.bo/r/mesa4</p>
          <p className="text-xs text-grafito/70">Este papel nunca cambia.</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <ScanLine className="size-9 animate-pulso text-menta" aria-hidden="true" />
          <label className="w-full max-w-56 text-sm font-bold">
            Destino de hoy
            <select value={destino} onChange={(e) => setDestino(Number(e.target.value))} className="mt-1.5 h-12 w-full rounded-xl border-2 border-white/40 bg-grafito px-3 text-white outline-none focus:border-menta">
              {DESTINOS.map((x, i) => <option key={x.id} value={i}>{x.nombre}</option>)}
            </select>
          </label>
          <button onClick={() => setEscaneos((n) => n + 1)} className="h-12 w-full max-w-56 rounded-xl bg-menta font-extrabold text-grafito transition hover:-translate-y-0.5 hover:bg-menta-claro">
            Simular un escaneo
          </button>
        </div>

        <div key={d.id} className="flex animate-abrir flex-col items-center rounded-3xl bg-grafito p-6 text-center shadow-2xl shadow-black/40 ring-1 ring-white/20">
          <span className="flex items-center gap-2 rounded-full bg-fucsia/20 px-3 py-1 text-sm font-extrabold text-fucsia-claro"><Smartphone className="size-4" aria-hidden="true" /> Lo que ve el cliente</span>
          <h3 className="mt-5 text-2xl font-extrabold text-menta">{d.nombre}</h3>
          <p className="mt-2 text-white/90">{d.linea}</p>
          <p className="text-sm text-white/70">{d.hora}</p>
          <span className="mt-4 inline-flex h-11 items-center rounded-full bg-menta px-6 font-extrabold text-grafito">Ver la carta</span>
          <div className="mt-5 flex h-12 items-end gap-1.5" aria-hidden="true">
            {[40, 65, 50, 85, 60, 95, 75].map((h, i) => <span key={i} style={{ height: `${h}%` }} className="w-4 rounded-t bg-linear-to-t from-fucsia to-menta" />)}
          </div>
          <p className="mt-auto pt-4 text-sm text-white/80">Escaneos de este código</p>
          <p className="font-titulo text-4xl font-extrabold" aria-live="polite">{escaneos.toLocaleString("es-BO")}</p>
        </div>
      </div>
    </Seccion>
  );
}
