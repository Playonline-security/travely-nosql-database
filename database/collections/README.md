# Colecciones — travely_nosql

Resumen de las colecciones y cómo se relacionan.

| Colección | Docs (seed) | Descripción |
|-----------|-------------|-------------|
| destinos | 8 | Destinos con coordenadas |
| clientes | 10 | Usuarios y preferencias |
| operadores_turisticos | 4 | Proveedores |
| hoteles | 6 | Por destino |
| vuelos | 5 | Inventario básico |
| paquetes_turisticos | 6 | Vuelo + hotel + tours |
| promociones | 3 | Códigos de descuento |
| reservas | 12 | Estados y pasajeros |
| pagos | 10 | Transacciones |
| facturas | 4 | Comprobantes |
| historial_busquedas | 15 | Qué buscó cada usuario |
| eventos_usuario | 15 | Login, reserva, pago, etc. |
| logs_sistema | 12 | Logs de servicios |
| recomendaciones | 6 | Sugerencias |
| soporte_clientes | 4 | Tickets |
| reviews | 8 | Calificaciones |
| notificaciones | 10 | Email, push, SMS |
| api_servicios | 3 | Amadeus, Stripe, SendGrid |

## Relaciones (vista rápida)

```
clientes → reservas → paquetes_turisticos → destinos
              ↓              ├── hoteles, vuelos, operadores
            pagos → facturas

clientes → historial_busquedas, eventos_usuario, reviews,
           recomendaciones, notificaciones, soporte_clientes
```

## Patrones usados

- Referencias `ObjectId` entre colecciones
- Embebidos: `pasajeros`, `preferencias`, `fechas`, `mensajes` en tickets
- Arrays: `tags`, `tours`, `servicios`
- GeoJSON en `destinos` y `hoteles`
- Campos variables en `filtros` (búsquedas) y `metadata` (logs)
