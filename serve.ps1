$port = 3000
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  🚀 NOTA2 - Gaming Marketplace" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Servidor iniciado en:" -ForegroundColor White
Write-Host "  → http://localhost:$port" -ForegroundColor Green
Write-Host ""
Write-Host "  Presiona Ctrl+C para detener" -ForegroundColor Yellow
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

Set-Location -LiteralPath $dir

if (Get-Command python -ErrorAction SilentlyContinue) {
  python -m http.server $port --bind 127.0.0.1
} elseif (Get-Command npx -ErrorAction SilentlyContinue) {
  npx serve . --port $port --no-clipboard
} else {
  Write-Host "❌ No se encontró Python ni Node.js. Instala uno de ellos para usar el servidor." -ForegroundColor Red
  exit 1
}
