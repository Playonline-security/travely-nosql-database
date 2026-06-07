// Genera búsquedas extra — mongosh travely_nosql --file scripts/data-generation/generar-busquedas.js
use("travely_nosql");

const terminos = [
  "cartagena", "san andres", "santa marta", "paris", "miami",
  "cancun todo incluido", "eje cafetero", "medellin", "playa caribe",
  "viaje romantico", "promocion verano", "vuelo barato bogota"
];

const dispositivos = ["web", "mobile", "tablet"];
const clientes = db.clientes.find({}, { _id: 1 }).toArray();

const nuevasBusquedas = [];
for (let i = 0; i < 20; i++) {
  const cliente = clientes[Math.floor(Math.random() * clientes.length)];
  const termino = terminos[Math.floor(Math.random() * terminos.length)];
  const fecha = new Date();
  fecha.setDate(fecha.getDate() - Math.floor(Math.random() * 30));

  nuevasBusquedas.push({
    cliente_id: Math.random() > 0.2 ? cliente._id : null,
    termino: termino,
    filtros: { precio_max: Math.floor(Math.random() * 10000000) + 1000000 },
    resultados: Math.floor(Math.random() * 15) + 1,
    fecha: fecha,
    dispositivo: dispositivos[Math.floor(Math.random() * dispositivos.length)],
    convertido_reserva: Math.random() > 0.7
  });
}

const resultado = db.historial_busquedas.insertMany(nuevasBusquedas);
print("Búsquedas generadas: " + resultado.insertedIds.length);
