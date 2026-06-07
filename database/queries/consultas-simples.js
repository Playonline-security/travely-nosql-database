// Consultas simples — mongosh travely_nosql --file database/queries/consultas-simples.js
use("travely_nosql");

print("═══════════════════════════════════════════");
print("  CONSULTAS SIMPLES - TRAVELY");
print("═══════════════════════════════════════════\n");

// 1. Listar todos los clientes activos de Bogotá
print("1. Clientes activos en Bogotá:");
printjson(
  db.clientes
    .find(
      { activo: true, "direccion.ciudad": "Bogotá" },
      { nombres: 1, apellidos: 1, email: 1, "membresia.nivel": 1 }
    )
    .toArray()
);

// 2. Reservas confirmadas
print("\n2. Reservas con estado 'confirmada':");
printjson(
  db.reservas
    .find(
      { estado: "confirmada" },
      { codigo: 1, cliente_id: 1, total_cop: 1, "fechas.inicio": 1 }
    )
    .sort({ creada_en: -1 })
    .limit(5)
    .toArray()
);

// 3. Reservas canceladas
print("\n3. Reservas canceladas:");
printjson(
  db.reservas
    .find(
      { estado: "cancelada" },
      { codigo: 1, motivo_cancelacion: 1, cancelada_en: 1 }
    )
    .toArray()
);

// 4. Hoteles con calificación mayor a 4.5
print("\n4. Hoteles mejor calificados (> 4.5):");
printjson(
  db.hoteles
    .find(
      { calificacion_promedio: { $gt: 4.5 } },
      { nombre: 1, estrellas: 1, calificacion_promedio: 1, precio_noche_desde_cop: 1 }
    )
    .sort({ calificacion_promedio: -1 })
    .toArray()
);

// 5. Vuelos disponibles desde Bogotá
print("\n5. Vuelos con asientos disponibles desde Bogotá:");
printjson(
  db.vuelos
    .find(
      { "origen.codigo_iata": "BOG", asientos_disponibles: { $gt: 0 } },
      { codigo: 1, aerolinea: 1, "destino.ciudad": 1, precio_desde_cop: 1, asientos_disponibles: 1 }
    )
    .toArray()
);

// 6. Promociones activas vigentes
print("\n6. Promociones activas:");
printjson(
  db.promociones
    .find(
      {
        activa: true,
        "vigencia.hasta": { $gte: new Date() }
      },
      { codigo: 1, nombre: 1, valor: 1, usos_actuales: 1 }
    )
    .toArray()
);

// 7. Búsquedas por término específico
print("\n7. Historial de búsquedas de 'san andres':");
printjson(
  db.historial_busquedas
    .find({ termino: /san andres/i })
    .sort({ fecha: -1 })
    .toArray()
);

// 8. Tickets de soporte abiertos
print("\n8. Tickets de soporte abiertos o en proceso:");
printjson(
  db.soporte_clientes
    .find(
      { estado: { $in: ["abierto", "en_proceso"] } },
      { ticket_id: 1, asunto: 1, prioridad: 1, estado: 1 }
    )
    .toArray()
);

// 9. Notificaciones no leídas
print("\n9. Notificaciones pendientes de lectura:");
printjson(
  db.notificaciones
    .find({ leida: false })
    .sort({ enviada_en: -1 })
    .toArray()
);

// 10. Logs de error del sistema
print("\n10. Logs de nivel ERROR:");
printjson(
  db.logs_sistema
    .find({ nivel: "ERROR" })
    .sort({ timestamp: -1 })
    .toArray()
);
