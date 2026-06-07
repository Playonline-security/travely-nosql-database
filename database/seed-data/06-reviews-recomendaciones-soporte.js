// seed: reviews, recomendaciones, soporte, notificaciones
use("travely_nosql");

db.reviews.insertMany([
  {
    cliente_id: TRAVELY_IDS.cliente_maria,
    tipo_entidad: "paquete",
    entidad_id: TRAVELY_IDS.paquete_caribe_premium,
    calificacion: 5,
    titulo: "Experiencia inolvidable en Cartagena",
    comentario: "El hotel Sofitel es espectacular y el tour a las Islas del Rosario superó expectativas. Recomendado 100%.",
    fecha: ISODate("2024-08-10T20:00:00Z"),
    verificada: true,
    util_count: 23
  },
  {
    cliente_id: TRAVELY_IDS.cliente_ana,
    tipo_entidad: "paquete",
    entidad_id: TRAVELY_IDS.paquete_san_andres,
    calificacion: 4,
    titulo: "Buen paquete, traslados mejorables",
    comentario: "San Andrés es hermoso. El único detalle fue la espera en el aeropuerto para el traslado al hotel.",
    fecha: ISODate("2024-12-22T14:30:00Z"),
    verificada: true,
    util_count: 8
  },
  {
    cliente_id: TRAVELY_IDS.cliente_sofia,
    tipo_entidad: "destino",
    entidad_id: TRAVELY_IDS.destino_paris,
    calificacion: 5,
    titulo: "París cumple todas las expectativas",
    comentario: "Viaje organizado impecablemente. El Louvre y Versalles fueron lo mejor del viaje.",
    fecha: ISODate("2024-12-01T18:00:00Z"),
    verificada: true,
    util_count: 15
  },
  {
    cliente_id: TRAVELY_IDS.cliente_carlos,
    tipo_entidad: "hotel",
    entidad_id: TRAVELY_IDS.hotel_ibis,
    calificacion: 4,
    titulo: "Buena relación calidad-precio",
    comentario: "Hotel sencillo pero limpio y bien ubicado para explorar Santa Marta y Tayrona.",
    fecha: ISODate("2024-11-05T10:00:00Z"),
    verificada: true,
    util_count: 5
  },
  {
    cliente_id: TRAVELY_IDS.cliente_thomas,
    tipo_entidad: "hotel",
    entidad_id: TRAVELY_IDS.hotel_sofitel,
    calificacion: 5,
    titulo: "Luxury at its finest",
    comentario: "World-class service. The convent architecture combined with modern amenities is unique.",
    fecha: ISODate("2024-09-15T16:00:00Z"),
    verificada: true,
    util_count: 31
  },
  {
    cliente_id: TRAVELY_IDS.cliente_valentina,
    tipo_entidad: "paquete",
    entidad_id: TRAVELY_IDS.paquete_caribe_premium,
    calificacion: 5,
    titulo: "Perfecto para luna de miel",
    comentario: "Reservamos con la promo de verano y valió totalmente la pena. La cena romántica incluida fue un detalle especial.",
    fecha: ISODate("2025-01-20T12:00:00Z"),
    verificada: false,
    util_count: 12
  },
  {
    cliente_id: TRAVELY_IDS.cliente_diego,
    tipo_entidad: "paquete",
    entidad_id: TRAVELY_IDS.paquete_cafe_cultura,
    calificacion: 4,
    titulo: "Ruta del café muy completa",
    comentario: "Aprendimos mucho sobre el proceso del café. Medellín y Salento son destinos que hay que conocer.",
    fecha: ISODate("2024-10-08T09:00:00Z"),
    verificada: true,
    util_count: 7
  },
  {
    cliente_id: TRAVELY_IDS.cliente_juan,
    tipo_entidad: "operador",
    entidad_id: TRAVELY_IDS.operador_global_voyages,
    calificacion: 3,
    titulo: "Atención mejorable",
    comentario: "Tuve que cancelar por trabajo y el proceso de reembolso tardó más de lo esperado.",
    fecha: ISODate("2025-03-20T11:00:00Z"),
    verificada: true,
    util_count: 4
  }
]);

