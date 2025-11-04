#!/bin/bash

# Script para inicializar o projeto com Docker

echo "🚀 Iniciando RBAC Clean API com Docker..."

# Verificar se o arquivo .env existe
if [ ! -f .env ]; then
    echo "📝 Criando arquivo .env..."
    cp env.example .env
    echo "✅ Arquivo .env criado! Configure-o se necessário."
fi

# Parar containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down

# Construir imagens
echo "🔨 Construindo imagens Docker..."
docker-compose build

# Iniciar containers
echo "🐳 Iniciando containers..."
docker-compose up -d postgres

# Aguardar PostgreSQL ficar pronto
echo "⏳ Aguardando PostgreSQL inicializar..."
sleep 5

# Executar migrations
echo "📊 Executando migrations do Prisma..."
docker-compose run --rm app yarn prisma migrate dev

# Iniciar aplicação
echo "🚀 Iniciando aplicação..."
docker-compose up -d app

echo ""
echo "✅ Setup completo!"
echo ""
echo "📍 Serviços disponíveis:"
echo "   - API: http://localhost:3333"
echo "   - Docs: http://localhost:3333/docs"
echo "   - PostgreSQL: localhost:5432"
echo ""
echo "📝 Comandos úteis:"
echo "   - Ver logs: docker-compose logs -f app"
echo "   - Parar tudo: docker-compose down"
echo "   - Prisma Studio: docker-compose run --rm app yarn studio"
echo ""
