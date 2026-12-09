# PROMPT MAESTRO — LA CASA DEL ARRABAL
## Plataforma integral de alimentación saludable y gestión gastronómica

> **Versión revisada.** Esta versión corrige respecto al prompt original:
> - §5: el logo oficial ahora es el **SVG vectorial nuevo** (`public/brand/logo.svg`) y su animación (`docs/referencias/logo-animado.html`), no la imagen generada original.
> - §4: la paleta y la tipografía se alinean con los valores exactos de ese logo.
> - §3: las fotos actuales son provisionales (generadas con IA) y se reemplazarán por fotos reales.
> - §42: las fases se reordenan para que la Fase 1 sea publicable sin backend.
> - Se añade el §4.1, con la dirección de movimiento (la casa como hilo conductor).

---

## 1. CONTEXTO GENERAL DEL PROYECTO

Desarrollar una aplicación web premium, moderna, completamente funcional y escalable para **La Casa del Arrabal**, un emprendimiento gastronómico argentino especializado en viandas saludables, comida casera, menús semanales y alimentación personalizada.

- **Marca:** La Casa del Arrabal.
- **Eslogan:** El bienestar empieza en casa.
- **Instagram oficial:** https://www.instagram.com/casadel.arrabal/
- **Formulario de pedidos actual:** https://tally.so/r/bZxpPg

El formulario actual sirve como referencia para entender el modelo de negocio, las condiciones comerciales, las modalidades de entrega y el funcionamiento de los menús.

El objetivo es reemplazar progresivamente el formulario externo por una plataforma propia que centralice la operación comercial, gastronómica, administrativa y financiera.

No desarrollar una página web convencional de restaurante, sino un ecosistema digital especializado en alimentación semanal personalizada.

---

## 2. OBJETIVOS PRINCIPALES

La plataforma debe permitir: consultar el menú de cada semana, elegir entre modalidades de alimentación, combinar viandas de distintas categorías, personalizar comidas, registrar preferencias, informar alergias e intolerancias, compartir planes nutricionales, planificar la semana, hacer pedidos, pagar con medios argentinos, coordinar entregas y retiros, seguir el estado del pedido, que la cocina reciba los pedidos automáticamente, consolidar la producción semanal, gestionar clientes, ingresos, gastos y rentabilidad, y administrar todo sin tocar código.

Áreas principales:

1. Web comercial del consumidor.
2. Área privada del cliente.
3. Panel administrativo.
4. Panel de cocina y producción.
5. Panel de caja, despacho y entregas.

Todos los módulos se conectan a una base de datos centralizada y se sincronizan en tiempo real cuando corresponda.

---

## 3. MATERIAL DE APOYO

Disponible en el repositorio:

- **Logo oficial (vector):** `public/brand/logo.svg`.
- **Animación oficial del logo:** `docs/referencias/logo-animado.html`.
- **Fotografías de las 8 viandas de la semana del 8 al 10 de diciembre:** `public/viandas/*.webp`.
  - ⚠️ Son **imágenes generadas con IA, provisionales**. Deben poder reemplazarse desde administración por fotos reales del producto.
  - ⚠️ `08-merluza-en-papillote` está a baja resolución (344×430) y hay que regenerarla o reemplazarla.
- Formulario actual de pedidos (Tally), Instagram y el menú semanal vigente.

Pendiente de proporcionar: datos de contacto (WhatsApp, dirección del local), zonas y costos de envío, menús Keto y Vegano, datos de pago (alias/CBU, cuenta de Mercado Pago) e información nutricional validada.

No inventar información comercial, ingredientes, valores nutricionales, certificaciones, opiniones de clientes ni características del negocio. Si falta información, crear campos administrables y usar datos de demostración solo durante el desarrollo, claramente identificados.

---

## 4. IDENTIDAD VISUAL Y DIRECCIÓN ARTÍSTICA

Una web visualmente impactante, elegante, orgánica, cálida y profesional, que transmita bienestar, alimentación consciente, comida casera, confianza, cercanía, frescura, calidad, personalización y equilibrio.

### Paleta v2 (cálida y luminosa)

El logo mantiene sus colores (verde bosque y dorado). La web suma terracota y salvia para darle carácter casero y no quedar en la fórmula "premium oscura".

| Token | Hex | Uso |
|---|---|---|
| Papel | `#F7F0E3` | Fondo base |
| Crema | `#EFE4CF` | Superficies y bloques |
| Verde bosque | `#0E2A22` | Texto, botones oscuros y pie (color del logo) |
| Terracota | `#C4583A` | Acento principal, CTA y una sección |
| Salvia | `#B5C19A` | Sección de entregas |
| Verde hoja | `#6F8A4F` | Detalles orgánicos |
| Luz de ventana | `#F2C46D` | Contadores, stickers y estados activos |
| Dorado | `#C29A5B` | Solo en el logo y en trazos finos |

