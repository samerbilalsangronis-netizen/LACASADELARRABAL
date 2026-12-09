/**
 * Datos del negocio (Fase 1). En la Fase 2 pasan a business_settings y se editan desde /admin.
 * Dejá `whatsapp` vacío hasta tener el número confirmado: mientras tanto el pedido
 * se completa en el formulario actual de Tally.
 */
export const negocio = {
  nombre: "La Casa del Arrabal",
  lema: "El bienestar empieza en casa",
  instagram: "https://www.instagram.com/casadel.arrabal/",
  instagramUsuario: "@casadel.arrabal",
  /** Formato internacional sin "+" ni espacios, ej. "5491100000000". */
  whatsapp: "",
  formularioPedidos: "https://tally.so/r/bZxpPg",
  modalidadesEntrega: ["Retiro por el local", "Envío a domicilio"],
  envases: ["Uso mi tupper reutilizable", "Envase descartable"],
  mediosDePago: [
    "Efectivo",
    "Transferencia bancaria",
    "Tarjeta de débito",
    "Tarjeta de crédito",
  ],
};
