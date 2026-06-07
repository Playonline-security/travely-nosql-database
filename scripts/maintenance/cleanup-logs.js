// Limpieza manual de logs DEBUG viejos — mongosh travely_nosql --file scripts/maintenance/cleanup-logs.js
use("travely_nosql");

const fechaLimite = new Date();
fechaLimite.setDate(fechaLimite.getDate() - 90);

const resultado = db.logs_sistema.deleteMany({
  timestamp: { $lt: fechaLimite },
  nivel: "DEBUG"
});

print("Logs DEBUG eliminados (anteriores a 90 días): " + resultado.deletedCount);