### Tipografía

- **Títulos:** Fraunces (serif suave y cálida, con itálicas expresivas en terracota).
- **Textos y UI:** DM Sans.

### Recursos de personalidad

- Patrón de **mantel cuadrillé** en terracota, salvia o crema.
- Fotos de platos **recortadas con forma de casita**.
- **Stickers** amarillos inclinados.
- Botones con sombra plana desplazada.
- Separadores punteados.

### Criterios visuales obligatorios

- Evitar diseños genéricos con aspecto de IA, exceso de tarjetas, bordes redondeados y degradados innecesarios.
- Composiciones editoriales con la fotografía gastronómica como protagonista.
- Líneas doradas finas como recurso gráfico, coherentes con el trazo del logo.
- Grano de papel sutil en los fondos oscuros, como en el logo.
- Espacios en blanco equilibrados, transiciones naturales y consistencia en toda la aplicación.
- Compra sencilla e intuitiva, priorizando el móvil.

La web debe parecer diseñada específicamente para La Casa del Arrabal por un estudio profesional.

### 4.1 Dirección de movimiento: la casa como hilo conductor

1. **Intro (≈2,6 s):** se dibuja el logo y la casa vuela hasta su lugar en la cabecera.
2. **Portada narrativa (scroll fijo):** titular → se enciende la ventana → la comida aparece en los vidrios → la cámara entra por la ventana → "Pasá, que ya está la comida".
3. **Menú:** a la izquierda, una casita fija muestra el plato que se está mirando; a la derecha, la lista se recorre con el scroll.
4. **Cómo funciona:** una línea amarilla recorre los pasos y los va encendiendo.

Se usa Motion con el easing `cubic-bezier(.65,0,.35,1)` y siempre se respeta `prefers-reduced-motion`.

---

## 5. ANIMACIÓN DE ENTRADA DEL LOGO

Integrar la animación oficial (`docs/referencias/logo-animado.html`) usando el SVG oficial **tal cual**. No redibujarlo, reinterpretarlo ni sustituirlo.

Secuencia original ≈4,1 s, acelerada a ≈2,6 s en la web:

1. Fondo verde con fundido (0–0,4 s).
2. Tejado, chimenea y paredes trazados a mano (0,2–1,5 s).
3. La ventana se enciende con un parpadeo (1,5 s).
4. Monograma A trazado y brote de las hojas (1,6–2,8 s).
5. Arco circular (2,0–2,6 s).
6. Nombre letra a letra (2,6–3,3 s).
7. Líneas y lema (3,3–3,7 s), loto (3,7–4,1 s).
8. Transición a la home: la casa vuela hasta la cabecera y el resto del logo se desvanece.

Reglas:

- Se reproduce **una sola vez por sesión** (sessionStorage).
- Botón **"Saltar"** visible desde el primer instante.
- Con movimiento reducido se muestra el logo estático brevemente o se omite.
- No se repite al navegar entre páginas.

---

## 6. PÁGINA PRINCIPAL DEL CONSUMIDOR

**Encabezado:** logo, Inicio, Menú semanal, Personalizá tus viandas, Cómo funciona, Sobre nosotros, Mi cuenta y carrito.

**Sección principal:** fotografía gastronómica protagonista y el mensaje:

> **Tu bienestar, a tu manera.**
> Organizá tu semana, elegí tus comidas y disfrutá de una alimentación saludable sin preocuparte por cocinar.

Botones: Ver menú de la semana · Armá tu pedido · Personalizá tus viandas.

**Secciones:** menú de la semana, modalidades de alimentación, platos destacados, beneficios, cómo funciona, personalización, entregas, envases reutilizables, preguntas frecuentes, contacto, Instagram y WhatsApp.

Escribir en español rioplatense (elegí, armá, disfrutá, pedí, organizá), con textos breves.

---

## 7. SISTEMA DE MENÚS SEMANALES DINÁMICOS

El menú cambia cada semana. Cada ciclo incluye: nombre, fecha de inicio y fin, fecha de publicación, apertura de pedidos, fecha y hora límite, días de entrega, franjas horarias, capacidad máxima de producción y estado.

**Estados:** Borrador · Programado · Publicado · Pedidos cerrados · En producción · Finalizado · Archivado.

Debe permitir preparar el menú siguiente mientras el actual sigue activo, programar la publicación automática, duplicar un menú anterior, modificarlo y publicarlo, y conservar el historial completo.

