// Agregaciones avanzadas — mongosh travely_nosql --file database/aggregations/agregaciones-avanzadas.js
use("travely_nosql");

print("═══════════════════════════════════════════");
print("  AGREGACIONES AVANZADAS - TRAVELY");
print("═══════════════════════════════════════════\n");

// 1. Funnel búsqueda → reserva
print("1. Funnel de conversión búsqueda → reserva:");
printjson(
  db.historial_busquedas
    .aggregate([
      {
        $group: {
          _id: null,
          total_busquedas: { $sum: 1 },
          conversiones: { $sum: { $cond: ["$convertido_reserva", 1, 0] } },
          busquedas_registradas: { $sum: { $cond: [{ $ne: ["$cliente_id", null] }, 1, 0] } },
          busquedas_anonimas: { $sum: { $cond: [{ $eq: ["$cliente_id", null] }, 1, 0] } }
        }
      },
      {
        $project: {
          _id: 0,
          total_busquedas: 1,
          conversiones: 1,
          tasa_conversion_pct: {
            $round: [{ $multiply: [{ $divide: ["$conversiones", "$total_busquedas"] }, 100] }, 2]
          },
          busquedas_registradas: 1,
          busquedas_anonimas: 1
        }
      }
    ])
    .toArray()
);

// 2. Cancelaciones
print("\n2. Análisis de cancelaciones:");
printjson(
  db.reservas
    .aggregate([
      { $match: { estado: "cancelada" } },
      {
        $lookup: {
          from: "clientes",
          localField: "cliente_id",
          foreignField: "_id",
          as: "cliente"
        }
      },
      { $unwind: "$cliente" },
      {
        $lookup: {
          from: "paquetes_turisticos",
          localField: "paquete_id",
          foreignField: "_id",
          as: "paquete"
        }
      },
      { $unwind: "$paquete" },
      {
        $project: {
          codigo: 1,
          cliente: { $concat: ["$cliente.nombres", " ", "$cliente.apellidos"] },
          paquete: "$paquete.nombre",
          total_cop: 1,
          motivo_cancelacion: 1,
          dias_hasta_cancelacion: {
            $divide: [{ $subtract: ["$cancelada_en", "$creada_en"] }, 86400000]
          }
        }
      }
    ])
    .toArray()
);

// 3. Destinos cerca de Cartagena ($geoNear)
print("\n3. Destinos dentro de 500km de Cartagena:");
printjson(
  db.destinos
    .aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: [-75.5144, 10.391] },
          distanceField: "distancia_metros",
          maxDistance: 500000,
          spherical: true
        }
      },
      {
        $project: {
          nombre: 1,
          pais: 1,
          distancia_km: { $round: [{ $divide: ["$distancia_metros", 1000] }, 1] }
        }
      }
    ])
    .toArray()
);

// 4. Actividad de un cliente (María Rodríguez)
print("\n4. Historial completo de actividad (María Rodríguez):");
const clienteMaria = db.clientes.findOne({ email: "maria.rodriguez@gmail.com" });
if (clienteMaria) {
  printjson(
    db.eventos_usuario
      .aggregate([
        { $match: { cliente_id: clienteMaria._id } },
        { $sort: { fecha: -1 } },
        {
          $group: {
            _id: "$tipo",
            cantidad: { $sum: 1 },
            ultimo_evento: { $max: "$fecha" }
          }
        },
        { $sort: { cantidad: -1 } }
      ])
      .toArray()
  );
}

// 5. Logs recientes
print("\n5. Eventos recientes del sistema (últimos logs INFO/WARN/ERROR):");
printjson(
  db.logs_sistema
    .aggregate([
      { $match: { nivel: { $in: ["INFO", "WARN", "ERROR"] } } },
      { $sort: { timestamp: -1 } },
      { $limit: 8 },
      {
        $group: {
          _id: "$servicio",
          eventos: {
            $push: {
              nivel: "$nivel",
              mensaje: "$mensaje",
              timestamp: "$timestamp"
            }
          },
          total: { $sum: 1 }
        }
      }
    ])
    .toArray()
);

