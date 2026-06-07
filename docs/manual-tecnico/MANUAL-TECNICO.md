# Manual técnico — Travely NoSQL

## Base de datos

- Nombre: `travely_nosql`
- Motor: MongoDB 6.x o superior
- Conexión local: `mongodb://localhost:27017`

## Colecciones principales

### clientes

Perfiles con dirección, preferencias y membresía embebidas. Campos útiles: `email`, `numero_documento`, `preferencias.tipo_viaje`, `membresia.nivel`.

### reservas

Referencia a `cliente_id` y `paquete_id`. Los pasajeros van en un array embebido `pasajeros[]`.

Estados: `confirmada`, `cancelada`, `pendiente_pago`, `completada`.

### paquetes_turisticos

Objeto `incluye` con referencias a vuelo y hotel. El campo `ventas_totales` sirve para rankings en consultas.

### destinos / hoteles

Ubicación en GeoJSON:

```javascript
ubicacion: { type: "Point", coordinates: [longitud, latitud] }
```

### pagos

Métodos: `tarjeta_credito`, `pse`, `nequi`, `daviplata`, `tarjeta_debito`. Estados: `aprobado`, `reembolsado`.

## Relaciones

Se usan `ObjectId` entre colecciones. Ejemplo con `$lookup`:

```javascript
db.reservas.aggregate([
  { $lookup: { from: "clientes", localField: "cliente_id", foreignField: "_id", as: "cliente" } },
  { $unwind: "$cliente" }
])
```

## Índices

Los crea `database/indexes/create-indexes.js`. Los más relevantes:

| Colección | Índice | Para qué |
|-----------|--------|----------|
| clientes | email (unique) | Evitar duplicados |
| destinos | 2dsphere | Consultas geográficas |
| destinos | texto | Búsqueda por nombre/descripción |
| reservas | cliente + estado + fecha | Historial por cliente |
| logs_sistema | TTL 90 días | Borrar logs viejos solos |
| pagos | método + estado | Reportes de pagos |

## Agregaciones

Archivos de referencia:

- `database/queries/consultas-negocio.js`
- `database/aggregations/agregaciones-avanzadas.js`

Operadores que más se usan: `$lookup`, `$group`, `$facet`, `$geoNear`, `$bucket`.

## Validación

Solo `destinos` tiene validador JSON Schema al crear la colección. El resto depende del seed y de la lógica de la aplicación simulada.

## Mantenimiento

```bash
mongodump --db travely_nosql --out database/backups/backup_FECHA
mongorestore --db travely_nosql database/backups/backup_FECHA/travely_nosql
mongosh travely_nosql --file scripts/maintenance/cleanup-logs.js
```

## Reinicio completo

```bash
mongosh --file scripts/mongodb/install-completo.js
```

Borra las colecciones y vuelve a cargar seed + índices.