---

## 8. MODALIDADES DE ALIMENTACIÓN

- **Equilibrado:** comidas caseras con distintos grupos de alimentos y vegetales de estación.
- **Keto:** modalidad cetogénica del negocio. Composición y valores aprobados por el responsable.
- **Vegano:** preparaciones de origen vegetal, con clasificación validada por el negocio.

El administrador puede crear modalidades adicionales (vegetariano, alto en proteínas, reducido en sodio, etc.), pero no se activan hasta que el negocio las autorice.

Cada categoría tiene sus propios precios, platos y condiciones. El consumidor combina modalidades en **un único carrito**, sin formularios separados.

---

## 9. REFERENCIA DEL MENÚ ACTUAL

Menú Equilibrado, semana del 8 al 10 de diciembre de 2026:

1. Cuadril al horno con chimichurri.
2. Milanesa crocante de suprema.
3. Arrollado de suprema.
4. Albóndigas caseras de cuadril.
5. Solomillo de cerdo a la naranja.
6. Tarta integral de calabaza.
7. Canelones de ricota y espinaca.
8. Merluza en papillote.

**Porciones declaradas:** 150 g de hidratos / 150–160 g de proteínas / 200 g de verduras de estación / 10 g de grasa saludable (gramos de alimento, no de macronutrientes).

**Condiciones:**
- $11.500 ARS por vianda.
- Mínimo de 5 viandas combinables entre modalidades.
- De 0 a 2 unidades por plato.
- Envío o retiro.
- Tupper propio o envase descartable.
- Opción sin sal.
- Pregunta sobre plan nutricional.
- Campo de comentarios.
- Viandas aptas para freezer.
- Entregas martes, miércoles y jueves, de 10 a 12 h y de 19 a 21 h.
- Pagos en efectivo, transferencia, débito o crédito.

Todo esto es **administrable**: nada queda fijado en el código. No inventar platos ni precios de Keto y Vegano.

---

## 10. CATÁLOGO MAESTRO DE VIANDAS

Biblioteca permanente de platos reutilizables. Cada vianda tiene:

- Datos del plato: nombre, foto, descripción, categoría, ingredientes, guarniciones, preparación, porción, peso aproximado.
- Datos comerciales: precio, costo, disponibilidad, máximo por cliente.
- Seguridad alimentaria: alérgenos, contaminación cruzada conocida, modificaciones permitidas.
- Uso: conservación, calentamiento, aptitud para freezer (confirmada).
- Estado: activa o inactiva.

**Información nutricional:** calorías, proteínas, carbohidratos, grasas, fibra, sodio, peso por componente y porción de referencia. Distinguir gramos de alimento de gramos de macronutrientes. Usar solo datos proporcionados, calculados con recetas verificadas o aprobados por un profesional. Si falta un dato, ocultarlo o indicar "no informado".

Desde la biblioteca se elige rápidamente qué platos van en cada semana.

---

## 11. EXPERIENCIA DEL MENÚ SEMANAL

Interfaz visual con:

- Selector de modalidad.
- Semana vigente, fecha límite e información de entregas.
- Fotos grandes, descripción y precio.
- Selector de cantidad.
- Ingredientes, nutrición disponible y alérgenos.
- Botones de personalizar y agregar.

**Barra inferior persistente en móvil** con total de viandas, importe, viandas que faltan para el mínimo y botón de continuar. Por ejemplo:

> **Llevás 3 viandas. Agregá 2 más para completar tu pedido mínimo.**

El mínimo se valida sumando todas las categorías. Cambiar de categoría no borra la selección.

---

## 12. PLANIFICADOR SEMANAL DE ALIMENTACIÓN

Calendario interactivo de lunes a domingo, con almuerzo y cena. El cliente puede asignar viandas, reordenar, repetir, eliminar, ver el total, guardar su plan y recuperar uno anterior adaptándolo al menú vigente.

Es independiente del calendario de producción y entrega del negocio, y **es opcional** para comprar.

---

## 13. PERFIL ALIMENTARIO DEL CLIENTE

Área privada **Mi perfil alimentario**.

**Preferencias:** alimentación habitual, modalidad preferida, ingredientes favoritos y no deseados, preparación, porciones y envases.

**Restricciones (diferenciadas):**
- Alergias.
- Intolerancias.
- Restricciones médicas indicadas por un profesional.
- Restricciones por estilo de alimentación.
- Ingredientes que simplemente no desea.

**Catálogo administrable de alérgenos:** trigo y cereales con gluten, leche, huevo, maní, frutos secos, soja, pescado, crustáceos, moluscos, sésamo y otros. No confundir celiaquía, alergia al trigo y otras restricciones relacionadas con el gluten.

