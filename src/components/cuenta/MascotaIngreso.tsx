"use client";

import { useEffect, useRef, useState } from "react";
import { Mascota, type Animo } from "@/components/marca/Mascota";

/** Cuadri sobre la tarjeta: se alegra al escribir, cierra los ojos con la clave y se desconcierta con un error. */
export function MascotaIngreso() {
  const zona = useRef<HTMLSpanElement>(null);
  const [animo, setAnimo] = useState<Animo>("normal");

  useEffect(() => {
    const tarjeta = zona.current?.parentElement;
    if (!tarjeta) return;
    const mirar = () => {
      const campo = document.activeElement;
      if (tarjeta.querySelector('[role="alert"]')?.textContent) setAnimo("confundido");
      else if (campo instanceof HTMLInputElement && tarjeta.contains(campo)) setAnimo(campo.name.includes("clave") ? "dormido" : "contento");
      else setAnimo("normal");
    };
    const alSalir = () => setTimeout(mirar);
    const cambios = new MutationObserver(mirar);
    cambios.observe(tarjeta, { subtree: true, childList: true, characterData: true, attributeFilter: ["type"] });
    tarjeta.addEventListener("focusin", mirar);
    tarjeta.addEventListener("focusout", alSalir);
    return () => {
      cambios.disconnect();
      tarjeta.removeEventListener("focusin", mirar);
      tarjeta.removeEventListener("focusout", alSalir);
    };
  }, []);

  return (
    <span ref={zona} className={`absolute -top-12 left-1/2 flex size-24 -translate-x-1/2 items-center justify-center rounded-3xl bg-grafito shadow-xl ring-4 ring-white transition-transform duration-500 ${animo === "confundido" ? "-rotate-6" : ""} ${animo === "dormido" ? "translate-y-1" : ""}`}>
      <Mascota className="size-16" animo={animo} />
    </span>
  );
}
