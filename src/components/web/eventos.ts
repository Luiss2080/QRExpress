/** Eventos entre la cabecera, el pie y los widgets flotantes (sin estado compartido). */
export const EVENTO_CHAT = "qrx:abrir-chat";
export const EVENTO_WHATSAPP = "qrx:abrir-whatsapp";

export const abrirChat = () => window.dispatchEvent(new Event(EVENTO_CHAT));
export const abrirWhatsApp = () => window.dispatchEvent(new Event(EVENTO_WHATSAPP));
