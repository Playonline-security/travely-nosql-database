# Data Lake — Travely

MongoDB guarda lo **operativo** (reservas activas, clientes, catálogo). El Data Lake serviría para **históricos** en JSON/Parquet, organizados por capas.

## Capas (modelo medallion)

| Capa | Contenido |
|------|-----------|
| Bronze | Export crudo desde MongoDB |
| Silver | Datos limpios, deduplicados |
| Gold | Métricas listas (ingresos por mes, top destinos, etc.) |

Carpetas locales: `bronze/`, `silver/`, `gold/` (por ahora vacías salvo `.gitkeep`).

## Exportar a bronze

```bash
mongoexport --db travely_nosql --collection reservas --out frameworks/datalake/bronze/reservas.json
mongoexport --db travely_nosql --collection pagos --out frameworks/datalake/bronze/pagos.json
mongoexport --db travely_nosql --collection clientes --out frameworks/datalake/bronze/clientes.json
```

También hay un script PowerShell: `scripts/data-generation/exportar-datalake.ps1`.

Esquema de ejemplo para capa gold: `schemas/ingresos-mensuales.schema.json`.

## MongoDB vs lake

| MongoDB | Data Lake |
|---------|-----------|
| Consultas del día a día | Análisis de mucho historial |
| Documentos flexibles | Parquet / CSV para BI |
| Aggregation Pipeline | Spark SQL, Presto, etc. |
