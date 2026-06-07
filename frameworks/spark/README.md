# Spark — Travely

Spark entraría para **procesamiento batch** cuando el historial ya no cabe cómodo solo con agregaciones en MongoDB: reportes mensuales grandes, cruce de varias fuentes, etc.

## Jobs que se plantean

| Job | Entrada | Salida |
|-----|---------|--------|
| Ingresos mensuales | reservas, pagos | tabla por mes |
| Recomendaciones | búsquedas + reservas | sugerencias |
| Cancelaciones | reservas canceladas | CSV / tabla BI |

Ejemplo de código: `ejemplo-job-ingresos.py`.

```
MongoDB → export JSON/Parquet → Spark → resultados → MongoDB o Data Lake
```

Con ~150 documentos del seed, las agregaciones de mongosh alcanzan para la demo. Spark queda como propuesta de crecimiento.

## Ejecutar (opcional)

```bash
spark-submit ejemplo-job-ingresos.py
```

Requiere Java 11+ y Spark 3.x, o Docker con imagen `apache/spark-py`.
