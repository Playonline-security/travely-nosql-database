# Exportar datos MongoDB al Data Lake (capa Bronze)
# Requiere mongoexport en PATH

$projectRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$bronzePath = Join-Path $projectRoot "frameworks\datalake\bronze"

if (-not (Test-Path $bronzePath)) {
    New-Item -ItemType Directory -Path $bronzePath -Force | Out-Null
}

$colecciones = @(
    "clientes", "reservas", "pagos", "historial_busquedas",
    "eventos_usuario", "logs_sistema", "paquetes_turisticos", "destinos"
)

Write-Host "Exportando colecciones a Data Lake Bronze..." -ForegroundColor Cyan

foreach ($col in $colecciones) {
    $outFile = Join-Path $bronzePath "$col.json"
    Write-Host "  Exportando: $col -> $outFile"
    mongoexport --db travely_nosql --collection $col --out $outFile --jsonArray
}

Write-Host "`nExportación completada en: $bronzePath" -ForegroundColor Green
