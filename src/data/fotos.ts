/** Fotos con licencia libre verificada en la ficha de Wikimedia Commons (consultada el 31-dic-2026). Sin personas ni marcas. */
export type Foto = { id: string; archivo: string; alt: string; titulo: string; texto: string; autor: string; licencia: string; licenciaUrl: string; fuente: string };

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
];
