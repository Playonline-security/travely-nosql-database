// Consultas de negocio — mongosh travely_nosql --file database/queries/consultas-negocio.js
use("travely_nosql");

print("═══════════════════════════════════════════");
print("  CONSULTAS DE NEGOCIO - TRAVELY");
print("═══════════════════════════════════════════\n");

// 1. Paquete más vendido
print("1. Paquete turístico más vendido:");
printjson(
  db.paquetes_turisticos
    .aggregate([
      { $match: { activo: true } },
      { $sort: { ventas_totales: -1 } },
      { $limit: 1 },
      {
        $lookup: {
          from: "destinos",
          localField: "destino_id",
          foreignField: "_id",
          as: "destino"
        }
      },
      { $unwind: "$destino" },
      {
        $project: {
          nombre: 1,
          ventas_totales: 1,
          precio_base_cop: 1,
          destino: "$destino.nombre",
          calificacion_promedio: 1
        }
      }
    ])
    .toArray()
);

// 2. Destino más reservado
print("\n2. Destino más reservado:");
printjson(
  db.reservas
    .aggregate([
      { $match: { estado: { $in: ["confirmada", "completada"] } } },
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
        $lookup: {
          from: "destinos",
          localField: "paquete.destino_id",
          foreignField: "_id",
          as: "destino"
        }
      },
      { $unwind: "$destino" },
      { $group: { _id: "$destino.nombre", total_reservas: { $sum: 1 }, ingresos: { $sum: "$total_cop" } } },
      { $sort: { total_reservas: -1 } },
      { $limit: 5 }
    ])
    .toArray()
);

// 3. Clientes con más reservas
print("\n3. Top clientes por cantidad de reservas:");
printjson(
  db.reservas
    .aggregate([
      { $group: { _id: "$cliente_id", total_reservas: { $sum: 1 }, gasto_total: { $sum: "$total_cop" } } },
      { $sort: { total_reservas: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "clientes",
          localField: "_id",
          foreignField: "_id",
          as: "cliente"
        }
      },
      { $unwind: "$cliente" },
      {
        $project: {
          cliente: { $concat: ["$cliente.nombres", " ", "$cliente.apellidos"] },
          email: "$cliente.email",
          ciudad: "$cliente.direccion.ciudad",
          total_reservas: 1,
          gasto_total: 1
        }
      }
    ])
    .toArray()
);

// 4. Ingresos por mes
print("\n4. Ingresos por mes (reservas confirmadas/completadas):");
printjson(
  db.reservas
    .aggregate([
      { $match: { estado: { $in: ["confirmada", "completada"] } } },
      {
        $group: {
          _id: {
            año: { $year: "$creada_en" },
            mes: { $month: "$creada_en" }
          },
          total_ingresos: { $sum: "$total_cop" },
          cantidad_reservas: { $sum: 1 },
          ticket_promedio: { $avg: "$total_cop" }
        }
      },
      { $sort: { "_id.año": 1, "_id.mes": 1 } }
    ])
    .toArray()
);

// 5. Métodos de pago
print("\n5. Métodos de pago más utilizados:");
printjson(
  db.pagos
    .aggregate([
      { $match: { estado: "aprobado" } },
      {
        $group: {
          _id: "$metodo",
          cantidad: { $sum: 1 },
          monto_total: { $sum: "$monto_cop" }
        }
      },
      { $sort: { cantidad: -1 } }
    ])
    .toArray()
);

// 6. Búsquedas más frecuentes
print("\n6. Términos de búsqueda más frecuentes:");
printjson(
  db.historial_busquedas
    .aggregate([
      { $group: { _id: "$termino", frecuencia: { $sum: 1 }, conversiones: { $sum: { $cond: ["$convertido_reserva", 1, 0] } } } },
      { $sort: { frecuencia: -1 } },
      { $limit: 10 }
    ])
    .toArray()
);

// 7. Usuarios con más eventos
print("\n7. Usuarios con mayor actividad (eventos):");
printjson(
  db.eventos_usuario
    .aggregate([
      { $group: { _id: "$cliente_id", total_eventos: { $sum: 1 } } },
      { $sort: { total_eventos: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "clientes",
          localField: "_id",
          foreignField: "_id",
          as: "cliente"
        }
      },
      { $unwind: "$cliente" },
      {
        $project: {
          cliente: { $concat: ["$cliente.nombres", " ", "$cliente.apellidos"] },
          total_eventos: 1
        }
      }
    ])
    .toArray()
);

// 8. Promociones más usadas
print("\n8. Promociones más utilizadas:");
printjson(
  db.promociones
    .aggregate([
      { $match: { usos_actuales: { $gt: 0 } } },
      {
        $project: {
          codigo: 1,
          nombre: 1,
          usos_actuales: 1,
          uso_maximo: 1,
          porcentaje_uso: {
            $multiply: [{ $divide: ["$usos_actuales", "$uso_maximo"] }, 100]
          }
        }
      },
      { $sort: { usos_actuales: -1 } }
    ])
    .toArray()
);

// 9. Mejor hotel por destino
print("\n9. Mejor hotel por destino:");
printjson(
  db.hoteles
    .aggregate([
      { $sort: { destino_id: 1, calificacion_promedio: -1 } },
      {
        $group: {
          _id: "$destino_id",
          hotel: { $first: "$nombre" },
          calificacion: { $first: "$calificacion_promedio" },
          estrellas: { $first: "$estrellas" }
        }
      },
      {
        $lookup: {
          from: "destinos",
          localField: "_id",
          foreignField: "_id",
          as: "destino"
        }
      },
      { $unwind: "$destino" },
      { $project: { destino: "$destino.nombre", hotel: 1, calificacion: 1, estrellas: 1 } }
    ])
    .toArray()
);

// 10. Reservas por estado
print("\n10. Reporte de reservas por estado:");
printjson(
  db.reservas
    .aggregate([
      {
        $group: {
          _id: "$estado",
          cantidad: { $sum: 1 },
          valor_total: { $sum: "$total_cop" },
          descuento_promedio: { $avg: "$descuento_aplicado" }
        }
      },
      { $sort: { cantidad: -1 } }
    ])
    .toArray()
);