**Privacidad:**
- Son datos sensibles: se requiere consentimiento explícito.
- El cliente puede editarlos y eliminarlos.
- Acceso restringido al personal autorizado; la cocina ve solo lo necesario.
- Nunca se usan para publicidad ni se comparten con terceros.

---

## 14. PERSONALIZACIÓN DE VIANDAS

**Modificaciones:** sin sal, sin un ingrediente, cambio de guarnición, porción, ingrediente adicional, punto de cocción (si es viable) y observaciones.

Se pueden aplicar a todo el pedido, a una vianda o a **una unidad concreta**: dos unidades del mismo plato se personalizan por separado.

El administrador define qué modificaciones están permitidas o no, cuáles son gratuitas y cuáles tienen costo, qué sustituciones existen y cuáles requieren revisión manual. El sistema nunca promete modificaciones que la cocina no pueda hacer.

Cada indicación llega a cocina identificada de forma inequívoca.

---

## 15. SISTEMA DE ALERTAS ALIMENTARIAS

El sistema compara las restricciones del cliente con los ingredientes y alérgenos de cada plato.

Si hay posible incompatibilidad:
- Mostrar una advertencia clara que identifique el ingrediente.
- Ofrecer otra vianda o pedir revisión de cocina.
- Bloquear la confirmación automática.

Distinguir entre: ingrediente presente, posible contaminación cruzada, información pendiente de verificar y preparación personalizada aprobada. La ausencia de un alérgeno registrado **no** garantiza que el plato sea seguro.

Los pedidos con restricciones que requieren revisión se aprueban **antes** del pago definitivo. Si la cocina no puede garantizar la preparación, se informa al cliente, que puede modificar o cancelar.

En cocina, las alergias se destacan visualmente y nunca quedan escondidas en los comentarios.

---

## 16. PLANES NUTRICIONALES PERSONALIZADOS

Sección **¿Tenés un plan nutricional?** El cliente indica si sigue un plan profesional, adjunta PDF o imágenes, indica porciones e instrucciones y solicita una adaptación.

Flujo:
1. El cliente envía el plan.
2. Administración lo recibe.
3. Se revisa la viabilidad.
4. Se arma una propuesta con viandas, cambios, cantidades y precio.
5. El cliente la acepta.
6. Se habilita el pago.
7. El pedido pasa a producción.

La plataforma no diagnostica ni diseña dietas médicas: solo gestiona planes que aporta el cliente y que revisa el personal.

---

## 17. PLANES SEMANALES Y CLIENTES RECURRENTES

**Packs configurables** (5, 10, 15 o personalizado) con cantidad, categorías, precio, descuento, condiciones y entrega. Se publican solo con autorización del administrador.

**Para clientes recurrentes:** recordar preferencias, consultar el historial, repetir configuraciones, avisar de cada menú nuevo, pedir rápido y guardar favoritos. No se repite un pedido con platos que ya no están disponibles.

La arquitectura queda preparada para suscripciones futuras, sin cobros recurrentes sin autorización explícita.

---

## 18. CARRITO DE COMPRAS INTELIGENTE

**Muestra:** vianda, categoría, cantidad, precio unitario, modificaciones, adicionales, subtotal, descuentos, envío, total de viandas e importe total.

**Permite:** cambiar cantidades, editar personalizaciones, eliminar, combinar categorías, aplicar cupones, seguir comprando y guardar el pedido temporalmente.

**Se valida en el servidor:** mínimo, máximos por plato, disponibilidad, cierre, precios, modificaciones, capacidad y restricciones pendientes. Nunca se confía solo en los importes calculados en el navegador.

---

## 19. FINALIZACIÓN DEL PEDIDO

Compra como invitado o con cuenta. Datos mínimos:
- Nombre y apellido.
- Teléfono o WhatsApp.
- Email (si corresponde).
- Modalidad, dirección, día y franja.
- Envase y método de pago.
- Observaciones.

Antes de confirmar se muestra un resumen completo (viandas, modificaciones, restricciones, entrega, envase e importe definitivo), que el cliente puede corregir antes de pagar.

---

## 20. SISTEMA DE ENTREGAS PROGRAMADAS

Producción y entregas organizadas en la semana: **no es delivery inmediato**.

El administrador configura días, franjas, capacidad por turno, zonas, costo de envío, fechas especiales y días no laborables, mínimos y límites. La referencia actual es martes, miércoles y jueves, en turno de mañana y de noche, todo editable.

