# Ejemplo productor Kafka (opcional). pip install kafka-python

from kafka import KafkaProducer
import json
from datetime import datetime

producer = KafkaProducer(
    bootstrap_servers=["localhost:9092"],
    value_serializer=lambda v: json.dumps(v).encode("utf-8")
)

evento_reserva = {
    "evento": "reserva.confirmada",
    "timestamp": datetime.utcnow().isoformat() + "Z",
    "payload": {
        "codigo": "TRV-2025-00001",
        "cliente_email": "maria.rodriguez@gmail.com",
        "total_cop": 4850000
    }
}

producer.send("travely.reservas", value=evento_reserva)
producer.flush()
print("Evento publicado en travely.reservas")