// 6. Paquetes más vendidos (por reservas)
print("\n6. Servicios/paquetes más vendidos (por reservas):");
printjson(
  db.reservas
    .aggregate([
      { $match: { estado: { $in: ["confirmada", "completada"] } } },
      { $group: { _id: "$paquete_id", ventas: { $sum: 1 }, ingresos: { $sum: "$total_cop" } } },
      { $sort: { ventas: -1 } },
      {
        $lookup: {
          from: "paquetes_turisticos",
          localField: "_id",
          foreignField: "_id",
          as: "paquete"
        }
      },
      { $unwind: "$paquete" },
      {
        $project: {
          paquete: "$paquete.nombre",
          ventas: 1,
          ingresos: 1,
          precio_promedio: { $round: [{ $divide: ["$ingresos", "$ventas"] }, 0] }
        }
      }
    ])
    .toArray()
);

// 7. Estadísticas de reviews
print("\n7. Estadísticas de calificaciones por tipo de entidad:");
printjson(
  db.reviews
    .aggregate([
      {
        $group: {
          _id: "$tipo_entidad",
          promedio: { $avg: "$calificacion" },
          total_reviews: { $sum: 1 },
          min: { $min: "$calificacion" },
          max: { $max: "$calificacion" }
        }
      },
      {
        $project: {
          tipo: "$_id",
          promedio: { $round: ["$promedio", 2] },
          total_reviews: 1,
          min: 1,
          max: 1
        }
      }
    ])
    .toArray()
);

// 8. Segmentación por gasto ($bucket)
print("\n8. Segmentación de clientes por nivel de gasto:");
printjson(
  db.reservas
    .aggregate([
      { $match: { estado: { $in: ["confirmada", "completada"] } } },
      { $group: { _id: "$cliente_id", gasto: { $sum: "$total_cop" } } },
      {
        $bucket: {
          groupBy: "$gasto",
          boundaries: [0, 5000000, 15000000, 30000000, 100000000],
          default: "premium_plus",
          output: {
            clientes: { $sum: 1 },
            gasto_promedio: { $avg: "$gasto" }
          }
        }
      }
    ])
    .toArray()
);

// 9. Búsquedas por dispositivo
print("\n9. Búsquedas por dispositivo y tasa de conversión:");
printjson(
  db.historial_busquedas
    .aggregate([
      {
        $group: {
          _id: "$dispositivo",
          busquedas: { $sum: 1 },
          conversiones: { $sum: { $cond: ["$convertido_reserva", 1, 0] } }
        }
      },
      {
        $project: {
          dispositivo: "$_id",
          busquedas: 1,
          conversiones: 1,
          tasa_pct: {
            $round: [{ $multiply: [{ $divide: ["$conversiones", "$busquedas"] }, 100] }, 1]
          }
        }
      }
    ])
    .toArray()
);

// 10. Resumen varias métricas ($facet)
print("\n10. Dashboard resumen ejecutivo:");
printjson(
  db.reservas
    .aggregate([
      {
        $facet: {
          totales: [
            {
              $group: {
                _id: null,
                total_reservas: { $sum: 1 },
                ingresos_totales: {
                  $sum: {
                    $cond: [
                      { $in: ["$estado", ["confirmada", "completada"]] },
                      "$total_cop",
                      0
                    ]
                  }
                },
                cancelaciones: {
                  $sum: { $cond: [{ $eq: ["$estado", "cancelada"] }, 1, 0] }
                }
              }
            }
          ],
          por_estado: [{ $group: { _id: "$estado", count: { $sum: 1 } } }],
          top_mes: [
            { $match: { estado: { $in: ["confirmada", "completada"] } } },
            {
              $group: {
                _id: { mes: { $month: "$creada_en" }, año: { $year: "$creada_en" } },
                ingresos: { $sum: "$total_cop" }
              }
            },
            { $sort: { ingresos: -1 } },
            { $limit: 1 }
          ]
        }
      }
    ])
    .toArray()
);