- Una franja llena deja de estar disponible.
- La capacidad se reserva temporalmente durante el pago y se libera si no se completa.
- Modalidades: retiro en el local o envío a domicilio.
- Organización por día, horario, barrio, zona, repartidor y cliente.

---

## 21. SISTEMA DE ENVASES REUTILIZABLES

Opciones: "Uso mi tupper reutilizable" o "Necesito envases descartables".

Son configurables la disponibilidad, el costo, las condiciones, la cantidad y las instrucciones. La elección se ve en el resumen, en cocina, en empaque y en despacho.

No se asume un sistema de depósito o devolución hasta que el negocio lo confirme (queda como ampliación futura).

---

## 22. MÉTODOS DE PAGO ARGENTINOS

Moneda: ARS.

**Mercado Pago:** Checkout Bricks como opción preferida y Checkout Pro como alternativa. Medios: saldo de Mercado Pago, crédito, débito y otros habilitados.

**Otros medios:** transferencia bancaria, efectivo al retirar y efectivo contra entrega. Cada medio se activa o desactiva desde administración.

**Transferencia:** se configuran alias, CBU/CVU, titular, banco e instrucciones. El cliente adjunta el comprobante y el pago queda **pendiente hasta que el personal lo confirme**. Un comprobante no equivale a un pago confirmado.

**Seguridad:**
- Las operaciones se crean en el servidor.
- Webhooks oficiales con validación de firma y consulta del estado por API.
- Verificación de importe y moneda, con identificador único por operación.
- Procesamiento idempotente, sin cobros duplicados.
- Registro de pagos rechazados y pendientes, con conciliación y reembolsos.
- Nunca se guardan tarjetas ni CVV ni se exponen credenciales en el frontend.
- No se activan cobros reales sin pruebas y sin credenciales del negocio.

---

## 23. FLUJO AUTOMÁTICO DE PEDIDOS

1. Selección.
2. Personalización.
3. Validación comercial y alimentaria.
4. Modalidad.
5. Día y horario.
6. Disponibilidad.
7. Creación del pedido.
8. Pago.
9. Confirmación.
10. Planificación de cocina.
11. Aviso a administración.
12. Comanda.
13. Producción.
14. Preparación y empaque.
15. Entrega o retiro.
16. Cierre.

Los pedidos con restricciones se aprueban antes del pago. Los pagos en efectivo se confirman según la política del negocio. Los estados operativos y financieros se manejan **por separado**.

**Estados operativos:** Recibido · Pendiente de revisión · Pendiente de pago · Confirmado · Programado para producción · En preparación · En empaque · Listo para entregar · En reparto · Entregado · Retirado · Cancelado.

**Estados financieros:** Pendiente · En revisión · Aprobado · Rechazado · Efectivo pendiente · Reembolsado parcialmente · Reembolsado.

Cada cambio se registra con fecha, hora y usuario.

---

## 24. PANEL DE COCINA Y PRODUCCIÓN SEMANAL (`/cocina`)

Un Kitchen Display System especializado en viandas semanales, que funcione en computadora, tablet y pantalla táctil.

1. **Pedidos individuales:** número, cliente, entrega, cantidad, platos, categorías, personalizaciones, alergias, restricciones, modificaciones aprobadas, envase y estado. Alertas alimentarias bien visibles.
2. **Producción consolidada:** suma automática por plato, fecha de producción, fecha de entrega y variante (estándar, sin sal y otras modificaciones). Cada unidad pertenece a un único grupo, sin duplicados.
3. **Producción especial:** sin sal, modificaciones, planes nutricionales, restricciones y procedimientos especiales, con detalle por unidad.
4. **Planificación por fecha:** hoy, mañana y el resto de la semana, con cantidades pendientes, preparadas y empacadas y la capacidad usada. Administración asigna el día de preparación de cada grupo.
5. **Control:** Pendiente → En preparación → Preparado → Pendiente de empaque → Empacado, sincronizado con administración.

**Notificaciones:** al confirmarse un pedido, la pantalla se actualiza sola con una alerta visual y otra sonora (si el navegador lo permite), recalcula las cantidades y lo asigna a su turno. Recupera el estado tras una desconexión o recarga.

---

## 25. RECETAS, INSUMOS Y PLANIFICACIÓN DE COMPRAS

Cada receta registra ingrediente, cantidad por porción, unidad, rendimiento, merma, costo, proveedor y sustituciones.

A partir de los pedidos confirmados se calculan los insumos necesarios, las existencias, lo que falta comprar y el costo estimado. Si faltan recetas, se indica que la información está incompleta, sin inventar cantidades. La lista de compras se puede exportar.

El módulo se habilita progresivamente.

---