db.recomendaciones.insertMany([
  {
    cliente_id: TRAVELY_IDS.cliente_maria,
    tipo: "basada_en_historial",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_san_andres, TRAVELY_IDS.paquete_santa_marta],
    score: 0.92,
    razon: "Cliente frecuente de destinos caribeños con preferencia playa/romántico",
    generada_en: ISODate("2025-05-28T09:20:00Z"),
    vista: false
  },
  {
    cliente_id: TRAVELY_IDS.cliente_carlos,
    tipo: "basada_en_historial",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_cafe_cultura, TRAVELY_IDS.paquete_santa_marta],
    score: 0.87,
    razon: "Preferencia por aventura y ecoturismo",
    generada_en: ISODate("2025-05-25T18:45:00Z"),
    vista: true
  },
  {
    cliente_id: TRAVELY_IDS.cliente_ana,
    tipo: "basada_en_historial",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_europa_clasica, TRAVELY_IDS.paquete_miami_shopping],
    score: 0.95,
    razon: "Cliente platinum con alto gasto en destinos internacionales",
    generada_en: ISODate("2025-06-01T10:05:00Z"),
    vista: false
  },
  {
    cliente_id: TRAVELY_IDS.cliente_laura,
    tipo: "basada_en_busqueda",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_san_andres],
    score: 0.78,
    razon: "Búsquedas recientes de San Andrés en diciembre",
    generada_en: ISODate("2025-06-01T12:00:00Z"),
    vista: false
  },
  {
    cliente_id: TRAVELY_IDS.cliente_sofia,
    tipo: "trending",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_caribe_premium, TRAVELY_IDS.paquete_europa_clasica],
    score: 0.81,
    razon: "Paquetes más vendidos en segmento premium",
    generada_en: ISODate("2025-06-02T08:00:00Z"),
    vista: true
  },
  {
    cliente_id: TRAVELY_IDS.cliente_andres,
    tipo: "basada_en_historial",
    paquetes_sugeridos: [TRAVELY_IDS.paquete_cafe_cultura],
    score: 0.85,
    razon: "Interés en destinos de café y montaña (Pereira/Manizales)",
    generada_en: ISODate("2025-04-28T16:35:00Z"),
    vista: true
  }
]);

