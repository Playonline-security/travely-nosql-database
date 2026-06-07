# Índices

Creados por `create-indexes.js`.

**Tipos:** únicos (email, códigos), compuestos (cliente+estado+fecha), geoespacial (2dsphere), texto (destinos), TTL (logs 90 días).

| Colección | Índice | Notas |
|-----------|--------|-------|
| clientes | email, documento | únicos |
| clientes | ciudad + membresía | segmentación |
| destinos | ubicacion 2dsphere | $geoNear |
| destinos | texto | nombre, descripción, tags |
| hoteles | geo + destino/calificación | |
| vuelos | ruta + fecha salida | |
| reservas | codigo único, cliente+estado | |
| pagos | reserva, método+estado | |
| logs_sistema | TTL timestamp | borra a los 90 días |
| promociones | codigo único | |

Ver índices en Compass o con:

```javascript
use travely_nosql
db.clientes.getIndexes()
```

Recrear:

```bash
mongosh --file database/indexes/create-indexes.js
```
