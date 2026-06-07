# Consultas

Archivos `.js` para ejecutar con mongosh (comentados en español).

| Archivo | Contenido |
|---------|-----------|
| `consultas-simples.js` | 10 consultas con find/proyección |
| `consultas-negocio.js` | 10 agregaciones de negocio |
| `../aggregations/agregaciones-avanzadas.js` | 10 pipelines más elaborados |

```bash
mongosh travely_nosql --file database/queries/consultas-simples.js
mongosh travely_nosql --file database/queries/consultas-negocio.js
mongosh travely_nosql --file database/aggregations/agregaciones-avanzadas.js
```

**Negocio:** paquete más vendido, destino más reservado, top clientes, ingresos por mes, métodos de pago, búsquedas frecuentes, actividad de usuarios, promociones, hoteles por destino, reservas por estado.

**Avanzadas:** funnel búsqueda→reserva, cancelaciones, $geoNear cerca de Cartagena, actividad de un cliente, logs recientes, paquetes más vendidos por reservas, stats de reviews, segmentación por gasto, búsquedas por dispositivo, resumen con $facet.
