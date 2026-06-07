// seed: búsquedas, eventos, logs
use("travely_nosql");

db.historial_busquedas.insertMany([
  { cliente_id: TRAVELY_IDS.cliente_maria, termino: "cartagena playa", filtros: { precio_max: 5000000, duracion_dias: 5 }, resultados: 12, fecha: ISODate("2025-05-28T09:10:00Z"), dispositivo: "mobile", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_maria, termino: "san andres todo incluido", filtros: { precio_max: 3500000 }, resultados: 8, fecha: ISODate("2025-04-01T09:50:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_carlos, termino: "santa marta ecoturismo", filtros: { tags: ["aventura"] }, resultados: 6, fecha: ISODate("2025-05-18T08:00:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_ana, termino: "san andres", filtros: {}, resultados: 15, fecha: ISODate("2025-05-12T09:30:00Z"), dispositivo: "mobile", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_ana, termino: "paris europa", filtros: { precio_max: 20000000 }, resultados: 4, fecha: ISODate("2025-04-20T15:30:00Z"), dispositivo: "web", convertido_reserva: false },
  { cliente_id: TRAVELY_IDS.cliente_juan, termino: "miami shopping", filtros: { mes: "septiembre" }, resultados: 3, fecha: ISODate("2025-03-01T08:30:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_sofia, termino: "paris 8 dias", filtros: { clase: "premium" }, resultados: 2, fecha: ISODate("2025-04-20T15:45:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_laura, termino: "san andres diciembre", filtros: { precio_max: 3000000 }, resultados: 10, fecha: ISODate("2025-06-01T11:50:00Z"), dispositivo: "mobile", convertido_reserva: false },
  { cliente_id: TRAVELY_IDS.cliente_valentina, termino: "cartagena romantico", filtros: { tags: ["romantico"] }, resultados: 7, fecha: ISODate("2025-05-20T14:30:00Z"), dispositivo: "mobile", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_diego, termino: "eje cafetero medellin", filtros: {}, resultados: 5, fecha: ISODate("2025-05-05T10:30:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_thomas, termino: "cartagena luxury", filtros: { estrellas: 5 }, resultados: 4, fecha: ISODate("2025-05-25T19:00:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: null, termino: "cancun todo incluido", filtros: { precio_max: 8000000 }, resultados: 6, fecha: ISODate("2025-06-02T22:00:00Z"), dispositivo: "web", convertido_reserva: false },
  { cliente_id: null, termino: "bogota hotel", filtros: {}, resultados: 20, fecha: ISODate("2025-06-02T21:30:00Z"), dispositivo: "mobile", convertido_reserva: false },
  { cliente_id: TRAVELY_IDS.cliente_andres, termino: "cafe zona cafetera", filtros: { tags: ["café"] }, resultados: 3, fecha: ISODate("2025-03-20T13:00:00Z"), dispositivo: "web", convertido_reserva: true },
  { cliente_id: TRAVELY_IDS.cliente_maria, termino: "caribe verano", filtros: { promocion: true }, resultados: 9, fecha: ISODate("2025-05-10T14:00:00Z"), dispositivo: "mobile", convertido_reserva: true }
]);

db.eventos_usuario.insertMany([
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "login", detalle: { metodo: "email", ip: "190.85.12.45" }, fecha: ISODate("2025-05-28T09:15:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "busqueda", detalle: { termino: "cartagena playa" }, fecha: ISODate("2025-05-28T09:10:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "reserva_creada", detalle: { reserva_id: TRAVELY_IDS.reserva_001, codigo: "TRV-2025-00001" }, fecha: ISODate("2025-05-10T14:22:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "pago_completado", detalle: { monto: 4850000, metodo: "tarjeta_credito" }, fecha: ISODate("2025-05-10T14:45:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_ana, tipo: "login", detalle: { metodo: "google_oauth" }, fecha: ISODate("2025-06-01T10:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_ana, tipo: "reserva_creada", detalle: { reserva_id: TRAVELY_IDS.reserva_002 }, fecha: ISODate("2025-05-12T10:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_juan, tipo: "reserva_cancelada", detalle: { reserva_id: TRAVELY_IDS.reserva_004, motivo: "Cambio de planes laborales" }, fecha: ISODate("2025-03-15T11:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_sofia, tipo: "review_publicada", detalle: { destino: "París", calificacion: 5 }, fecha: ISODate("2024-12-01T18:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_laura, tipo: "registro", detalle: { canal: "web", referido: "instagram" }, fecha: ISODate("2025-01-10T12:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_thomas, tipo: "reserva_creada", detalle: { reserva_id: TRAVELY_IDS.reserva_006 }, fecha: ISODate("2025-05-25T20:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_valentina, tipo: "aplico_promocion", detalle: { codigo: "VERANO2025", descuento: 1455000 }, fecha: ISODate("2025-05-20T15:00:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_carlos, tipo: "login", detalle: { metodo: "email" }, fecha: ISODate("2025-05-25T18:40:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_diego, tipo: "busqueda", detalle: { termino: "eje cafetero" }, fecha: ISODate("2025-05-05T10:30:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_maria, tipo: "click_promocion", detalle: { promo_id: TRAVELY_IDS.promo_verano2025 }, fecha: ISODate("2025-05-10T13:55:00Z") },
  { cliente_id: TRAVELY_IDS.cliente_ana, tipo: "pago_completado", detalle: { monto: 6400000, metodo: "pse" }, fecha: ISODate("2025-05-12T10:30:00Z") }
]);

db.logs_sistema.insertMany([
  { nivel: "INFO", servicio: "api-reservas", mensaje: "Reserva TRV-2025-00001 confirmada", metadata: { reserva_id: "674a80000000000000000001" }, timestamp: ISODate("2025-05-10T14:45:00Z") },
  { nivel: "INFO", servicio: "api-pagos", mensaje: "Pago aprobado vía Stripe", metadata: { referencia: "PAY-STRIPE-7829341", monto: 4850000 }, timestamp: ISODate("2025-05-10T14:45:01Z") },
  { nivel: "WARN", servicio: "api-amadeus", mensaje: "Latencia elevada en búsqueda de vuelos", metadata: { latencia_ms: 890, origen: "BOG", destino: "CTG" }, timestamp: ISODate("2025-06-03T05:30:00Z") },
  { nivel: "ERROR", servicio: "api-pagos", mensaje: "Timeout en gateway PSE", metadata: { banco: "Banco de Bogotá", intento: 2 }, timestamp: ISODate("2025-05-18T08:55:00Z") },
  { nivel: "INFO", servicio: "scheduler", mensaje: "Sincronización de inventario de vuelos completada", metadata: { vuelos_actualizados: 156 }, timestamp: ISODate("2025-06-03T04:00:00Z") },
  { nivel: "INFO", servicio: "api-notificaciones", mensaje: "Email de confirmación enviado", metadata: { cliente_email: "maria.rodriguez@gmail.com", template: "confirmacion_reserva" }, timestamp: ISODate("2025-05-10T14:46:00Z") },
  { nivel: "DEBUG", servicio: "api-busqueda", mensaje: "Query ejecutada", metadata: { termino: "cartagena", resultados: 12, tiempo_ms: 45 }, timestamp: ISODate("2025-05-28T09:10:00Z") },
  { nivel: "INFO", servicio: "api-reservas", mensaje: "Reserva TRV-2025-00004 cancelada", metadata: { motivo: "Cambio de planes laborales" }, timestamp: ISODate("2025-03-15T11:00:00Z") },
  { nivel: "ERROR", servicio: "api-amadeus", mensaje: "Rate limit excedido", metadata: { requests_por_minuto: 105, limite: 100 }, timestamp: ISODate("2025-06-02T14:22:00Z") },
  { nivel: "INFO", servicio: "kafka-consumer", mensaje: "Evento reserva procesado desde topic travely.reservas", metadata: { partition: 2, offset: 45892 }, timestamp: ISODate("2025-05-12T10:30:05Z") },
  { nivel: "WARN", servicio: "api-auth", mensaje: "Intento de login fallido", metadata: { email: "usuario@fake.com", ip: "203.0.113.50" }, timestamp: ISODate("2025-06-01T03:15:00Z") },
  { nivel: "INFO", servicio: "backup", mensaje: "Backup incremental completado", metadata: { tamaño_mb: 245, colecciones: 18 }, timestamp: ISODate("2025-06-03T02:00:00Z") }
]);

print("✓ Historial búsquedas, eventos y logs insertados");
