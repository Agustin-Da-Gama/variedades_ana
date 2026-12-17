export const WHATSAPP_NUMBER = "5493754416521";

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND_CONFIG = {
  name: "Variedades Caseras",
  city: "Leandro N. Alem, Misiones",
  fullLocation: "Leandro N. Alem, Misiones, Argentina",
  phoneDisplay: "+54 3754-416521",
  instagramUser: "@anaavariedadees",
  instagramUrl: "https://www.instagram.com/anaavariedadees/",
  orderMode: "100% congelados y sellados",
  defaultWhatsappMessage:
    "Hola Variedades Caseras, quería consultar por disponibilidad y precios de los productos."
};

// Cuatro especialidades destacadas en el túnel 3D (ordenadas de cerca a fondo)
export const DESTAQUES = [
  {
    id: "empanaditas",
    num: "01",
    total: "04",
    meta: "Especialidad de la casa · Listas para freír · Congeladas",
    cliente: "Empanaditas",
    resumo:
      "Masa fina trabajada a mano y rebozado crujiente. Cinco rellenos caseros listos para pasar del freezer directo al aceite caliente.",
    image: "/fotos/hero-empanaditas.webp",
    aspect: 1200 / 896,
    z: -14,
    angle: 0.55,
    radius: 4.1,
    ctaLabel: "Pedir Empanaditas →",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de las Empanaditas (Risoles)."
  },
  {
    id: "noquis",
    num: "02",
    total: "04",
    meta: "Pasta tradicional · Estrías a mano · Bandeja sellada",
    cliente: "Ñoquis",
    resumo:
      "Papa seleccionada y el punto justo de harina para que conserven su textura liviana y aireada al hervir, con fecha de elaboración visible.",
    image: "/fotos/galeria-pedidos-listos.webp",
    aspect: 1200 / 896,
    z: -33,
    angle: 2.75,
    radius: 4.35,
    ctaLabel: "Pedir Ñoquis →",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de los Ñoquis."
  },
  {
    id: "varenikes",
    num: "03",
    total: "04",
    meta: "Pasta rellena · Ricota o papa · Cierre artesanal",
    cliente: "Varenikes",
    resumo:
      "Masa tierna cerrada a mano con rellenos generosos de ricota o puré casero y cebolla caramelizada lenta para un sabor equilibrado.",
    image: "/fotos/producto-vareniques.webp",
    aspect: 896 / 1200,
    z: -52,
    angle: 4.95,
    radius: 4.0,
    ctaLabel: "Pedir Varenikes →",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de los Varenikes (ricota / papa)."
  },
  {
    id: "milanesas-berenjena",
    num: "04",
    total: "04",
    meta: "Elaboración casera · Rebozado crocante · Horno o sartén",
    cliente: "Milanesas",
    resumo:
      "Láminas de berenjena seleccionadas, condimentadas en cocina familiar y pasadas por rebozado firme para resolver almuerzos sin trabajo previo.",
    image: "/fotos/producto-milanesas-berenjena.webp",
    aspect: 896 / 1200,
    z: -71,
    angle: 1.15,
    radius: 4.25,
    ctaLabel: "Pedir Milanesas →",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de las Milanesas de berenjena."
  }
];

