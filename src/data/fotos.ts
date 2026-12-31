/** Fotos con licencia libre verificada en la ficha de Wikimedia Commons (consultada el 31-dic-2026). Sin personas ni marcas. */
export type Foto = { id: string; archivo: string; alt: string; titulo: string; texto: string; autor: string; licencia: string; licenciaUrl: string; fuente: string; nota?: string };

export const FOTOS: Foto[] = [
  {
    id: "alcaldia", archivo: "/fotos/alcaldia.jpg", alt: "Edificio blanco con arcadas y banderas verdes y blancas en el centro de Santa Cruz de la Sierra",
    titulo: "Casco Viejo", texto: "Un QR en cada esquina histórica cuenta su historia a quien pasea.",
    autor: "Parallelepiped09", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fuente: "https://commons.wikimedia.org/wiki/File:Alcald%C3%ADa_de_Santa_Cruz_de_la_Sierra.jpg",
  },
  {
    id: "parque-yvaga", archivo: "/fotos/parque-yvaga.jpg", alt: "Árboles, bambúes y hojas grandes en el parque Yvaga Guazú de Santa Cruz",
    titulo: "Parques y paseos", texto: "Rutas y fichas de plantas accesibles desde el celular, sin cartelería nueva.",
    autor: "Aurimaz", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fuente: "https://commons.wikimedia.org/wiki/File:369_-_back_to_Santa_Cruz_-_Yvaga_Guazu_park.jpg",
  },
  {
    id: "mercado", archivo: "/fotos/mercado.jpg", alt: "Puesto de fruta con papayas, maracuyás y uvas en el mercado 4 de Noviembre, con un cartel «Paga con» y un código QR",
    titulo: "Puestos de mercado", texto: "Un cartel con QR de cobro o de pedido, y el puesto vende también por WhatsApp.",
    autor: "Ruditaly", licencia: "CC BY 4.0", licenciaUrl: "https://creativecommons.org/licenses/by/4.0/",
    fuente: "https://commons.wikimedia.org/wiki/File:Frutas_en_el_Mercado_4_de_Noviembre_-_Santa_Cruz_de_la_Sierra.jpg",
    nota: "Recortada del original.",
  },
  {
    id: "catedral", archivo: "/fotos/catedral.jpg", alt: "Fachada de ladrillo de la catedral de San Lorenzo vista desde abajo, con el reloj de la torre y el cielo azul",
    titulo: "Patrimonio con historia", texto: "Una placa con QR cuenta la historia del edificio en varios idiomas, sin tocar la piedra.",
    autor: "Matilde Cari", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fuente: "https://commons.wikimedia.org/wiki/File:Vista_frontal_de_la_Catedral_de_Santa_Cruz_de_la_Sierra.jpg",
  },
];
