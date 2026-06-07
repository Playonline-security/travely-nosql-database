# Backups

```bash
mongodump --db travely_nosql --out database/backups/backup_YYYYMMDD
mongorestore --db travely_nosql database/backups/backup_YYYYMMDD/travely_nosql
```

Antes de hacer dump puedes revisar tamaños con:

```bash
mongosh travely_nosql --file scripts/maintenance/backup-database.js
```

Los archivos `.bson` generados no van al repo (están en `.gitignore`).
