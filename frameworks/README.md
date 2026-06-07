# Frameworks — Travely

Esta carpeta cubre la parte de **Big Data del curso**: cómo se conectarían Kafka, Spark y un Data Lake con MongoDB. Es documentación y ejemplos; la base de datos del proyecto funciona sin instalar nada de esto.

```
MongoDB → Kafka → Spark → Data Lake
```

| Carpeta | Qué describe |
|---------|--------------|
| `kafka/` | Eventos de reservas, pagos y búsquedas |
| `spark/` | Jobs batch (reportes, agregaciones pesadas) |
| `datalake/` | Históricos en capas bronze / silver / gold |

Flujo típico que se plantea en clase:

1. Ocurre una reserva en MongoDB
2. Un conector o Change Stream publica en Kafka (`travely.reservas`)
3. Spark procesa por lotes
4. Lo histórico queda archivado en el lake

Más detalle en el README de cada subcarpeta.