db.soporte_clientes.insertMany([
  {
    ticket_id: "SUP-2025-001",
    cliente_id: TRAVELY_IDS.cliente_juan,
    reserva_id: TRAVELY_IDS.reserva_004,
    categoria: "cancelacion_reembolso",
    asunto: "Consulta sobre reembolso reserva Miami",
    descripcion: "Cancelé mi reserva el 15 de marzo y aún no veo el reembolso reflejado en mi tarjeta.",
    estado: "resuelto",
    prioridad: "alta",
    agente: "Laura Méndez",
    mensajes: [
      { autor: "cliente", texto: "Cancelé mi reserva el 15 de marzo...", fecha: ISODate("2025-03-18T10:00:00Z") },
      { autor: "agente", texto: "Su reembolso fue procesado el 16 de marzo. Puede tardar 5-10 días hábiles.", fecha: ISODate("2025-03-18T14:30:00Z") }
    ],
    creado_en: ISODate("2025-03-18T10:00:00Z"),
    resuelto_en: ISODate("2025-03-25T09:00:00Z")
  },
  {
    ticket_id: "SUP-2025-002",
    cliente_id: TRAVELY_IDS.cliente_laura,
    reserva_id: TRAVELY_IDS.reserva_007,
    categoria: "pago",
    asunto: "Problema con pago pendiente",
    descripcion: "Intenté pagar con Nequi pero la transacción quedó en pendiente.",
    estado: "en_proceso",
    prioridad: "media",
    agente: "Carlos Ríos",
    mensajes: [
      { autor: "cliente", texto: "Mi pago con Nequi no se confirmó...", fecha: ISODate("2025-06-01T15:00:00Z") }
    ],
    creado_en: ISODate("2025-06-01T15:00:00Z")
  },
  {
    ticket_id: "SUP-2025-003",
    cliente_id: TRAVELY_IDS.cliente_maria,
    categoria: "consulta_general",
    asunto: "Modificar fechas de viaje Cartagena",
    descripcion: "¿Puedo cambiar las fechas de mi reserva TRV-2025-00001 al mes de agosto?",
    estado: "abierto",
    prioridad: "baja",
    agente: null,
    mensajes: [
      { autor: "cliente", texto: "Necesito cambiar fechas por compromiso laboral.", fecha: ISODate("2025-06-03T08:00:00Z") }
    ],
    creado_en: ISODate("2025-06-03T08:00:00Z")
  },
  {
    ticket_id: "SUP-2024-089",
    cliente_id: TRAVELY_IDS.cliente_ana,
    reserva_id: TRAVELY_IDS.reserva_009,
    categoria: "experiencia",
    asunto: "Felicitación por el servicio",
    descripcion: "Quiero agradecer por la excelente organización del viaje a San Andrés.",
    estado: "cerrado",
    prioridad: "baja",
    agente: "Patricia Gómez",
    mensajes: [
      { autor: "cliente", texto: "Excelente servicio, volveré a reservar con Travely.", fecha: ISODate("2024-12-23T10:00:00Z") },
      { autor: "agente", texto: "¡Gracias Ana! Le hemos acreditado 500 puntos de fidelidad.", fecha: ISODate("2024-12-23T11:00:00Z") }
    ],
    creado_en: ISODate("2024-12-23T10:00:00Z"),
    resuelto_en: ISODate("2024-12-23T11:00:00Z")
  }
]);

db.notificaciones.insertMany([
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "confirmacion_reserva", canal: "email", titulo: "Reserva confirmada - Cartagena", leida: true, enviada_en: ISODate("2025-05-10T14:46:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "promocion", canal: "push", titulo: "15% OFF en Caribe - VERANO2025", leida: false, enviada_en: ISODate("2025-06-01T10:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_ana, tipo: "confirmacion_reserva", canal: "email", titulo: "Reserva confirmada - San Andrés", leida: true, enviada_en: ISODate("2025-05-12T10:31:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_laura, tipo: "recordatorio_pago", canal: "email", titulo: "Completa el pago de tu reserva", leida: false, enviada_en: ISODate("2025-06-02T09:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_sofia, tipo: "recordatorio_viaje", canal: "push", titulo: "Tu viaje a París es en 4 meses", leida: false, enviada_en: ISODate("2025-06-01T08:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_carlos, tipo: "recomendacion", canal: "email", titulo: "Te recomendamos: Eje Cafetero", leida: true, enviada_en: ISODate("2025-05-26T07:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_juan, tipo: "reembolso", canal: "email", titulo: "Reembolso procesado - Reserva Miami", leida: true, enviada_en: ISODate("2025-03-16T10:30:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_valentina, tipo: "confirmacion_reserva", canal: "sms", titulo: "Reserva TRV-2025-00008 confirmada", leida: true, enviada_en: ISODate("2025-05-20T15:46:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_thomas, tipo: "confirmacion_reserva", canal: "email", titulo: "Booking confirmed - Cartagena Premium", leida: true, enviada_en: ISODate("2025-05-25T20:31:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_diego, tipo: "promocion", canal: "push", titulo: "Nuevos paquetes de aventura disponibles", leida: false, enviada_en: ISODate("2025-05-15T12:00:00Z") }
]);

print("✓ Reviews, recomendaciones, soporte y notificaciones insertados");
