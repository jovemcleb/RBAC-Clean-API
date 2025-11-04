# Script PowerShell para inicializar o projeto com Docker

Write-Host "[INICIO] Iniciando RBAC Clean API com Docker..." -ForegroundColor Green

# Verificar se o arquivo .env existe
if (-Not (Test-Path .env)) {
    Write-Host "[CONFIG] Criando arquivo .env..." -ForegroundColor Yellow
    Copy-Item env.example .env
    Write-Host "[OK] Arquivo .env criado! Configure-o se necessario." -ForegroundColor Green
}

# Parar containers existentes
Write-Host "[STOP] Parando containers existentes..." -ForegroundColor Yellow
docker-compose down

# Construir imagens
Write-Host "[BUILD] Construindo imagens Docker..." -ForegroundColor Cyan
docker-compose build

# Iniciar containers
Write-Host "[START] Iniciando containers..." -ForegroundColor Cyan
docker-compose up -d postgres

# Aguardar PostgreSQL ficar pronto
Write-Host "[WAIT] Aguardando PostgreSQL inicializar..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Executar migrations
Write-Host "[MIGRATE] Executando migrations do Prisma..." -ForegroundColor Cyan
docker-compose run --rm app yarn prisma migrate dev

# Iniciar todos os serviços
Write-Host "[START] Iniciando todos os servicos (API + Studio)..." -ForegroundColor Cyan
docker-compose up -d

Write-Host ""
Write-Host "[OK] Setup completo!" -ForegroundColor Green
Write-Host ""
Write-Host "[INFO] Servicos disponiveis:" -ForegroundColor Cyan
Write-Host "   - API: http://localhost:3333"
Write-Host "   - Docs: http://localhost:3333/docs"
Write-Host "   - Prisma Studio: http://localhost:5555"
Write-Host "   - PostgreSQL: localhost:5432"
Write-Host ""
Write-Host "[INFO] Comandos uteis:" -ForegroundColor Cyan
Write-Host "   - Ver logs: docker-compose logs -f app"
Write-Host "   - Parar tudo: docker-compose down"
Write-Host "   - Reiniciar: docker-compose restart"
Write-Host ""
