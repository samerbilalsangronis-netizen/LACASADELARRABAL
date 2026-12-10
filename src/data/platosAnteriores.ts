/**
 * Fotos reales de platos de semanas anteriores para el collage de la portada.
 * Mientras esté vacío, la portada muestra el cartel con faroles a los lados.
 * Para sumar una: guardá la foto en public/platos-anteriores/ y agregá
 * { foto: "/platos-anteriores/archivo.webp", nombre: "Nombre del plato" }.
 * Se usan hasta 6.
 */
export type PlatoAnterior = { foto: string; nombre: string };

export const platosAnteriores: PlatoAnterior[] = [];
