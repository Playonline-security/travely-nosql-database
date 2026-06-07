// seed: pagos, facturas, api_servicios
use("travely_nosql");

db.pagos.insertMany([
  {
    _id: TRAVELY_IDS.pago_001,
    reserva_id: TRAVELY_IDS.reserva_001,
    cliente_id: TRAVELY_IDS.cliente_maria,
    monto_cop: 4850000,
    metodo: "tarjeta_credito",
    detalle_metodo: { marca: "Visa", ultimos_digitos: "4532", cuotas: 1 },
    estado: "aprobado",
    referencia_externa: "PAY-STRIPE-7829341",
    procesado_en: ISODate("2025-05-10T14:45:00Z"),
    gateway: "Stripe"
  },
  {
    _id: TRAVELY_IDS.pago_002,
    reserva_id: TRAVELY_IDS.reserva_002,
    cliente_id: TRAVELY_IDS.cliente_ana,
    monto_cop: 6400000,
    metodo: "pse",
    detalle_metodo: { banco: "Bancolombia", referencia_pse: "PSE-20250512-8891" },
    estado: "aprobado",
    referencia_externa: "PAY-PSE-8891234",
    procesado_en: ISODate("2025-05-12T10:30:00Z"),
    gateway: "PayU"
  },
  {
    _id: TRAVELY_IDS.pago_003,
    reserva_id: TRAVELY_IDS.reserva_003,
    cliente_id: TRAVELY_IDS.cliente_sofia,
    monto_cop: 15800000,
    metodo: "tarjeta_credito",
    detalle_metodo: { marca: "Mastercard", ultimos_digitos: "8901", cuotas: 12 },
    estado: "aprobado",
    referencia_externa: "PAY-STRIPE-7829456",
    procesado_en: ISODate("2025-04-20T16:15:00Z"),
    gateway: "Stripe"
  },
  {
    _id: TRAVELY_IDS.pago_004,
    reserva_id: TRAVELY_IDS.reserva_005,
    cliente_id: TRAVELY_IDS.cliente_carlos,
    monto_cop: 1606500,
    metodo: "nequi",
    detalle_metodo: { telefono: "+57 320 9876543" },
    estado: "aprobado",
    referencia_externa: "PAY-NEQUI-5566778",
    procesado_en: ISODate("2025-05-18T09:00:00Z"),
    gateway: "Nequi"
  },
  {
    _id: TRAVELY_IDS.pago_005,
    reserva_id: TRAVELY_IDS.reserva_004,
    cliente_id: TRAVELY_IDS.cliente_juan,
    monto_cop: 7200000,
    metodo: "tarjeta_debito",
    detalle_metodo: { marca: "Visa Débito", ultimos_digitos: "1122" },
    estado: "reembolsado",
    referencia_externa: "PAY-STRIPE-7811002",
    procesado_en: ISODate("2025-03-01T09:30:00Z"),
    reembolsado_en: ISODate("2025-03-16T10:00:00Z"),
    gateway: "Stripe"
  },
  {
    reserva_id: TRAVELY_IDS.reserva_006,
    cliente_id: TRAVELY_IDS.cliente_thomas,
    monto_cop: 9700000,
    metodo: "tarjeta_credito",
    detalle_metodo: { marca: "American Express", ultimos_digitos: "3001", cuotas: 1 },
    estado: "aprobado",
    referencia_externa: "PAY-STRIPE-7830100",
    procesado_en: ISODate("2025-05-25T20:30:00Z"),
    gateway: "Stripe"
  },
  {
    reserva_id: TRAVELY_IDS.reserva_008,
    cliente_id: TRAVELY_IDS.cliente_valentina,
    monto_cop: 8245000,
    metodo: "tarjeta_credito",
    detalle_metodo: { marca: "Visa", ultimos_digitos: "7788", cuotas: 6 },
    estado: "aprobado",
    referencia_externa: "PAY-STRIPE-7830250",
    procesado_en: ISODate("2025-05-20T15:45:00Z"),
    gateway: "Stripe"
  },
  {
    reserva_id: TRAVELY_IDS.reserva_010,
    cliente_id: TRAVELY_IDS.cliente_diego,
    monto_cop: 2450000,
    metodo: "daviplata",
    detalle_metodo: { telefono: "+57 312 3456789" },
    estado: "aprobado",
    referencia_externa: "PAY-DAVI-9900123",
    procesado_en: ISODate("2025-05-05T11:20:00Z"),
    gateway: "Daviplata"
  },
  {
    reserva_id: TRAVELY_IDS.reserva_011,
    cliente_id: TRAVELY_IDS.cliente_maria,
    monto_cop: 2720000,
    metodo: "tarjeta_credito",
    detalle_metodo: { marca: "Visa", ultimos_digitos: "4532", cuotas: 3 },
    estado: "aprobado",
    referencia_externa: "PAY-STRIPE-7829100",
    procesado_en: ISODate("2025-04-01T10:30:00Z"),
    gateway: "Stripe"
  },
  {
    reserva_id: TRAVELY_IDS.reserva_009,
    cliente_id: TRAVELY_IDS.cliente_ana,
    monto_cop: 2560000,
    metodo: "pse",
    detalle_metodo: { banco: "Davivienda", referencia_pse: "PSE-20241128-4455" },
    estado: "aprobado",
    referencia_externa: "PAY-PSE-7788990",
    procesado_en: ISODate("2024-11-28T18:30:00Z"),
    gateway: "PayU"
  }
]);

