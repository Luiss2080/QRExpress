"use client";

import { useEffect, useState } from "react";
import { ChatCuadri } from "./chat/ChatCuadri";
import { WhatsAppFlotante } from "./chat/WhatsAppFlotante";

/** Lunes a sábado de 08:30 a 19:00, hora de Bolivia (UTC−4). */
function abiertoAhora(): boolean {
  const ahora = new Date(Date.now() - 4 * 3600000);
  const minutos = ahora.getUTCHours() * 60 + ahora.getUTCMinutes();
  return ahora.getUTCDay() !== 0 && minutos >= 8 * 60 + 30 && minutos < 19 * 60;
}

/** Widgets flotantes: Cuadri con chat a la izquierda y WhatsApp a la derecha. */
export function MascotaChat({ whatsapp }: { whatsapp: string }) {
  const [enLinea, setEnLinea] = useState(true);
  useEffect(() => {
    const revisar = () => setEnLinea(abiertoAhora());
    revisar();
    const id = setInterval(revisar, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <ChatCuadri whatsapp={whatsapp} enLinea={enLinea} />
      <WhatsAppFlotante whatsapp={whatsapp} />
    </>
  );
}
