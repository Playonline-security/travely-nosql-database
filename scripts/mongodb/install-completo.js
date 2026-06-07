// Instalación completa — mongosh --file scripts/mongodb/install-completo.js (desde la raíz)
print("╔══════════════════════════════════════════════╗");
print("║   TRAVELY NoSQL - Instalación Completa       ║");
print("╚══════════════════════════════════════════════╝\n");

load("database/setup/00-init-database.js");
load("database/seed-data/seed-all.js");
load("database/indexes/create-indexes.js");

print("\n╔══════════════════════════════════════════════╗");
print("║   Instalación completada exitosamente        ║");
print("╚══════════════════════════════════════════════╝");
print("\nAbrir MongoDB Compass y conectar a: mongodb://localhost:27017");
print("Seleccionar base de datos: travely_nosql");