db.facturas.insertMany([
  {
    numero: "FAC-2025-00001",
    reserva_id: TRAVELY_IDS.reserva_001,
    cliente_id: TRAVELY_IDS.cliente_maria,
    pago_id: TRAVELY_IDS.pago_001,
    subtotal_cop: 4850000,
    descuento_cop: 0,
    iva_cop: 0,
    total_cop: 4850000,
    estado: "emitida",
    emitida_en: ISODate("2025-05-10T14:46:00Z"),
    items: [{ descripcion: "Paquete Caribe Premium", cantidad: 1, valor_unitario: 4850000 }]
  },
  {
    numero: "FAC-2025-00002",
    reserva_id: TRAVELY_IDS.reserva_002,
    cliente_id: TRAVELY_IDS.cliente_ana,
    pago_id: TRAVELY_IDS.pago_002,
    subtotal_cop: 6880000,
    descuento_cop: 480000,
    iva_cop: 0,
    total_cop: 6400000,
    estado: "emitida",
    emitida_en: ISODate("2025-05-12T10:31:00Z"),
    items: [{ descripcion: "San Andrés Todo Incluido x2 pasajeros", cantidad: 1, valor_unitario: 6880000 }]
  },
  {
    numero: "FAC-2025-00003",
    reserva_id: TRAVELY_IDS.reserva_003,
    cliente_id: TRAVELY_IDS.cliente_sofia,
    pago_id: TRAVELY_IDS.pago_003,
    subtotal_cop: 15800000,
    descuento_cop: 0,
    iva_cop: 0,
    total_cop: 15800000,
    estado: "emitida",
    emitida_en: ISODate("2025-04-20T16:16:00Z"),
    items: [{ descripcion: "Europa Clásica - París 8 días", cantidad: 1, valor_unitario: 15800000 }]
  },
  {
    numero: "FAC-2024-00156",
    reserva_id: TRAVELY_IDS.reserva_009,
    cliente_id: TRAVELY_IDS.cliente_ana,
    subtotal_cop: 3200000,
    descuento_cop: 640000,
    iva_cop: 0,
    total_cop: 2560000,
    estado: "emitida",
    emitida_en: ISODate("2024-11-28T18:31:00Z"),
    items: [{ descripcion: "San Andrés Todo Incluido", cantidad: 1, valor_unitario: 3200000 }]
  }
]);

db.api_servicios.insertMany([
  {
    _id: TRAVELY_IDS.api_amadeus,
    nombre: "Amadeus GDS",
    tipo: "vuelos_hoteles",
    proveedor: "Amadeus IT Group",
    endpoint_base: "https://api.amadeus.com/v2",
    autenticacion: { tipo: "oauth2", scope: "flight-offers hotel-search" },
    estado: "activo",
    ultima_sincronizacion: ISODate("2025-06-03T06:00:00Z"),
    metricas: { requests_dia: 12500, latencia_promedio_ms: 245, errores_24h: 3 }
  },
  {
    _id: TRAVELY_IDS.api_stripe,
    nombre: "Stripe Payments",
    tipo: "pagos",
    proveedor: "Stripe Inc.",
    endpoint_base: "https://api.stripe.com/v1",
    autenticacion: { tipo: "api_key" },
    estado: "activo",
    ultima_sincronizacion: ISODate("2025-06-03T05:55:00Z"),
    metricas: { requests_dia: 890, latencia_promedio_ms: 120, errores_24h: 0 }
  },
  {
    _id: TRAVELY_IDS.api_sendgrid,
    nombre: "SendGrid Email",
    tipo: "notificaciones",
    proveedor: "Twilio SendGrid",
    endpoint_base: "https://api.sendgrid.com/v3",
    autenticacion: { tipo: "api_key" },
    estado: "activo",
    ultima_sincronizacion: ISODate("2025-06-03T05:50:00Z"),
    metricas: { requests_dia: 3200, latencia_promedio_ms: 85, errores_24h: 1 }
  }
]);

print("✓ Pagos, facturas y API servicios insertados");