// Índice completo de especialidades, rellenos y modalidades de Variedades Caseras
export const PROYECTOS_INDICE = [
  {
    tag: "Relleno",
    nombre: "Empanaditas de Carne",
    detalle: "Carne molida, cebolla, morrón rojo, huevo, perejil y cebollita",
    formato: "Para freír",
    categoria: "empanaditas",
    foto: "/fotos/hero-empanaditas.webp",
    thumb: "/fotos/wall/hero-empanaditas.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Empanaditas (Risoles) de Carne."
  },
  {
    tag: "Relleno",
    nombre: "Empanaditas de Pollo",
    detalle: "Pollo desmenuzado, cebolla, morrón rojo, perejil y cebollita",
    formato: "Para freír",
    categoria: "empanaditas",
    foto: "/fotos/producto-empanaditas.webp",
    thumb: "/fotos/wall/producto-empanaditas.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Empanaditas (Risoles) de Pollo."
  },
  {
    tag: "Relleno",
    nombre: "Empanaditas de Choclo",
    detalle: "Choclo, cebolla, morrón rojo, perejil, cebollita y queso",
    formato: "Para freír",
    categoria: "empanaditas",
    foto: "/fotos/hero-empanaditas.webp",
    thumb: "/fotos/wall/hero-empanaditas.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Empanaditas (Risoles) de Choclo."
  },
  {
    tag: "Relleno",
    nombre: "Empanaditas de Acelga",
    detalle: "Acelga fresca, cebolla, morrón rojo y queso",
    formato: "Para freír",
    categoria: "empanaditas",
    foto: "/fotos/t16.webp",
    thumb: "/fotos/wall/t16.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Empanaditas (Risoles) de Acelga."
  },
  {
    tag: "Relleno",
    nombre: "Jamón y Queso",
    detalle: "Empanaditas (Risoles) con jamón cocido y queso en hebras",
    formato: "Para freír",
    categoria: "empanaditas",
    foto: "/fotos/t17.webp",
    thumb: "/fotos/wall/t17.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Empanaditas (Risoles) de Jamón y Queso."
  },
  {
    tag: "Pasta",
    nombre: "Ñoquis Caseros",
    detalle: "Papa seleccionada y harina en su punto justo, estrías marcadas a mano",
    formato: "Hervir directo",
    categoria: "pastas",
    foto: "/fotos/producto-noquis.webp",
    thumb: "/fotos/wall/producto-noquis.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de los Ñoquis."
  },
  {
    tag: "Pasta",
    nombre: "Varenikes de Ricota",
    detalle: "Masa tierna con cierre artesanal, ricota y cebolla caramelizada",
    formato: "Hervir directo",
    categoria: "pastas",
    foto: "/fotos/t12.webp",
    thumb: "/fotos/wall/t12.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Varenikes de Ricota."
  },
  {
    tag: "Pasta",
    nombre: "Varenikes de Papa",
    detalle: "Puré de papa casero y cebolla caramelizada lenta",
    formato: "Hervir directo",
    categoria: "pastas",
    foto: "/fotos/producto-vareniques.webp",
    thumb: "/fotos/wall/producto-vareniques.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por Varenikes de Papa."
  },
  {
    tag: "Vegetal",
    nombre: "Milanesas de Berenjena",
    detalle: "Láminas seleccionadas, condimentadas y pasadas por rebozado casero",
    formato: "Horno o sartén",
    categoria: "milanesas",
    foto: "/fotos/producto-milanesas-berenjena.webp",
    thumb: "/fotos/wall/producto-milanesas-berenjena.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar precio y disponibilidad de las Milanesas de berenjena."
  },
  {
    tag: "Rótulo",
    nombre: "Bandejas Termoselladas",
    detalle: "100% congeladas en origen con fecha de elaboración y vencimiento",
    formato: "Freezer -18°C",
    categoria: "entregas",
    foto: "/fotos/galeria-pedidos-listos.webp",
    thumb: "/fotos/wall/galeria-pedidos-listos.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar por disponibilidad y cómo se entregan las bandejas."
  },
  {
    tag: "Retiro",
    nombre: "Retiro Coordinado",
    detalle: "En zona urbana de Leandro N. Alem, con día y horario acordados",
    formato: "Sin esperas",
    categoria: "entregas",
    foto: "/fotos/nosotros-cocina.webp",
    thumb: "/fotos/wall/nosotros-cocina.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería coordinar un retiro en Leandro N. Alem."
  },
  {
    tag: "Envío",
    nombre: "Zona Centro y Barrios",
    detalle: "Entrega a domicilio a convenir manteniendo la cadena de frío",
    formato: "A convenir",
    categoria: "entregas",
    foto: "/fotos/t02.webp",
    thumb: "/fotos/wall/t02.webp",
    whatsappQuery:
      "Hola Variedades Caseras, quería consultar envío a domicilio en Leandro N. Alem."
  }
];

// 14 fotos reales ligeras (480px) flotando en profundidad alrededor de la garantía final
export const ECO_FOTOS = [
  { src: "/fotos/wall/hero-empanaditas.webp", alt: "Empanaditas doradas recién fritas", depth: 0.92, x: "6%", y: "10%", w: 200 },
  { src: "/fotos/wall/producto-noquis.webp", alt: "Ñoquis artesanales con estrías", depth: 0.35, x: "23%", y: "6%", w: 116 },
  { src: "/fotos/wall/t12.webp", alt: "Bandejas rotuladas de varenikes de ricota", depth: 0.78, x: "75%", y: "8%", w: 178 },
  { src: "/fotos/wall/t01.webp", alt: "Bandejas de milanesas de berenjena selladas", depth: 0.25, x: "88%", y: "22%", w: 108 },
  { src: "/fotos/wall/producto-vareniques.webp", alt: "Varenikes caseros sobre mesada", depth: 0.85, x: "4%", y: "48%", w: 188 },
  { src: "/fotos/wall/t02.webp", alt: "Bandejas de ñoquis caseros con rótulo", depth: 0.42, x: "18%", y: "74%", w: 130 },
  { src: "/fotos/wall/galeria-pedidos-listos.webp", alt: "Bandejas selladas listas para freezer", depth: 0.96, x: "79%", y: "46%", w: 210 },
  { src: "/fotos/wall/t18.webp", alt: "Ñoquis artesanales en bandeja", depth: 0.30, x: "68%", y: "76%", w: 118 },
  { src: "/fotos/wall/producto-empanaditas.webp", alt: "Empanaditas rebozadas listas para freír", depth: 0.65, x: "37%", y: "82%", w: 154 },
  { src: "/fotos/wall/t17.webp", alt: "Empanaditas rebozadas en bandeja", depth: 0.22, x: "55%", y: "12%", w: 104 },
  { src: "/fotos/wall/producto-milanesas-berenjena.webp", alt: "Milanesas de berenjena rebozadas", depth: 0.72, x: "86%", y: "78%", w: 166 },
  { src: "/fotos/wall/nosotros-cocina.webp", alt: "Mesada de elaboración con pedidos listos", depth: 0.48, x: "45%", y: "4%", w: 134 },
  { src: "/fotos/wall/t08.webp", alt: "Varenikes cerrados a mano", depth: 0.56, x: "9%", y: "84%", w: 142 },
  { src: "/fotos/wall/t16.webp", alt: "Bandejas de empanaditas rebozadas", depth: 0.38, x: "62%", y: "86%", w: 126 }
];
