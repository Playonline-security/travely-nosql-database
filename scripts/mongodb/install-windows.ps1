# Script PowerShell para instalación en Windows
# Busca mongosh en rutas comunes si no está en PATH

$projectRoot = $PSScriptRoot | Split-Path -Parent | Split-Path -Parent
Set-Location $projectRoot

$mongoshPaths = @(
    "mongosh",
    "C:\Program Files\MongoDB\Server\7.0\bin\mongosh.exe",
    "C:\Program Files\MongoDB\Server\6.0\bin\mongosh.exe",
    "C:\Program Files\MongoDB\mongosh\bin\mongosh.exe"
)

$mongosh = $null
foreach ($path in $mongoshPaths) {
    if (Get-Command $path -ErrorAction SilentlyContinue) {
        $mongosh = $path
        break
    }
    if (Test-Path $path) {
        $mongosh = $path
        break
    }
}

if (-not $mongosh) {
    Write-Host "ERROR: mongosh no encontrado." -ForegroundColor Red
    Write-Host "Instala MongoDB Shell o agrega mongosh al PATH."
    Write-Host "Descarga: https://www.mongodb.com/try/download/shell"
    exit 1
}

Write-Host "Usando: $mongosh" -ForegroundColor Cyan
Write-Host "Instalando Travely NoSQL..." -ForegroundColor Cyan

& $mongosh --file "scripts/mongodb/install-completo.js"

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nInstalación completada. Abre Compass y conecta a mongodb://localhost:27017" -ForegroundColor Green
} else {
    Write-Host "`nError en instalación. Verifica que MongoDB Server esté corriendo." -ForegroundColor Red
}
