# Kafka — Travely

Kafka se plantea como **bus de eventos** entre MongoDB y otros servicios. Cuando pasa algo relevante (reserva confirmada, pago rechazado, etc.), se publica un mensaje sin que cada servicio consulte la BD directamente.

## Topics

| Topic | Qué lleva |
|-------|-----------|
| `travely.reservas` | creada, confirmada, cancelada |
| `travely.pagos` | aprobado, rechazado, reembolsado |
| `travely.busquedas` | término, filtros, si convirtió en reserva |
| `travely.eventos.usuario` | login, clicks, reviews |

## Ejemplo de mensaje

```json
{
  "evento": "reserva.confirmada",
  "timestamp": "2025-05-10T14:45:00Z",
  "payload": {
    "reserva_id": "674a80000000000000000001",
    "codigo": "TRV-2025-00001",
    "cliente_id": "674a20000000000000000001",
    "total_cop": 4850000
  }
}
```

## Archivos

- `docker-compose.kafka.yml` — levantar Kafka local con Docker (opcional)
- `ejemplo-productor.py` — publicar un evento de prueba

## Enlace con MongoDB

En un entorno real entrarían **MongoDB Kafka Connector** (Change Streams → topics) y sinks hacia MongoDB o el Data Lake.

En los datos seed hay un log en `logs_sistema` que simula un consumer de Kafka procesando `travely.reservas`.
