// Carga todos los seeds — mongosh --file database/seed-data/seed-all.js
use("travely_nosql");

load("database/seed-data/00-ids.js");
load("database/seed-data/01-destinos-operadores.js");
load("database/seed-data/02-clientes-hoteles-vuelos.js");
load("database/seed-data/03-paquetes-reservas.js");
load("database/seed-data/04-pagos-facturas.js");
load("database/seed-data/05-eventos-logs-busquedas.js");
load("database/seed-data/06-reviews-recomendaciones-soporte.js");

print("\n========================================");
print("  Resumen de documentos insertados");
print("========================================");

const colecciones = [
  "destinos", "operadores_turisticos", "clientes", "hoteles", "vuelos",
  "paquetes_turisticos", "promociones", "reservas", "pagos", "facturas",
  "historial_busquedas", "eventos_usuario", "logs_sistema", "recomendaciones",
  "soporte_clientes", "reviews", "notificaciones", "api_servicios"
];

let total = 0;
colecciones.forEach(function (c) {
  const count = db[c].countDocuments();
  total += count;
  print("  " + c + ": " + count + " documentos");
});

print("\n  TOTAL: " + total + " documentos");
print("\nSiguiente paso: ejecutar database/indexes/create-indexes.js");
