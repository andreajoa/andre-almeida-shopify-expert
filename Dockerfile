# syntax=docker/dockerfile:1
# Imagem de produção do NexaCloud: build em Next.js standalone, roda com node server.js na porta 3000.
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG NC_ENV_HASH
RUN --mount=type=secret,id=ncenv sh -ec '\
    set -a; \
    if [ -f /run/secrets/ncenv ]; then . /run/secrets/ncenv; fi; \
    set +a; \
    NEXT_STANDALONE=1 npm run build'

FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
