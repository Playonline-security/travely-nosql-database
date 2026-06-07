// seed: paquetes, promociones, reservas
use("travely_nosql");

db.paquetes_turisticos.insertMany([
  {
    _id: TRAVELY_IDS.paquete_caribe_premium,
    nombre: "Caribe Premium - Cartagena 5 días",
    descripcion: "Experiencia premium en la ciudad amurallada con hotel boutique y tour Islas del Rosario.",
    destino_id: TRAVELY_IDS.destino_cartagena,
    operador_id: TRAVELY_IDS.operador_caribe_express,
    incluye: {
      vuelo_id: TRAVELY_IDS.vuelo_av001,
      hotel_id: TRAVELY_IDS.hotel_sofitel,
      traslados: true,
      desayunos: true,
      tours: ["city_tour", "islas_rosario", "cena_romantica"]
    },
    duracion_dias: 5,
    precio_base_cop: 4850000,
    moneda: "COP",
    cupos_disponibles: 12,
    calificacion_promedio: 4.8,
    ventas_totales: 47,
    tags: ["premium", "romantico", "playa"],
    activo: true,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") }
  },
  {
    _id: TRAVELY_IDS.paquete_santa_marta,
    nombre: "Tayrona & Santa Marta Aventura",
    descripcion: "Ecoturismo en el Parque Tayrona con alojamiento económico y guía local.",
    destino_id: TRAVELY_IDS.destino_santa_marta,
    operador_id: TRAVELY_IDS.operador_colombia_tours,
    incluye: {
      vuelo_id: TRAVELY_IDS.vuelo_la001,
      hotel_id: TRAVELY_IDS.hotel_ibis,
      traslados: true,
      desayunos: true,
      tours: ["tayrona", "taganga", "minca"]
    },
    duracion_dias: 4,
    precio_base_cop: 1890000,
    moneda: "COP",
    cupos_disponibles: 25,
    calificacion_promedio: 4.5,
    ventas_totales: 63,
    tags: ["aventura", "ecoturismo", "economico"],
    activo: true,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") }
  },
  {
    _id: TRAVELY_IDS.paquete_europa_clasica,
    nombre: "Europa Clásica - París 8 días",
    descripcion: "Paquete internacional con vuelo directo, hotel céntrico y pase Museo del Louvre.",
    destino_id: TRAVELY_IDS.destino_paris,
    operador_id: TRAVELY_IDS.operador_global_voyages,
    incluye: {
      vuelo_id: TRAVELY_IDS.vuelo_aa001,
      hotel_id: null,
      hotel_nombre_externo: "Hotel Le Marais Paris 4*",
      traslados: true,
      desayunos: true,
      tours: ["torre_eiffel", "louvre", "versailles"]
    },
    duracion_dias: 8,
    precio_base_cop: 15800000,
    moneda: "COP",
    cupos_disponibles: 8,
    calificacion_promedio: 4.9,
    ventas_totales: 22,
    tags: ["internacional", "cultura", "premium"],
    activo: true,
    vigencia: { desde: ISODate("2025-03-01T00:00:00Z"), hasta: ISODate("2025-11-30T23:59:59Z") }
  },
  {
    _id: TRAVELY_IDS.paquete_miami_shopping,
    nombre: "Miami Shopping Experience",
    descripcion: "Vuelo + hotel en South Beach con tour Sawgrass Mills y city tour.",
    destino_id: TRAVELY_IDS.destino_miami,
    operador_id: TRAVELY_IDS.operador_global_voyages,
    incluye: {
      vuelo_id: TRAVELY_IDS.vuelo_cm001,
      hotel_id: null,
      hotel_nombre_externo: "Hampton Inn Miami Beach",
      traslados: true,
      desayunos: false,
      tours: ["sawgrass_mills", "south_beach", "wynwood"]
    },
    duracion_dias: 6,
    precio_base_cop: 7200000,
    moneda: "COP",
    cupos_disponibles: 18,
    calificacion_promedio: 4.4,
    ventas_totales: 35,
    tags: ["shopping", "internacional"],
    activo: true,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") }
  },
  {
    _id: TRAVELY_IDS.paquete_san_andres,
    nombre: "San Andrés Todo Incluido 4 días",
    descripcion: "Escapada caribeña con vuelo desde Bogotá y resort todo incluido.",
    destino_id: TRAVELY_IDS.destino_san_andres,
    operador_id: TRAVELY_IDS.operador_caribe_express,
    incluye: {
      vuelo_id: TRAVELY_IDS.vuelo_av002,
      hotel_id: TRAVELY_IDS.hotel_decameron,
      traslados: true,
      desayunos: true,
      tours: ["johnny_cay", "snorkel", "duty_free"]
    },
    duracion_dias: 4,
    precio_base_cop: 3200000,
    moneda: "COP",
    cupos_disponibles: 30,
    calificacion_promedio: 4.6,
    ventas_totales: 89,
    tags: ["playa", "todo_incluido", "familiar"],
    activo: true,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") }
  },
  {
    _id: TRAVELY_IDS.paquete_cafe_cultura,
    nombre: "Eje Cafetero & Medellín",
    descripcion: "Ruta del café con visita a fincas y estadía en Medellín.",
    destino_id: TRAVELY_IDS.destino_medellin,
    operador_id: TRAVELY_IDS.operador_andes_travel,
    incluye: {
      vuelo_id: null,
      hotel_id: TRAVELY_IDS.hotel_movich,
      traslados: true,
      desayunos: true,
      tours: ["finca_cafe", "salento", "comuna13"]
    },
    duracion_dias: 5,
    precio_base_cop: 2450000,
    moneda: "COP",
    cupos_disponibles: 20,
    calificacion_promedio: 4.7,
    ventas_totales: 41,
    tags: ["café", "cultura", "nacional"],
    activo: true,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") }
  }
]);

