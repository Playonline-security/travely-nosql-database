// seed: destinos y operadores
use("travely_nosql");

db.destinos.insertMany([
  {
    _id: TRAVELY_IDS.destino_cartagena,
    nombre: "Cartagena de Indias",
    pais: "Colombia",
    region: "Caribe",
    descripcion: "Ciudad amurallada patrimonio UNESCO, playas del Rosario y gastronomía caribeña.",
    clima: { promedio_c: 28, temporada_alta: ["diciembre", "enero", "febrero"] },
    ubicacion: { type: "Point", coordinates: [-75.5144, 10.391] },
    tags: ["playa", "historia", "romantico"],
    imagenes: ["cartagena_murallas.jpg", "bocagrande.jpg"],
    activo: true,
    creado_en: ISODate("2024-01-15T10:00:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_santa_marta,
    nombre: "Santa Marta",
    pais: "Colombia",
    region: "Caribe",
    descripcion: "Puerta al Parque Tayrona y Sierra Nevada, la ciudad más antigua de Colombia.",
    clima: { promedio_c: 29, temporada_alta: ["diciembre", "enero", "julio"] },
    ubicacion: { type: "Point", coordinates: [-74.211, 11.2404] },
    tags: ["playa", "ecoturismo", "aventura"],
    imagenes: ["tayrona.jpg"],
    activo: true,
    creado_en: ISODate("2024-01-15T10:05:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_bogota,
    nombre: "Bogotá",
    pais: "Colombia",
    region: "Andina",
    descripcion: "Capital cultural con museos, gastronomía y cercanía a la Sabana.",
    clima: { promedio_c: 14, temporada_alta: ["agosto", "diciembre"] },
    ubicacion: { type: "Point", coordinates: [-74.0721, 4.711] },
    tags: ["cultura", "negocios", "gastronomia"],
    imagenes: ["monserrate.jpg"],
    activo: true,
    creado_en: ISODate("2024-01-15T10:10:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_medellin,
    nombre: "Medellín",
    pais: "Colombia",
    region: "Andina",
    descripcion: "Ciudad de la eterna primavera, innovación y turismo urbano.",
    clima: { promedio_c: 22, temporada_alta: ["diciembre", "enero", "julio"] },
    ubicacion: { type: "Point", coordinates: [-75.5636, 6.2442] },
    tags: ["urbano", "cultura", "eventos"],
    imagenes: ["comuna13.jpg"],
    activo: true,
    creado_en: ISODate("2024-01-15T10:15:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_cancun,
    nombre: "Cancún",
    pais: "México",
    region: "Quintana Roo",
    descripcion: "Destino internacional de playas turquesa y vida nocturna.",
    clima: { promedio_c: 27, temporada_alta: ["marzo", "abril", "diciembre"] },
    ubicacion: { type: "Point", coordinates: [-86.8515, 21.1619] },
    tags: ["playa", "internacional", "resort"],
    imagenes: ["cancun_zona_hotelera.jpg"],
    activo: true,
    creado_en: ISODate("2024-02-01T08:00:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_miami,
    nombre: "Miami",
    pais: "Estados Unidos",
    region: "Florida",
    descripcion: "Shopping, playas de South Beach y conexión con Latinoamérica.",
    clima: { promedio_c: 25, temporada_alta: ["noviembre", "diciembre", "marzo"] },
    ubicacion: { type: "Point", coordinates: [-80.1918, 25.7617] },
    tags: ["shopping", "playa", "internacional"],
    imagenes: ["south_beach.jpg"],
    activo: true,
    creado_en: ISODate("2024-02-01T08:30:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_paris,
    nombre: "París",
    pais: "Francia",
    region: "Île-de-France",
    descripcion: "Ciudad luz: museos, moda y gastronomía europea.",
    clima: { promedio_c: 12, temporada_alta: ["abril", "mayo", "septiembre"] },
    ubicacion: { type: "Point", coordinates: [2.3522, 48.8566] },
    tags: ["europa", "cultura", "romantico"],
    imagenes: ["torre_eiffel.jpg"],
    activo: true,
    creado_en: ISODate("2024-02-01T09:00:00Z")
  },
  {
    _id: TRAVELY_IDS.destino_san_andres,
    nombre: "San Andrés",
    pais: "Colombia",
    region: "Archipiélago",
    descripcion: "Mar de siete colores, duty free y cultura raizal.",
    clima: { promedio_c: 28, temporada_alta: ["junio", "julio", "diciembre"] },
    ubicacion: { type: "Point", coordinates: [-81.7006, 12.5847] },
    tags: ["playa", "snorkel", "caribe"],
    imagenes: ["johnny_cay.jpg"],
    activo: true,
    creado_en: ISODate("2024-02-01T09:30:00Z")
  }
]);

db.operadores_turisticos.insertMany([
  {
    _id: TRAVELY_IDS.operador_colombia_tours,
    razon_social: "Colombia Tours S.A.S.",
    nit: "900123456-7",
    contacto: {
      email: "reservas@colombiatours.co",
      telefono: "+57 601 4567890",
      representante: "Patricia Gómez"
    },
    sede: { ciudad: "Bogotá", pais: "Colombia" },
    especialidades: ["nacional", "ecoturismo", "corporativo"],
    calificacion_promedio: 4.6,
    activo: true,
    contrato_desde: ISODate("2023-06-01T00:00:00Z")
  },
  {
    _id: TRAVELY_IDS.operador_caribe_express,
    razon_social: "Caribe Express Ltda.",
    nit: "900234567-8",
    contacto: {
      email: "ventas@caribeexpress.com",
      telefono: "+57 605 7891234",
      representante: "Ricardo Mejía"
    },
    sede: { ciudad: "Cartagena", pais: "Colombia" },
    especialidades: ["caribe", "cruceros", "luna_de_miel"],
    calificacion_promedio: 4.8,
    activo: true,
    contrato_desde: ISODate("2023-01-15T00:00:00Z")
  },
  {
    _id: TRAVELY_IDS.operador_andes_travel,
    razon_social: "Andes Travel Group",
    nit: "900345678-9",
    contacto: {
      email: "info@andestravel.co",
      telefono: "+57 604 3216547",
      representante: "Camila Restrepo"
    },
    sede: { ciudad: "Medellín", pais: "Colombia" },
    especialidades: ["montaña", "aventura", "café"],
    calificacion_promedio: 4.5,
    activo: true,
    contrato_desde: ISODate("2023-09-01T00:00:00Z")
  },
  {
    _id: TRAVELY_IDS.operador_global_voyages,
    razon_social: "Global Voyages International",
    nit: "900456789-0",
    contacto: {
      email: "b2b@globalvoyages.com",
      telefono: "+1 305 5550199",
      representante: "Michael Stevens"
    },
    sede: { ciudad: "Miami", pais: "Estados Unidos" },
    especialidades: ["internacional", "europa", "premium"],
    calificacion_promedio: 4.7,
    activo: true,
    contrato_desde: ISODate("2022-11-01T00:00:00Z")
  }
]);

print("✓ Destinos y operadores insertados");
