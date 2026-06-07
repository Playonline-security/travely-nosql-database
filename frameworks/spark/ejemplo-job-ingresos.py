# Ejemplo Spark ingresos mensuales (conceptual). spark-submit ejemplo-job-ingresos.py

from pyspark.sql import SparkSession
from pyspark.sql.functions import col, month, year, sum as spark_sum, count

spark = SparkSession.builder.appName("Travely-IngresosMensuales").getOrCreate()

# En producción: leer desde Data Lake o export MongoDB
# df = spark.read.parquet("s3://travely-datalake/silver/reservas/")
# Simulación con datos inline para demostración
data = [
    ("TRV-2025-00001", "confirmada", 4850000, "2025-05-10"),
    ("TRV-2025-00002", "confirmada", 6400000, "2025-05-12"),
    ("TRV-2025-00003", "confirmada", 15800000, "2025-04-20"),
    ("TRV-2025-00004", "cancelada", 7200000, "2025-03-01"),
    ("TRV-2024-00156", "completada", 2560000, "2024-11-28"),
]

df = spark.createDataFrame(data, ["codigo", "estado", "total_cop", "fecha"])

df_filtrado = df.filter(col("estado").isin("confirmada", "completada"))

reporte = df_filtrado.groupBy(
    year(col("fecha")).alias("anio"),
    month(col("fecha")).alias("mes")
).agg(
    spark_sum("total_cop").alias("ingresos_totales"),
    count("*").alias("cantidad_reservas")
).orderBy("anio", "mes")

print("=== Reporte Ingresos Mensuales Travely ===")
reporte.show()

spark.stop()