db.promociones.insertMany([
  {
    _id: TRAVELY_IDS.promo_verano2025,
    codigo: "VERANO2025",
    nombre: "Descuento Verano Caribe",
    descripcion: "15% de descuento en paquetes al Caribe colombiano",
    tipo: "porcentaje",
    valor: 15,
    paquetes_aplicables: [TRAVELY_IDS.paquete_caribe_premium, TRAVELY_IDS.paquete_san_andres, TRAVELY_IDS.paquete_santa_marta],
    uso_maximo: 500,
    usos_actuales: 127,
    vigencia: { desde: ISODate("2025-06-01T00:00:00Z"), hasta: ISODate("2025-08-31T23:59:59Z") },
    activa: true
  },
  {
    _id: TRAVELY_IDS.promo_black_friday,
    codigo: "BLACKTRAVELY24",
    nombre: "Black Friday Travely",
    descripcion: "20% en paquetes internacionales",
    tipo: "porcentaje",
    valor: 20,
    paquetes_aplicables: [TRAVELY_IDS.paquete_europa_clasica, TRAVELY_IDS.paquete_miami_shopping],
    uso_maximo: 200,
    usos_actuales: 198,
    vigencia: { desde: ISODate("2024-11-25T00:00:00Z"), hasta: ISODate("2024-11-30T23:59:59Z") },
    activa: false
  },
  {
    _id: TRAVELY_IDS.promo_primera_compra,
    codigo: "BIENVENIDO10",
    nombre: "Primera compra - 10% OFF",
    descripcion: "Descuento para nuevos clientes en cualquier paquete",
    tipo: "porcentaje",
    valor: 10,
    paquetes_aplicables: [],
    uso_maximo: 1000,
    usos_actuales: 342,
    vigencia: { desde: ISODate("2025-01-01T00:00:00Z"), hasta: ISODate("2025-12-31T23:59:59Z") },
    activa: true,
    restriccion: "solo_nuevos_clientes"
  }
]);

