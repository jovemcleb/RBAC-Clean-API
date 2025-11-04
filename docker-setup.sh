#!/bin/bash

# Script para inicializar o projeto com Docker

echo "[INICIO] Iniciando RBAC Clean API com Docker..."

# Verificar se o arquivo .env existe
if [ ! -f .env ]; then
    echo "[CONFIG] Criando arquivo .env..."
    cp env.example .env
    echo "[OK] Arquivo .env criado! Configure-o se necessario."
fi

# Parar containers existentes
echo "[STOP] Parando containers existentes..."
docker-compose down

# Construir imagens
echo "[BUILD] Construindo imagens Docker..."
docker-compose build

# Iniciar containers
echo "[START] Iniciando containers..."
docker-compose up -d postgres

# Aguardar PostgreSQL ficar pronto
echo "[WAIT] Aguardando PostgreSQL inicializar..."
sleep 5

# Executar migrations
echo "[MIGRATE] Executando migrations do Prisma..."
docker-compose run --rm app yarn prisma migrate dev

# Iniciar todos os serviços
echo "[START] Iniciando todos os servicos (API + Studio)..."
docker-compose up -d

echo ""
echo "[OK] Setup completo!"
echo ""
echo "[INFO] Servicos disponiveis:"
echo "   - API: http://localhost:3333"
echo "   - Docs: http://localhost:3333/docs"
echo "   - Prisma Studio: http://localhost:5555"
echo "   - PostgreSQL: localhost:5432"
echo ""
echo "[INFO] Comandos uteis:"
echo "   - Ver logs: docker-compose logs -f app"
echo "   - Parar tudo: docker-compose down"
echo "   - Reiniciar: docker-compose restart"
echo ""
