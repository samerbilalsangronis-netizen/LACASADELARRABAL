/**
 * Fotos y comentarios reales de clientes (por ejemplo, posteos o historias en los
 * que etiquetaron a @casadel.arrabal). Solo cargá contenido con permiso del cliente.
 *
 * Cómo agregar una:
 *  1. Guardá la imagen en public/clientes/ (idealmente .webp, vertical 4:5).
 *  2. Agregá una entrada abajo.
 * Mientras la lista esté vacía, la sección invita a etiquetarnos en Instagram.
 * Más adelante esto se carga desde /admin (o automáticamente desde Instagram).
 */
export interface Opinion {
  id: string;
  /** Usuario de Instagram sin "@". */
  usuario: string;
  /** Ruta en /public, ej. "/clientes/maria.webp". */
  foto: string;
  /** Lo que escribió el cliente, tal cual (opcional). */
  texto?: string;
  /** Enlace al posteo original (opcional). */
  enlace?: string;
}

export const opiniones: Opinion[] = [];
