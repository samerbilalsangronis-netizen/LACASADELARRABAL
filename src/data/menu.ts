/**
 * Menú semanal: datos de la Fase 1 (sin backend).
 * Fuente: formulario de Tally "Menú Equilibrado – Semana del 8 al 10 de diciembre".
 * En la Fase 2 estos datos pasan a Supabase (weekly_menus / dishes) y se editan desde /admin.
 */

export type CategoriaId = "equilibrado" | "keto" | "vegano";

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  descripcion: string;
  /** false = todavía no hay platos cargados para esta semana */
  disponible: boolean;
}

export interface Vianda {
  id: string;
  numero: number;
  categoria: CategoriaId;
  nombre: string;
  descripcion: string;
  precio: number;
  maxPorPedido: number;
  foto: string;
  /** Las fotos actuales son provisionales (generadas), hasta tener fotos reales. */
  fotoProvisional: boolean;
}

export interface MenuSemanal {
  titulo: string;
  semana: string;
  diasEntrega: string[];
  franjas: string[];
  pedidoMinimo: number;
  porcion: string[];
  categorias: Categoria[];
  viandas: Vianda[];
}

const PRECIO_EQUILIBRADO = 11500;

export const menu: MenuSemanal = {
  titulo: "Menú semanal Equilibrado",
  semana: "Semana del 8 al 10 de diciembre",
  diasEntrega: ["Martes 8", "Miércoles 9", "Jueves 10"],
  franjas: ["10 a 12 h", "19 a 21 h"],
  pedidoMinimo: 5,
  porcion: [
    "150 g de hidratos",
    "150–160 g de proteínas",
    "200 g de verduras de estación",
    "10 g de grasa saludable",
  ],
  categorias: [
    {
      id: "equilibrado",
      nombre: "Equilibrado",
      descripcion:
        "Comida casera, con verduras de estación y pensada por nutricionistas.",
      disponible: true,
    },
    {
      id: "keto",
      nombre: "Keto",
      descripcion: "Viandas de la modalidad cetogénica.",
      disponible: false,
    },
    {
      id: "vegano",
      nombre: "Vegano",
      descripcion: "Preparaciones 100 % de origen vegetal.",
      disponible: false,
    },
  ],
  viandas: [
    {
      id: "cuadril-al-horno",
      numero: 1,
      categoria: "equilibrado",
      nombre: "Cuadril al horno con chimichurri",
      descripcion:
        "Cuadril tierno en láminas finas con chimichurri casero, berenjenas y morrones grillados y papas al romero.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/01-cuadril-al-horno.webp",
      fotoProvisional: true,
    },
    {
      id: "milanesa-de-suprema",
      numero: 2,
      categoria: "equilibrado",
      nombre: "Milanesa crocante de suprema",
      descripcion:
        "Rebozada en avena y sésamo y horneada, con calabaza asada, chauchas salteadas y papas rústicas.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/02-milanesa-de-pollo.webp",
      fotoProvisional: true,
    },
    {
      id: "arrollado-de-suprema",
      numero: 3,
      categoria: "equilibrado",
      nombre: "Arrollado de suprema",
      descripcion:
        "Relleno de zanahoria, morrón y cebolla salteados, con arroz yamaní primavera (choclo y arvejas).",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/03-arrollado-de-pollo.webp",
      fotoProvisional: true,
    },
    {
      id: "albondigas-de-cuadril",
      numero: 4,
      categoria: "equilibrado",
      nombre: "Albóndigas caseras de cuadril",
      descripcion:
        "Con zanahoria, en salsa de morrones asados, sobre quinoa con cebolla de verdeo.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/04-albondigas-con-quinoa.webp",
      fotoProvisional: true,
    },
    {
      id: "solomillo-a-la-naranja",
      numero: 5,
      categoria: "equilibrado",
      nombre: "Solomillo de cerdo a la naranja",
      descripcion:
        "Glaseado con naranja y jengibre, con cuscús de zanahoria, morrón y cebolla asados.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/05-solomillo-de-cerdo.webp",
      fotoProvisional: true,
    },
    {
      id: "tarta-de-calabaza",
      numero: 6,
      categoria: "equilibrado",
      nombre: "Tarta integral de calabaza",
      descripcion:
        "Masa integral casera rellena de calabaza asada y cebolla, con suprema grillada.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/06-tarta-de-calabaza-y-pollo.webp",
      fotoProvisional: true,
    },
    {
      id: "canelones-ricota-espinaca",
      numero: 7,
      categoria: "equilibrado",
      nombre: "Canelones de ricota y espinaca",
      descripcion:
        "Crepes integrales rellenos de ricota y espinaca, con salsa de tomates asados y albahaca fresca.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/07-canelones-de-ricota-y-espinaca.webp",
      fotoProvisional: true,
    },
    {
      id: "merluza-en-papillote",
      numero: 8,
      categoria: "equilibrado",
      nombre: "Merluza en papillote",
      descripcion:
        "Cocida en su jugo con tomate, limón y hierbas frescas, con ensalada tibia de garbanzos, chauchas y cebolla morada.",
      precio: PRECIO_EQUILIBRADO,
      maxPorPedido: 2,
      foto: "/viandas/08-merluza-en-papillote.webp",
      fotoProvisional: true,
    },
  ],
};
