// Init BD travely_nosql — mongosh --file database/setup/00-init-database.js

const DB_NAME = "travely_nosql";

use("travely_nosql");

print("========================================");
print("  TRAVELY NoSQL - Inicialización");
print("========================================");

// Borra colecciones si existen (útil al reinstalar en local)
const colecciones = [
  "clientes",
  "reservas",
  "vuelos",
  "hoteles",
  "operadores_turisticos",
  "paquetes_turisticos",
  "pagos",
  "facturas",
  "historial_busquedas",
  "eventos_usuario",
  "logs_sistema",
  "recomendaciones",
  "soporte_clientes",
  "promociones",
  "destinos",
  "reviews",
  "notificaciones",
  "api_servicios"
];

colecciones.forEach(function (nombre) {
  if (db.getCollectionNames().includes(nombre)) {
    db[nombre].drop();
    print("Colección eliminada: " + nombre);
  }
});

// destinos tiene validador JSON Schema; el resto sin validación estricta
db.createCollection("destinos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "pais", "ubicacion"],
      properties: {
        nombre: { bsonType: "string" },
        pais: { bsonType: "string" },
        ubicacion: {
          bsonType: "object",
          required: ["type", "coordinates"],
          properties: {
            type: { enum: ["Point"] },
            coordinates: { bsonType: "array" }
          }
        }
      }
    }
  }
});

db.createCollection("clientes");
db.createCollection("operadores_turisticos");
db.createCollection("hoteles");
db.createCollection("vuelos");
db.createCollection("paquetes_turisticos");
db.createCollection("reservas");
db.createCollection("pagos");
db.createCollection("facturas");
db.createCollection("historial_busquedas");
db.createCollection("eventos_usuario");
db.createCollection("logs_sistema");
db.createCollection("recomendaciones");
db.createCollection("soporte_clientes");
db.createCollection("promociones");
db.createCollection("reviews");
db.createCollection("notificaciones");
db.createCollection("api_servicios");

print("\nBase de datos '" + DB_NAME + "' inicializada correctamente.");
print("Colecciones creadas: " + colecciones.length);
print("\nSiguiente paso: ejecutar database/seed-data/seed-all.js");
