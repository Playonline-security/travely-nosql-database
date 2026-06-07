// Índices — mongosh --file database/indexes/create-indexes.js
use("travely_nosql");

print("Creando índices para travely_nosql...\n");

// clientes
db.clientes.createIndex({ email: 1 }, { unique: true, name: "idx_clientes_email_unique" });

db.clientes.createIndex(
  { tipo_documento: 1, numero_documento: 1 },
  { unique: true, name: "idx_clientes_documento_unique" }
);

db.clientes.createIndex(
  { "direccion.ciudad": 1, "membresia.nivel": 1 },
  { name: "idx_clientes_ciudad_membresia" }
);

// destinos
db.destinos.createIndex({ ubicacion: "2dsphere" }, { name: "idx_destinos_geo" });

db.destinos.createIndex(
  { nombre: "text", descripcion: "text", tags: "text" },
  { name: "idx_destinos_texto", default_language: "spanish" }
);

// hoteles
db.hoteles.createIndex({ ubicacion: "2dsphere" }, { name: "idx_hoteles_geo" });
db.hoteles.createIndex(
  { destino_id: 1, calificacion_promedio: -1 },
  { name: "idx_hoteles_destino_calificacion" }
);

// vuelos
db.vuelos.createIndex(
  { "origen.codigo_iata": 1, "destino.codigo_iata": 1, salida: 1 },
  { name: "idx_vuelos_ruta_fecha" }
);

// paquetes_turisticos
db.paquetes_turisticos.createIndex(
  { destino_id: 1, activo: 1, precio_base_cop: 1 },
  { name: "idx_paquetes_destino_precio" }
);
db.paquetes_turisticos.createIndex({ ventas_totales: -1 }, { name: "idx_paquetes_ventas" });

// reservas
db.reservas.createIndex({ codigo: 1 }, { unique: true, name: "idx_reservas_codigo_unique" });
db.reservas.createIndex(
  { cliente_id: 1, estado: 1, creada_en: -1 },
  { name: "idx_reservas_cliente_estado" }
);
db.reservas.createIndex(
  { estado: 1, creada_en: -1 },
  { name: "idx_reservas_estado_fecha" }
);
db.reservas.createIndex({ paquete_id: 1 }, { name: "idx_reservas_paquete" });

// pagos
db.pagos.createIndex({ reserva_id: 1 }, { name: "idx_pagos_reserva" });
db.pagos.createIndex(
  { metodo: 1, estado: 1, procesado_en: -1 },
  { name: "idx_pagos_metodo_estado" }
);

// historial_busquedas
db.historial_busquedas.createIndex({ termino: 1 }, { name: "idx_busquedas_termino" });
db.historial_busquedas.createIndex(
  { cliente_id: 1, fecha: -1 },
  { name: "idx_busquedas_cliente_fecha" }
);

// eventos_usuario
db.eventos_usuario.createIndex(
  { cliente_id: 1, tipo: 1, fecha: -1 },
  { name: "idx_eventos_cliente_tipo" }
);

// logs_sistema (TTL 90 días)
db.logs_sistema.createIndex(
  { timestamp: 1 },
  { expireAfterSeconds: 7776000, name: "idx_logs_ttl_90d" }
);
db.logs_sistema.createIndex(
  { nivel: 1, servicio: 1, timestamp: -1 },
  { name: "idx_logs_nivel_servicio" }
);

// reviews
db.reviews.createIndex(
  { tipo_entidad: 1, entidad_id: 1, calificacion: -1 },
  { name: "idx_reviews_entidad_calificacion" }
);

// promociones
db.promociones.createIndex({ codigo: 1 }, { unique: true, name: "idx_promociones_codigo_unique" });

// notificaciones
db.notificaciones.createIndex(
  { cliente_id: 1, leida: 1, enviada_en: -1 },
  { name: "idx_notificaciones_cliente" }
);

print("Índices creados correctamente.\n");

// resumen por colección
const coleccionesIndexadas = db.getCollectionNames();
coleccionesIndexadas.forEach(function (c) {
  const indices = db[c].getIndexes();
  if (indices.length > 1) {
    print("  " + c + ": " + (indices.length - 1) + " índices personalizados");
  }
});
