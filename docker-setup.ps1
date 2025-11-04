# Script PowerShell para inicializar o projeto com Docker

Write-Host "🚀 Iniciando RBAC Clean API com Docker..." -ForegroundColor Green

# Verificar se o arquivo .env existe
if (-Not (Test-Path .env)) {
    Write-Host "📝 Criando arquivo .env..." -ForegroundColor Yellow
    Copy-Item env.example .env
    Write-Host "✅ Arquivo .env criado! Configure-o se necessário." -ForegroundColor Green
}

# Parar containers existentes
Write-Host "🛑 Parando containers existentes..." -ForegroundColor Yellow
docker-compose down

# Construir imagens
Write-Host "🔨 Construindo imagens Docker..." -ForegroundColor Cyan
docker-compose build

# Iniciar containers
Write-Host "🐳 Iniciando containers..." -ForegroundColor Cyan
docker-compose up -d postgres

# Aguardar PostgreSQL ficar pronto
Write-Host "⏳ Aguardando PostgreSQL inicializar..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Executar migrations
Write-Host "📊 Executando migrations do Prisma..." -ForegroundColor Cyan
docker-compose run --rm app yarn prisma migrate dev

# Iniciar aplicação
Write-Host "🚀 Iniciando aplicação..." -ForegroundColor Cyan
docker-compose up -d app

Write-Host ""
Write-Host "✅ Setup completo!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Serviços disponíveis:" -ForegroundColor Cyan
Write-Host "   - API: http://localhost:3333"
Write-Host "   - Docs: http://localhost:3333/docs"
Write-Host "   - PostgreSQL: localhost:5432"
Write-Host ""
Write-Host "📝 Comandos úteis:" -ForegroundColor Cyan
Write-Host "   - Ver logs: docker-compose logs -f app"
Write-Host "   - Parar tudo: docker-compose down"
Write-Host "   - Prisma Studio: docker-compose run --rm app yarn studio"
Write-Host ""