## 26. PANEL DE EMPAQUE Y ETIQUETADO

Muestra pedido, cliente, cantidad, platos, personalizaciones, alertas, envase, fecha y horario. Cada vianda se verifica una por una y el sistema avisa si falta alguna antes de cerrar el pedido.

**Etiquetas imprimibles:** logo, número de pedido, plato, identificador de la vianda, modificaciones, fecha de elaboración, conservación, calentamiento, consumo recomendado (si está validado) y QR opcional.

No se imprime información médica o personal innecesaria ni se calculan vencimientos sin reglas aprobadas.

---

## 27. PANEL DE DESPACHO Y DELIVERY

Los pedidos se agrupan por día, franja, zona, modalidad, repartidor y estado. Cada uno muestra cliente, teléfono, dirección, viandas, envase, importe pendiente y observaciones.

Acciones: confirmar retiro, asignar repartidor, marcar en reparto, confirmar entrega, registrar incidencias y cobros.

El cliente sigue su pedido en una página segura. El repartidor nunca ve datos nutricionales sensibles.

---

## 28. PANEL ADMINISTRATIVO PRINCIPAL (`/admin`)

- **Comercial:** facturación semanal y mensual, ventas cobradas, pedidos por estado, ticket promedio, clientes nuevos y recurrentes, viandas vendidas, promedio por pedido, menús y platos más vendidos, medios de pago, descuentos, reembolsos y pendientes.
- **Producción:** pendientes, preparadas, empacadas y entregadas, por categoría y por día, capacidad, personalizaciones pendientes, pedidos especiales y turnos disponibles.
- **Finanzas:** ingresos brutos y netos, comisiones, costos de ingredientes, envases y reparto, gastos, margen estimado y rentabilidad por plato, menú y semana.

Se distinguen las cifras reales de las estimadas. La rentabilidad neta no se presenta como exacta si faltan costos.

**Filtros:** hoy, esta semana, semana anterior, este mes, mes anterior y rango personalizado.

Los datos son siempre reales; nunca hay gráficos ficticios en producción.

---

## 29. GESTIÓN ADMINISTRATIVA DE MENÚS

Editor visual para:
- Crear menús y platos, subir fotos, descripciones y precios.
- Fijar máximos y el pedido mínimo.
- Gestionar categorías y modificaciones.
- Cargar ingredientes, alérgenos y nutrición.
- Configurar días, franjas y cierre.
- Previsualizar, publicar o programar, duplicar y archivar.

Los cambios **no modifican pedidos ya confirmados**.

---

## 30. GESTIÓN DE CLIENTES — CRM

**Ficha de cliente:** datos de contacto, primera y última compra, historial, cantidad de pedidos, total comprado, modalidad preferida, frecuencia, preferencias de entrega y observaciones. Los datos alimentarios sensibles van en una sección separada con permisos propios.

**Segmentos:** nuevos, recurrentes, frecuentes, inactivos y con propuestas pendientes.

Solo se envían comunicaciones comerciales a quien las autorizó. Nunca se segmenta por salud o alergias.

---

## 31. PANEL DE CAJA (`/caja`)

Incluye:
- Apertura de caja con fondo inicial.
- Cobros en efectivo, electrónicos y por transferencia, con validación de pagos.
- Registro de ingresos, egresos y gastos.
- Pendientes, arqueo, cierre, diferencias e historial.

**Pedidos manuales** (WhatsApp, Instagram, teléfono o en el local): entran al **mismo** flujo de producción, con las mismas reglas.

Comprobantes internos; queda preparada la futura integración con ARCA previa validación fiscal. Un comprobante interno nunca se presenta como factura oficial.

---

## 32. PROMOCIONES Y FIDELIZACIÓN

Cupones, descuentos porcentuales y fijos, promociones semanales, packs, beneficios por volumen, envío gratis y beneficios para clientes nuevos y frecuentes.

Cada promoción tiene inicio, vencimiento, condiciones, límite de usos, categorías y estado, y se valida en el servidor. Queda preparada una ampliación de puntos y recompensas.

---

## 33. NOTIFICACIONES Y COMUNICACIÓN

- **Administración:** nuevo pedido, pago, transferencia pendiente, restricción a revisar, plan nutricional, capacidad por agotarse, cancelación, reembolso e incidencia.
- **Cocina:** pedido confirmado, modificación autorizada, cancelación, pedido especial, producción próxima y empaque pendiente.
- **Cliente:** menú nuevo, recordatorio de cierre, pedido recibido, aclaraciones, pago confirmado, pedido listo, en reparto y entregado.

Integración con **WhatsApp Business Platform** por canales oficiales y aviso por email. La operación interna no depende de WhatsApp.

