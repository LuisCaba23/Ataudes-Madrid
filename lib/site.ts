/**
 * Datos reales del negocio, tomados de https://ataudesmadrid.com/ (diciembre 2026)
 * y de las fichas de catálogo publicadas en esa web.
 *
 * Los campos con valor `null` y comentario TODO no aparecen en la web pública:
 * se muestran solo cuando el dueño los confirme. No inventar datos.
 */

export const site = {
  name: "Ataúdes Madrid",
  // Dirección pública actual. TODO: volver a "https://ataudesmadrid.com" cuando
  // el dominio apunte a Vercel (hoy sigue sirviendo la web antigua de WordPress).
  url: "https://ataudes-madrid.vercel.app",
  tagline: "Calidad y elegancia a tu alcance",
  description:
    "Fabricantes mexicanos de ataúdes finos de madera de caoba, cedro y encino en Uruapan, Michoacán, para el sector de servicios fúnebres.",
  address: {
    street: "Morelos Pte.",
    locality: "Jucutacato",
    city: "Uruapan",
    region: "Michoacán",
    country: "MX",
    postalCode: null as string | null, // TODO: código postal
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Morelos+Pte.+Jucutacato+Uruapan+Michoac%C3%A1n",
  phones: [
    { display: "(452) 148 40 36", tel: "+524521484036" },
    { display: "(452) 527 67 87", tel: "+524525276787" },
    { display: "(452) 149 30 77", tel: "+524521493077" },
  ],
  // Decodificado del enlace protegido de la web actual. TODO: confirmar con el dueño.
  email: "contacto@ataudesmadrid.com",
  // TODO: número de WhatsApp (no aparece en la web actual). Formato: "524521234567"
  whatsapp: null as string | null,
  // TODO: horario de atención (no aparece en la web actual)
  hours: null as string | null,
  // TODO: año de fundación e historia familiar (no aparecen en la web actual)
  foundedYear: null as number | null,
  social: {
    facebook: "https://www.facebook.com/ataudesmadrid/",
  },
  values: [
    "Honestidad",
    "Responsabilidad",
    "Confianza",
    "Puntualidad",
    "Calidad",
    "Trabajo en equipo",
    "Lealtad",
    "Compromiso",
  ],
} as const

export type Model = {
  slug: string
  name: string
  line: string
  woods: string[]
  woodFilter: string[]
  finish: string
  interior: string
  details: string[]
  measures: string
  colors: string
  summary: string
  images: { src: string; width: number; height: number; alt: string }[]
}

/** Línea Fina: datos literales de las fichas de catálogo de la web actual. */
export const models: Model[] = [
  {
    slug: "premiere",
    name: "Premiere",
    line: "Línea Fina",
    woods: ["Caoba sólida 100%"],
    woodFilter: ["Caoba"],
    finish: "Terminado en fondo poliéster y brillo",
    interior: "Interiores en terciopelo",
    details: [
      "Marquetería en la cubierta y en los tableros",
      "Tableros de madera",
      "Herraje importado",
    ],
    measures: "72 × 207 × 54 cm",
    colors: "Caoba, Nogal",
    summary:
      "Caoba sólida con marquetería en la cubierta y en los tableros. Líneas rectas y un brillo profundo.",
    images: [
      { src: "/images/modelos/premiere-recorte.webp", width: 1600, height: 1011, alt: "Ataúd Premiere de caoba sólida con marquetería en la cubierta, visto en diagonal" },
      { src: "/images/modelos/premiere-detalle.webp", width: 1079, height: 930, alt: "Detalle de la marquetería en el tablero lateral del modelo Premiere" },
      { src: "/images/modelos/premiere-interior.webp", width: 1400, height: 832, alt: "Modelo Premiere abierto, con interior en terciopelo blanco" },
    ],
  },
  {
    slug: "piedad",
    name: "Piedad de E.",
    line: "Línea Fina",
    woods: ["Encino selecto"],
    woodFilter: ["Encino"],
    finish: "Terminado en fondo poliéster y brillo",
    interior: "Interiores en velour",
    details: ["Herraje importado con relieves"],
    measures: "67 × 202 × 58 cm",
    colors: "Roble con sombra",
    summary:
      "Encino selecto en tono roble con sombra, cubierta abovedada y herraje importado con relieves en las esquinas.",
    images: [
      { src: "/images/modelos/piedad-recorte.webp", width: 1600, height: 1081, alt: "Ataúd Piedad de E. de encino selecto con herraje dorado, visto en diagonal" },
      { src: "/images/modelos/piedad-detalle.webp", width: 1007, height: 840, alt: "Esquina del modelo Piedad de E. con herraje en relieve" },
      { src: "/images/modelos/piedad-interior.webp", width: 1327, height: 920, alt: "Modelo Piedad de E. abierto, con interior en velour" },
    ],
  },
  {
    slug: "cardenal",
    name: "Cardenal",
    line: "Línea Fina",
    woods: ["Caoba sólida 100%", "Cedro"],
    woodFilter: ["Caoba", "Cedro"],
    finish: "Terminado en fondo poliéster y brillo",
    interior: "Interiores en terciopelo",
    details: ["Herraje importado", "Columnas y molduras talladas"],
    measures: "72 × 207 × 60 cm",
    colors: "Nogal",
    summary:
      "Caoba y cedro en tono nogal, con columnas torneadas, molduras talladas y tableros con relieve.",
    images: [
      { src: "/images/modelos/cardenal-recorte.webp", width: 1600, height: 1063, alt: "Ataúd Cardenal en tono nogal con columnas talladas, visto en diagonal" },
      { src: "/images/modelos/cardenal-detalle.webp", width: 1042, height: 890, alt: "Detalle de la columna torneada y el tablero tallado del modelo Cardenal" },
      { src: "/images/modelos/cardenal-interior.webp", width: 1362, height: 822, alt: "Modelo Cardenal abierto, con interior capitonado en terciopelo" },
    ],
  },
]

export const woods = ["Todas", "Caoba", "Cedro", "Encino"] as const
