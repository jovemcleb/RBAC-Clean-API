# Imagem base
FROM node:20-alpine AS base
WORKDIR /app

# Instalar dependências de produção
FROM base AS dependencies
COPY package.json yarn.lock ./
RUN yarn install --production --frozen-lockfile && \
    yarn cache clean

# Instalar todas as dependências (incluindo dev)
FROM base AS development-dependencies
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Gerar Prisma Client
FROM development-dependencies AS prisma-generate
COPY prisma ./prisma
RUN npx prisma generate

# Estágio de desenvolvimento
FROM base AS development
COPY --from=development-dependencies /app/node_modules ./node_modules
COPY --from=prisma-generate /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=prisma-generate /app/node_modules/@prisma ./node_modules/@prisma
COPY . .
EXPOSE 3333
CMD ["yarn", "dev"]

# Build da aplicação
FROM base AS build
COPY --from=development-dependencies /app/node_modules ./node_modules
COPY --from=prisma-generate /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=prisma-generate /app/node_modules/@prisma ./node_modules/@prisma
COPY . .
RUN yarn build 2>/dev/null || echo "No build script configured"

# Estágio de produção
FROM base AS production
ENV NODE_ENV=production
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=prisma-generate /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=prisma-generate /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=build /app/dist ./dist
COPY prisma ./prisma
COPY package.json ./
EXPOSE 3333
CMD ["node", "dist/main/server.js"]