---

## 34. ROLES Y PERMISOS

- **Propietario/administrador:** acceso total.
- **Cocina:** comandas, producción, ingredientes, recetas, modificaciones, alertas y estados.
- **Empaque:** viandas preparadas, identificación, etiquetas, control y envases.
- **Caja:** cobros, pagos, transferencias, pedidos manuales, movimientos y cierres.
- **Repartidor:** solo entregas asignadas, direcciones, teléfonos, cobros pendientes y confirmaciones.
- **Profesional nutricional (opcional):** planes, solicitudes, nutrición y validación de propuestas.
- **Consumidor:** solo sus propios pedidos, perfil, preferencias, direcciones, documentos e historial.

Los permisos se aplican en el frontend, el backend y la base de datos (RLS). Cambiar la URL nunca da acceso.

---

## 35. ARQUITECTURA TECNOLÓGICA

**Stack:**
- Next.js (App Router), React, TypeScript y Tailwind CSS.
- **Motion** para animaciones.
- Supabase: PostgreSQL, Auth, Realtime y Storage.
- SDK oficial de Mercado Pago.
- GitHub, con despliegue en Vercel o Netlify.

**Arquitectura modular:** interfaz comercial, interfaz administrativa, lógica de negocio, pagos, base de datos, producción, permisos y notificaciones van separados.

**localStorage** se usa solo para el carrito temporal, las preferencias de interfaz y el control de la animación inicial. Los datos comerciales van en PostgreSQL.

**Región:** zona horaria `America/Argentina/Buenos_Aires` y formato `es-AR` en fechas y moneda.

---

## 36. ESTRUCTURA DE BASE DE DATOS

- **Usuarios y clientes:** profiles, roles, user_roles, customers, customer_addresses, customer_food_profiles, customer_allergies, customer_preferences, customer_consents, nutritional_plans.
- **Menús y productos:** weekly_menus, menu_categories, weekly_menu_items, dishes, dish_variants, dish_ingredients, ingredients, allergens, dish_allergens, nutrition_facts, recipes, recipe_items, customization_options.
- **Pedidos:** orders, order_items, order_item_customizations, order_restriction_snapshots, order_status_history, order_reviews, scheduled_orders.
- **Producción:** production_batches, production_batch_items, production_tasks, production_logs, packaging_tasks, packaging_types, meal_labels.
- **Pagos y finanzas:** payments, payment_events, refunds, transfer_receipts, cash_registers, cash_sessions, cash_movements, expenses.
- **Entregas:** delivery_zones, delivery_slots, delivery_capacity, deliveries, delivery_assignments.
- **Configuración y marketing:** promotions, coupons, customer_favorites, notifications, business_settings, audit_logs.

La estructura se puede optimizar sin redundancias. Usar relaciones, índices, restricciones y transacciones.

Cada pedido guarda una **copia histórica** del nombre, el precio, los ingredientes y las modificaciones de cada plato.

---

## 37. SEGURIDAD Y PROTECCIÓN DE DATOS

- RLS, validación en el servidor, roles, autenticación segura y rutas protegidas.
- Secretos fuera del repositorio, auditoría, idempotencia y rate limiting.
- Backups, HTTPS y gestión de sesiones.
- Política de privacidad y consentimiento para datos sensibles.
- Documentos sensibles en almacenamiento privado, sin enlaces públicos permanentes.
- Nadie ve pedidos ajenos.
- Derecho a revisar, modificar y eliminar los datos propios.
- Validar los requisitos legales argentinos (Ley 25.326 de Protección de Datos Personales y normativa alimentaria) antes de la operación comercial.

---

## 38. RENDIMIENTO, ACCESIBILIDAD Y EXPERIENCIA MÓVIL

- Imágenes en WebP o AVIF, carga progresiva, consultas eficientes, paginación y caché pública.
- Accesibilidad AA: contraste y navegación por teclado.
- Diseño responsive, SEO y metadatos sociales.
- **PWA instalable.**
- Paneles cómodos en tablet.
- Si no hay conexión, se indica claramente. Nunca se confirman operaciones que el servidor no aceptó.

---

## 39. REPORTES Y EXPORTACIONES

En PDF y Excel/CSV:
- Ventas por semana, mes y categoría, y productos vendidos.
- Pagos recibidos y pendientes, gastos, rentabilidad estimada y cierres de caja.
- Producción consolidada y por día, pedidos personalizados y lista de compras.
- Entregas programadas y pedidos pendientes.

Cada reporte incluye logo, negocio, fecha, período y totales. Las exportaciones con datos sensibles requieren permisos.

