// Info previa a mongodump — mongosh travely_nosql --file scripts/maintenance/backup-database.js
use("travely_nosql");

print("=== Travely - Verificación pre-backup ===\n");

const stats = db.stats();
print("Base de datos: " + stats.db);
print("Colecciones: " + stats.collections);
print("Documentos totales: " + stats.objects);
print("Tamaño datos: " + Math.round(stats.dataSize / 1024) + " KB");

print("\nPara crear backup ejecutar en terminal:");
const fecha = new Date().toISOString().slice(0, 10).replace(/-/g, "");
print("  mongodump --db travely_nosql --out database/backups/backup_" + fecha);

print("\nPara restaurar:");
print("  mongorestore --db travely_nosql database/backups/backup_" + fecha + "/travely_nosql");