db.reservas.insertMany([
  {
    _id: TRAVELY_IDS.reserva_001,
    codigo: "TRV-2025-00001",
    cliente_id: TRAVELY_IDS.cliente_maria,
    paquete_id: TRAVELY_IDS.paquete_caribe_premium,
    estado: "confirmada",
    pasajeros: [{ nombre: "María Fernanda Rodríguez", documento: "1023456789", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-07-15T00:00:00Z"), fin: ISODate("2025-07-20T00:00:00Z") },
    total_cop: 4850000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-05-10T14:22:00Z"),
    confirmada_en: ISODate("2025-05-10T14:45:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_002,
    codigo: "TRV-2025-00002",
    cliente_id: TRAVELY_IDS.cliente_ana,
    paquete_id: TRAVELY_IDS.paquete_san_andres,
    estado: "confirmada",
    pasajeros: [
      { nombre: "Ana Lucía Herrera", documento: "52987654", tipo: "adulto" },
      { nombre: "Pedro Herrera", documento: "52987655", tipo: "adulto" }
    ],
    fechas: { inicio: ISODate("2025-08-01T00:00:00Z"), fin: ISODate("2025-08-05T00:00:00Z") },
    total_cop: 6400000,
    descuento_aplicado: 480000,
    promocion_id: TRAVELY_IDS.promo_verano2025,
    creada_en: ISODate("2025-05-12T10:00:00Z"),
    confirmada_en: ISODate("2025-05-12T10:30:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_003,
    codigo: "TRV-2025-00003",
    cliente_id: TRAVELY_IDS.cliente_sofia,
    paquete_id: TRAVELY_IDS.paquete_europa_clasica,
    estado: "confirmada",
    pasajeros: [{ nombre: "Sofía Ramírez", documento: "1067890123", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-10-05T00:00:00Z"), fin: ISODate("2025-10-13T00:00:00Z") },
    total_cop: 15800000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-04-20T16:00:00Z"),
    confirmada_en: ISODate("2025-04-20T16:15:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_004,
    codigo: "TRV-2025-00004",
    cliente_id: TRAVELY_IDS.cliente_juan,
    paquete_id: TRAVELY_IDS.paquete_miami_shopping,
    estado: "cancelada",
    pasajeros: [{ nombre: "Juan Pablo Martínez", documento: "1034567890", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-09-10T00:00:00Z"), fin: ISODate("2025-09-16T00:00:00Z") },
    total_cop: 7200000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-03-01T09:00:00Z"),
    cancelada_en: ISODate("2025-03-15T11:00:00Z"),
    motivo_cancelacion: "Cambio de planes laborales"
  },
  {
    _id: TRAVELY_IDS.reserva_005,
    codigo: "TRV-2025-00005",
    cliente_id: TRAVELY_IDS.cliente_carlos,
    paquete_id: TRAVELY_IDS.paquete_santa_marta,
    estado: "confirmada",
    pasajeros: [{ nombre: "Carlos Andrés Vargas", documento: "80123456", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-07-20T00:00:00Z"), fin: ISODate("2025-07-24T00:00:00Z") },
    total_cop: 1890000,
    descuento_aplicado: 283500,
    promocion_id: TRAVELY_IDS.promo_verano2025,
    creada_en: ISODate("2025-05-18T08:30:00Z"),
    confirmada_en: ISODate("2025-05-18T09:00:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_006,
    codigo: "TRV-2025-00006",
    cliente_id: TRAVELY_IDS.cliente_thomas,
    paquete_id: TRAVELY_IDS.paquete_caribe_premium,
    estado: "confirmada",
    pasajeros: [
      { nombre: "Thomas Whitaker", documento: "US987654321", tipo: "adulto" },
      { nombre: "Sarah Whitaker", documento: "US987654322", tipo: "adulto" }
    ],
    fechas: { inicio: ISODate("2025-11-01T00:00:00Z"), fin: ISODate("2025-11-06T00:00:00Z") },
    total_cop: 9700000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-05-25T20:00:00Z"),
    confirmada_en: ISODate("2025-05-25T20:30:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_007,
    codigo: "TRV-2025-00007",
    cliente_id: TRAVELY_IDS.cliente_laura,
    paquete_id: TRAVELY_IDS.paquete_san_andres,
    estado: "pendiente_pago",
    pasajeros: [{ nombre: "Laura Peña", documento: "1045678901", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-12-20T00:00:00Z"), fin: ISODate("2025-12-24T00:00:00Z") },
    total_cop: 2880000,
    descuento_aplicado: 320000,
    promocion_id: TRAVELY_IDS.promo_primera_compra,
    creada_en: ISODate("2025-06-01T12:00:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_008,
    codigo: "TRV-2025-00008",
    cliente_id: TRAVELY_IDS.cliente_valentina,
    paquete_id: TRAVELY_IDS.paquete_caribe_premium,
    estado: "confirmada",
    pasajeros: [
      { nombre: "Valentina Mora", documento: "1089012345", tipo: "adulto" },
      { nombre: "Sebastián Ruiz", documento: "1089012346", tipo: "adulto" }
    ],
    fechas: { inicio: ISODate("2025-08-15T00:00:00Z"), fin: ISODate("2025-08-20T00:00:00Z") },
    total_cop: 9700000,
    descuento_aplicado: 1455000,
    promocion_id: TRAVELY_IDS.promo_verano2025,
    creada_en: ISODate("2025-05-20T15:00:00Z"),
    confirmada_en: ISODate("2025-05-20T15:45:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_009,
    codigo: "TRV-2024-00156",
    cliente_id: TRAVELY_IDS.cliente_ana,
    paquete_id: TRAVELY_IDS.paquete_san_andres,
    estado: "completada",
    pasajeros: [{ nombre: "Ana Lucía Herrera", documento: "52987654", tipo: "adulto" }],
    fechas: { inicio: ISODate("2024-12-15T00:00:00Z"), fin: ISODate("2024-12-19T00:00:00Z") },
    total_cop: 3200000,
    descuento_aplicado: 640000,
    promocion_id: TRAVELY_IDS.promo_black_friday,
    creada_en: ISODate("2024-11-28T18:00:00Z"),
    confirmada_en: ISODate("2024-11-28T18:30:00Z"),
    completada_en: ISODate("2024-12-20T00:00:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_010,
    codigo: "TRV-2025-00010",
    cliente_id: TRAVELY_IDS.cliente_diego,
    paquete_id: TRAVELY_IDS.paquete_cafe_cultura,
    estado: "confirmada",
    pasajeros: [{ nombre: "Diego Salazar", documento: "1056789012", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-09-01T00:00:00Z"), fin: ISODate("2025-09-06T00:00:00Z") },
    total_cop: 2450000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-05-05T11:00:00Z"),
    confirmada_en: ISODate("2025-05-05T11:20:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_011,
    codigo: "TRV-2025-00011",
    cliente_id: TRAVELY_IDS.cliente_maria,
    paquete_id: TRAVELY_IDS.paquete_san_andres,
    estado: "confirmada",
    pasajeros: [{ nombre: "María Fernanda Rodríguez", documento: "1023456789", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-06-20T00:00:00Z"), fin: ISODate("2025-06-24T00:00:00Z") },
    total_cop: 2720000,
    descuento_aplicado: 480000,
    promocion_id: TRAVELY_IDS.promo_verano2025,
    creada_en: ISODate("2025-04-01T10:00:00Z"),
    confirmada_en: ISODate("2025-04-01T10:30:00Z")
  },
  {
    _id: TRAVELY_IDS.reserva_012,
    codigo: "TRV-2025-00012",
    cliente_id: TRAVELY_IDS.cliente_andres,
    paquete_id: TRAVELY_IDS.paquete_cafe_cultura,
    estado: "cancelada",
    pasajeros: [{ nombre: "Andrés Felipe Cortés", documento: "1078901234", tipo: "adulto" }],
    fechas: { inicio: ISODate("2025-07-01T00:00:00Z"), fin: ISODate("2025-07-06T00:00:00Z") },
    total_cop: 2450000,
    descuento_aplicado: 0,
    promocion_id: null,
    creada_en: ISODate("2025-03-20T14:00:00Z"),
    cancelada_en: ISODate("2025-04-10T09:00:00Z"),
    motivo_cancelacion: "Problemas de salud"
  }
]);

print("✓ Paquetes, promociones y reservas insertados");
