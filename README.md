# Travely NoSQL

Base de datos documental para **Travely**, una agencia de viajes digital planteada como caso de estudio académico. El núcleo del proyecto es MongoDB: colecciones relacionadas, datos de prueba, consultas y agregaciones. También hay una sección de frameworks (Kafka, Spark, Data Lake) explicada a nivel conceptual, según lo pedido en el curso.

## Tecnologías

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| MongoDB 6+ | Base de datos principal |
| MongoDB Compass | Explorar colecciones e índices |
| mongosh | Scripts de setup, seed y consultas |
| Kafka, Spark, Data Lake | Documentación y ejemplos (no obligatorio instalarlos) |

## Estructura del proyecto

```
travely-nosql-database/
├── database/        setup, seed-data, indexes, queries, aggregations
├── docs/            manuales, arquitectura, diagramas, evidencias
├── scripts/         instalación, mantenimiento, generación de datos
└── frameworks/      kafka, spark, datalake (parte conceptual)
```

## Requisitos

- MongoDB Community Server en ejecución
- mongosh en el PATH (o usar `scripts/mongodb/install-windows.ps1` en Windows)
- Compass recomendado, pero no obligatorio

```bash
mongosh --version
```

## Instalación

Desde la raíz del proyecto:

```bash
mongosh --file scripts/mongodb/install-completo.js
```

Eso corre, en orden: creación de `travely_nosql`, carga de datos (~150 documentos) e índices.

Si prefieres hacerlo por partes:

```bash
mongosh --file database/setup/00-init-database.js
mongosh --file database/seed-data/seed-all.js
mongosh --file database/indexes/create-indexes.js
```

## Consultas

```bash
mongosh travely_nosql --file database/queries/consultas-simples.js
mongosh travely_nosql --file database/queries/consultas-negocio.js
mongosh travely_nosql --file database/aggregations/agregaciones-avanzadas.js
```

## Compass

Conectar a `mongodb://localhost:27017` y abrir la base **`travely_nosql`**. Hay 18 colecciones.

## Colecciones

`clientes`, `reservas`, `vuelos`, `hoteles`, `operadores_turisticos`, `paquetes_turisticos`, `pagos`, `facturas`, `historial_busquedas`, `eventos_usuario`, `logs_sistema`, `recomendaciones`, `soporte_clientes`, `promociones`, `destinos`, `reviews`, `notificaciones`, `api_servicios`

## Más documentación

- [Manual técnico](docs/manual-tecnico/MANUAL-TECNICO.md)
- [Manual de usuario](docs/manual-usuario/MANUAL-USUARIO.md)
- [Arquitectura](docs/arquitectura/ARQUITECTURA.md)
- [Frameworks](frameworks/README.md)

Proyecto académico — Ingeniería de Software