---

## 40. ESCENARIO COMPLETO DE FUNCIONAMIENTO

1. El administrador publica el menú semanal: Equilibrado, Keto y Vegano.
2. Un cliente llega desde Instagram, ve la animación del logo y entra a la home.
3. Elige 3 viandas Equilibradas, 2 Keto y 1 Vegana: seis viandas en un solo carrito.
4. Pide todas sin sal e informa alergia a frutos secos.
5. El sistema detecta que es necesaria una revisión.
6. Administración la consulta y aprueba lo que es viable.
7. El cliente elige envío a domicilio, una franja y tupper propio, y paga con Mercado Pago.
8. El servidor verifica el cobro, confirma el pedido y lo envía a cocina.
9. Las viandas se suman a la producción consolidada, con las preparaciones especiales separadas.
10. Cocina registra su avance y empaque verifica y etiqueta.
11. Despacho entrega y el cliente ve cada estado.
12. Administración ve ingresos, costos y producción.

Todo queda registrado y sincronizado.

---

## 41. PRUEBAS OBLIGATORIAS

**Menús:**
- Creación y publicación programada de un menú, y cambio de semana.

**Carrito y personalización:**
- Combinación de modalidades.
- Pedido mínimo y límites por plato.
- Personalización por unidad y general.

**Seguridad alimentaria:**
- Alergias e incompatibilidades.
- Revisión manual.
- Protección de los planes nutricionales.

**Compra y pago:**
- Compra como invitado y con cuenta.
- Pagos aprobados, rechazados y pendientes, y webhook duplicado.
- Transferencia con revisión y efectivo.

**Cocina:**
- Recepción en cocina y consolidación correcta.
- Separación de las preparaciones especiales.
- Cancelaciones que actualizan la producción.

**Entregas:**
- Capacidad y franjas.
- Etiquetas, empaque, despacho y seguimiento.

**Administración:**
- Caja (apertura y cierre) y métricas.
- Seguridad de roles.
- Reconexión del panel de cocina.
- Funcionamiento en móvil.

Ninguna funcionalidad se da por terminada si tiene botones sin acción, datos simulados sin identificar o integraciones a medias.

---

## 42. FASES DE DESARROLLO (revisadas)

Cada fase es funcional, verificable y desplegable.

### Fase 1 — Web comercial (sin backend)
- Identidad, animación oficial del logo, home y menú semanal desde un archivo de datos tipado (`src/data/`).
- Carrito con mínimo de 5, máximo de 2 por plato y barra persistente en móvil.
- Opción sin sal y comentarios.
- **Cierre del pedido:** mientras no exista backend, el pedido se envía por WhatsApp con un mensaje prearmado, o se deriva al formulario actual de Tally con el resumen copiado.

### Fase 2 — Infraestructura y pedidos reales
- Supabase: esquema, RLS, Auth y roles.
- Pedidos reales, entregas y capacidad.
- Mercado Pago (sandbox) y transferencias.

### Fase 3 — Administración y cocina
- Editor de menús y gestión de pedidos.
- Producción consolidada, alertas alimentarias y notificaciones.
- KDS en tiempo real.

### Fase 4 — Operación completa
- Perfil alimentario y personalización por unidad.
- Planes nutricionales.
- Empaque, etiquetas, despacho, caja, CRM y reportes.

### Fase 5 — Optimización y ampliación
- Recetas, compras, costos y rentabilidad.
- Fidelización y planes recurrentes.
- Planificador semanal e integraciones autorizadas.

---

## 43. ENTREGABLES DEL PROYECTO

- Código fuente y repositorio.
- App responsive.
- Configuración de Supabase, migraciones SQL, RLS y `.env.example` sin secretos.
- Integración con Mercado Pago.
- Documentación de instalación y despliegue.
- Manuales de administración, cocina, caja, empaque y despacho, y guía del consumidor.
- Funcionalidades documentadas, registro de pruebas y configuraciones pendientes.

---

## 44. INSTRUCCIÓN FINAL

Construir La Casa del Arrabal como una plataforma gastronómica de alto nivel, especializada en alimentación saludable personalizada y producción semanal de viandas. No es una tienda genérica de comida rápida ni la copia de un restaurante tradicional.

Combinar una excelente experiencia de compra con una gestión interna eficiente. Respetar el logo y la animación oficiales. Usar el formulario actual como referencia operativa y automatizar lo que hoy es manual.

Antes de cada fase, definir la arquitectura, el modelo de datos y los flujos. No sacrificar funcionalidad por estética ni estética por funcionalidad. El resultado debe ser una plataforma comercial real, no una demostración visual.
