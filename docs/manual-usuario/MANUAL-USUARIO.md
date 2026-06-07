# Manual de usuario — Travely NoSQL

Guía para montar la base de datos y revisarla con Compass o mongosh.

## 1. Qué necesitas

1. [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. [MongoDB Compass](https://www.mongodb.com/try/download/compass) (recomendado)
3. **mongosh** — suele venir con MongoDB; si no, descárgalo aparte

En Windows verifica que el servicio "MongoDB Server" esté activo antes de conectar.

## 2. Cargar la base de datos

### Opción rápida

```powershell
cd "C:\..\..\..\travely-nosql-database"
mongosh --file scripts/mongodb/install-completo.js
```

Si `mongosh` no se reconoce en la terminal, prueba:

```powershell
.\scripts\mongodb\install-windows.ps1
```

### Por pasos

```powershell
mongosh --file database/setup/00-init-database.js
mongosh --file database/seed-data/seed-all.js
mongosh --file database/indexes/create-indexes.js
```

## 3. Abrir Compass

1. Conectar a `mongodb://localhost:27017`
2. Elegir **`travely_nosql`**
3. Revisar las 18 colecciones

## 4. Explorar datos

**Ver documentos:** entra a una colección (por ejemplo `clientes`) y usa el filtro:

```json
{ "direccion.ciudad": "Bogotá" }
```

**Índices:** pestaña *Indexes* — ahí aparecen los que crea el script (email único, geo, etc.).

**Agregaciones:** en `reservas`, pestaña *Aggregations*, puedes armar etapas `$match`, `$group`, `$lookup` o copiar ideas de los `.js` del repo.

## 5. Consultas desde terminal

```powershell
mongosh travely_nosql --file database/queries/consultas-simples.js
mongosh travely_nosql --file database/queries/consultas-negocio.js
```

La salida sale en JSON en la consola.

## 6. Practicar en MongoSH

```javascript
use travely_nosql

db.clientes.aggregate([
  { $group: { _id: "$direccion.ciudad", total: { $sum: 1 } } }
])

db.reservas.find({ estado: "confirmada" }).count()

db.paquetes_turisticos.find().sort({ ventas_totales: -1 }).limit(3)
```

## 7. Evidencias para la entrega

1. Ejecutar consultas de `consultas-negocio.js` o `agregaciones-avanzadas.js`
2. Captura de Compass o terminal
3. Guardar en `docs/evidencia-consultas/capturas/`
4. Completar `docs/evidencia-consultas/PLANTILLA-EVIDENCIAS.md`

## 8. Problemas frecuentes

| Error | Qué hacer |
|-------|-----------|
| `connect ECONNREFUSED` | Iniciar MongoDB |
| No aparece `travely_nosql` | Correr el script de instalación |
| `Duplicate key error` | Ejecutar primero `00-init-database.js` |
| `load()` falla | Abrir la terminal en la raíz del proyecto |
