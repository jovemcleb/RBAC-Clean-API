# RBAC Clean API

API RESTful construída com **Fastify** e **Prisma**, implementando autenticação JWT e controle de acesso baseado em funções (RBAC - Role-Based Access Control) com arquitetura limpa.

## 🚀 Tecnologias

- **[Fastify](https://www.fastify.io/)** - Framework web rápido e de baixa sobrecarga
- **[Prisma](https://www.prisma.io/)** - ORM moderno para Node.js e TypeScript
- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional
- **[Zod](https://zod.dev/)** - Validação de schemas com TypeScript
- **[JWT](https://jwt.io/)** - Autenticação via JSON Web Tokens
- **[bcryptjs](https://github.com/dcodeIO/bcrypt.js)** - Hash de senhas
- **[TypeScript](https://www.typescriptlang.org/)** - Tipagem estática

## 📋 Funcionalidades

- ✅ Autenticação JWT (sign-up/sign-in)
- ✅ Sistema RBAC com roles e permissões
- ✅ Middleware de autenticação e autorização
- ✅ Validação de entrada com Zod
- ✅ Documentação OpenAPI/Swagger automática (ambiente de desenvolvimento)
- ✅ Arquitetura limpa (Clean Architecture)
- ✅ Migrations com Prisma

## 🗂️ Estrutura do Projeto

```
.
├── prisma/
│   ├── schema.prisma          # Schema do banco de dados
│   └── migrations/            # Migrations do Prisma
├── src/
│   ├── app/
│   │   ├── controllers/       # Controllers da aplicação
│   │   ├── useCases/          # Casos de uso (lógica de negócio)
│   │   ├── errors/            # Erros customizados
│   │   └── interfaces/        # Interfaces e contratos
│   ├── infra/
│   │   ├── adapters/          # Adaptadores (JWT, etc.)
│   │   ├── config/            # Configurações
│   │   └── lib/               # Bibliotecas (Prisma Client)
│   └── main/
│       ├── adapters/          # Adaptadores de rotas
│       ├── factories/         # Factories (injeção de dependências)
│       ├── plugins/           # Plugins do Fastify
│       ├── schemas/           # Schemas de validação (Zod)
│       ├── types/             # Definições de tipos TypeScript
│       └── server.ts          # Configuração do servidor
├── .env.example               # Exemplo de variáveis de ambiente
├── package.json
└── tsconfig.json
```

## 🔧 Instalação

### Pré-requisitos

- Node.js >= 18
- PostgreSQL >= 12
- Yarn ou npm

**OU** (recomendado):

- Docker e Docker Compose

### Opção 1: Usando Docker (Recomendado) 🐳

A maneira mais rápida de começar! O Docker Compose configura automaticamente o PostgreSQL e a aplicação.

1. **Clone o repositório**

```bash
git clone https://github.com/jovemcleb/RBAC-Clean-API.git
cd RBAC-Clean-API
```

2. **Execute o script de setup**

**Windows (PowerShell):**

```powershell
.\docker-setup.ps1
```

**Linux/Mac:**

```bash
chmod +x docker-setup.sh
./docker-setup.sh
```

**Ou manualmente:**

```bash
# Criar arquivo .env (se não existir)
cp env.example .env

# Iniciar containers
docker-compose up -d

# Executar migrations
docker-compose exec app yarn prisma migrate dev
```

Pronto! A API estará rodando em `http://localhost:3333` 🚀

### Opção 2: Instalação Local

1. **Clone o repositório**

```bash
git clone https://github.com/jovemcleb/RBAC-Clean-API.git
cd RBAC-Clean-API
```

2. **Instale as dependências**

```bash
yarn install
# ou
npm install
```

3. **Configure as variáveis de ambiente**

Copie o arquivo `.env.example` para `.env` e preencha os valores:

```bash
cp env.example .env
```

Edite o arquivo `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
JWT_SECRET="seu-secret-muito-seguro"
NODE_ENV="development"
```

4. **Execute as migrations**

```bash
yarn migrate
# ou
npm run migrate
```

5. **Inicie o servidor**

```bash
yarn dev
# ou
npm run dev
```

O servidor estará rodando em `http://localhost:3333` (ou a porta configurada).

## 📚 Documentação da API

Em ambiente de desenvolvimento, a documentação interativa estará disponível em:

```
http://localhost:3333/docs
```

### Endpoints Principais

#### Autenticação

**POST** `/sign-up` - Criar nova conta

```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

**POST** `/sign-in` - Fazer login

```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Resposta:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Recursos Protegidos

**GET** `/leads` - Listar leads (requer autenticação + permissão `leads:read`)

Headers:

```
Authorization: Bearer {seu-token-jwt}
```

## 🔐 Sistema RBAC

O projeto implementa um sistema completo de RBAC com:

### Models

- **Account**: Usuários do sistema
- **Role**: Funções/papéis (ex: Admin, User, Manager)
- **Permission**: Permissões específicas (ex: `leads:read`, `leads:write`)
- **RolePermission**: Tabela pivot que relaciona roles com permissões

### Como Funciona

1. Cada usuário (Account) possui uma role
2. Cada role pode ter múltiplas permissões
3. O middleware `authorize()` verifica se o usuário possui a permissão necessária
4. As permissões são verificadas por código (ex: `leads:read`)

### Exemplo de Uso

```typescript
fastify.get(
  "/leads",
  {
    preHandler: [
      fastify.authenticate, // Verifica JWT
      fastify.authorize(["leads:read"]), // Verifica permissão
    ],
  },
  routeAdapter(makeListLeadsController())
);
```

## 🛠️ Scripts Disponíveis

### Desenvolvimento Local

```bash
# Desenvolvimento (hot reload)
yarn dev

# Build para produção
yarn build

# Executar versão de produção (após build)
yarn start

# Typecheck (verificação de tipos)
yarn check
yarn typecheck

# Prisma Studio (GUI do banco)
yarn studio

# Migrations
yarn migrate
```

### Produção (sem Docker)

```bash
# 1. Build da aplicação
yarn build

# 2. Executar migrations em produção
yarn prisma migrate deploy

# 3. Gerar Prisma Client
yarn prisma generate

# 4. Iniciar servidor
yarn start
```

### Docker

```bash
# Iniciar todos os serviços
docker-compose up -d

# Ver logs da aplicação
docker-compose logs -f app

# Parar todos os serviços
docker-compose down

# Reconstruir imagens
docker-compose build

# Executar migrations
docker-compose exec app yarn prisma migrate dev

# Abrir Prisma Studio
docker-compose run --rm app yarn studio

# Acessar shell do container
docker-compose exec app sh

# Remover volumes (cuidado: apaga o banco!)
docker-compose down -v
```

## 🏗️ Arquitetura

O projeto segue os princípios da **Clean Architecture**:

- **Controllers**: Recebem requisições HTTP e delegam para Use Cases
- **Use Cases**: Contêm a lógica de negócio
- **Adapters**: Fazem a ponte entre frameworks e casos de uso
- **Factories**: Gerenciam a criação e injeção de dependências
- **Plugins**: Módulos reutilizáveis do Fastify (auth, routes, etc.)

### Fluxo de uma Requisição

```
HTTP Request
    ↓
Route (Fastify)
    ↓
Middleware (authenticate/authorize)
    ↓
Route Adapter
    ↓
Controller
    ↓
Use Case
    ↓
Prisma Client (Database)
    ↓
Response
```

## 📦 Arquivos de Configuração

- **`docker-compose.yml`** - Orquestração de containers (PostgreSQL + App)
- **`Dockerfile`** - Build multi-stage para desenvolvimento e produção
- **`.dockerignore`** - Arquivos ignorados no build Docker
- **`docker-setup.sh/.ps1`** - Scripts de inicialização automática
- **`tsconfig.json`** - Configuração do TypeScript
- **`prisma/schema.prisma`** - Schema do banco de dados

## 📝 Licença

Este projeto está sob a licença MIT.

## 👤 Autor

**Caleb Lima** ([@jovemcleb](https://github.com/jovemcleb))
