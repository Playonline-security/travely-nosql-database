# Arquitectura — Travely NoSQL

## Introducción

Travely concentra información de clientes, reservas, catálogo turístico (vuelos, hoteles, paquetes), pagos, búsquedas, eventos y logs. Esa mezcla de datos — algunos muy estructurados y otros más variables — encaja mejor con un modelo documental que con tablas rígidas. Por eso la base principal es **MongoDB**.

## Decisiones de diseño

### Documental vs relacional

- Los **paquetes** agrupan vuelo, hotel y tours; parte va embebida y parte referenciada.
- **Preferencias** y **filtros de búsqueda** cambian de forma entre usuarios.
- **Logs** y **eventos** traen metadatos distintos según el caso.

### Referencias vs embebido

| Patrón | Ejemplo | Motivo |
|--------|---------|--------|
| Referencia | `reservas.cliente_id` | Un cliente tiene muchas reservas |
| Embebido | `reservas.pasajeros[]` | Solo aplica a esa reserva |
| Embebido | `clientes.preferencias` | Se consulta con el perfil |
| Referencia | `paquetes_turisticos.destino_id` | El destino se reutiliza |

### Una sola base de datos

Todo vive en `travely_nosql`, separado por colecciones. En un escenario real más grande se podría plantear sharding en colecciones que más crecen (`logs_sistema`, `eventos_usuario`), pero para este proyecto basta una instancia local.

## Flujo de datos

```
Usuario → historial_busquedas / reservas → pagos → facturas
       → eventos_usuario

Sistema → logs_sistema, api_servicios (Amadeus, Stripe, SendGrid)

Reportes → Aggregation Pipeline sobre las colecciones operativas
```

## Big Data (parte conceptual del curso)

```
MongoDB → Kafka (eventos) → Spark (batch) → Data Lake (históricos)
```

Detalle en `frameworks/README.md`. No hace falta levantar Kafka ni Spark para trabajar con la base de datos del proyecto.

## Escalabilidad — qué sí está implementado

- Índices compuestos en consultas frecuentes
- TTL de 90 días en `logs_sistema`
- Índice geoespacial en destinos y hoteles
- Índice de texto en destinos

## Seguridad

En producción habría que considerar autenticación, TLS y enmascarar datos de pago. Eso queda fuera del alcance de este trabajo académico.

## Colecciones que más crecerían

| Colección | Nota |
|-----------|------|
| logs_sistema | TTL + eventual archivado al Data Lake |
| eventos_usuario | Candidata a sharding por fecha |
| historial_busquedas | Índice por término de búsqueda |
| clientes / reservas | Índices únicos y compuestos según consultas del negocio |
