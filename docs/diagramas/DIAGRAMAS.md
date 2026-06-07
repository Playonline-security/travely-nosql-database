# Diagramas — Travely

Diagramas en Mermaid (ver en GitHub, VS Code o [mermaid.live](https://mermaid.live)).

## 1. Modelo documental

Relaciones entre colecciones: clientes → reservas → paquetes → destinos/hoteles/vuelos; pagos, facturas, promociones, etc.

## 2. Arquitectura general

Web/app → MongoDB; conexión conceptual a Kafka, Spark y Data Lake; APIs externas (Amadeus, Stripe, SendGrid).

## 3. Flujo de reserva

Secuencia: búsqueda → reserva → pago (Stripe) → factura → evento Kafka → notificación.

## 4. Data Lake

mongoexport → Bronze → Silver (Spark) → Gold → dashboards.

---

Código Mermaid en las secciones siguientes (copiar tal cual a un visor Mermaid).

## Modelo de datos

```mermaid
erDiagram
    CLIENTES ||--o{ RESERVAS : realiza
    CLIENTES ||--o{ HISTORIAL_BUSQUEDAS : busca
    CLIENTES ||--o{ EVENTOS_USUARIO : genera
    CLIENTES ||--o{ REVIEWS : publica
    CLIENTES ||--o{ NOTIFICACIONES : recibe
    
    RESERVAS }o--|| PAQUETES_TURISTICOS : incluye
    RESERVAS ||--o| PAGOS : tiene
    RESERVAS ||--o| FACTURAS : genera
    
    PAQUETES_TURISTICOS }o--|| DESTINOS : destino
    PAQUETES_TURISTICOS }o--|| OPERADORES : operador
    PAQUETES_TURISTICOS }o--o| VUELOS : vuelo
    PAQUETES_TURISTICOS }o--o| HOTELES : hotel
    
    HOTELES }o--|| DESTINOS : ubicado_en
    PROMOCIONES ||--o{ RESERVAS : aplicada_en
```

## Arquitectura

```mermaid
flowchart TB
    subgraph Cliente
        WEB[Web Travely]
        APP[App Móvil]
    end
    
    subgraph Operacional
        MONGO[(MongoDB travely_nosql)]
    end
    
    subgraph BigData["Big Data (conceptual)"]
        KAFKA[Apache Kafka]
        SPARK[Apache Spark]
        LAKE[Data Lake]
    end
    
    subgraph Externos
        AMADEUS[Amadeus API]
        STRIPE[Stripe Pagos]
        SENDGRID[SendGrid Email]
    end
    
    WEB --> MONGO
    APP --> MONGO
    MONGO --> KAFKA
    KAFKA --> SPARK
    SPARK --> LAKE
    MONGO --> AMADEUS
    MONGO --> STRIPE
    MONGO --> SENDGRID
```

## Flujo de reserva

```mermaid
sequenceDiagram
    participant C as Cliente
    participant API as API Travely
    participant DB as MongoDB
    participant PAY as Stripe
    participant K as Kafka
    
    C->>API: Buscar paquete
    API->>DB: Insert historial_busquedas
    C->>API: Crear reserva
    API->>DB: Insert reservas
    C->>API: Pagar
    API->>PAY: Procesar pago
    PAY-->>API: Aprobado
    API->>DB: Insert pagos + Update reserva
    API->>DB: Insert facturas
    API->>K: Evento reserva.confirmada
    API->>DB: Insert notificaciones
```

## Data Lake

```mermaid
flowchart LR
    MONGO[(MongoDB)] -->|mongoexport| B[Bronze Raw JSON]
    B -->|Spark ETL| S[Silver Parquet]
    S -->|Agregaciones| G[Gold Métricas]
    G --> BI[Dashboards BI]
```
