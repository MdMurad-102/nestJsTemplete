# syntax=docker/dockerfile:1

############################
# Base: deps + Prisma client
############################
FROM node:22-alpine AS base

WORKDIR /usr/src/app

# Prisma needs openssl on Alpine to load its query engine.
RUN apk add --no-cache openssl

# Make installs resilient to flaky networks: npm retries downloads with
# backoff instead of aborting the whole build on a single ECONNRESET, and
# Prisma is told which engine target to fetch for Alpine/musl.
ENV NPM_CONFIG_FETCH_RETRIES=5 \
    NPM_CONFIG_FETCH_RETRY_FACTOR=2 \
    NPM_CONFIG_FETCH_RETRY_MINTIMEOUT=20000 \
    NPM_CONFIG_FETCH_RETRY_MAXTIMEOUT=120000 \
    NPM_CONFIG_FETCH_TIMEOUT=600000

COPY package*.json ./
COPY prisma ./prisma

# `npm ci` is deterministic (uses the lockfile). Cache mounts persist the npm
# and Prisma engine downloads across builds so a retry is cheap, not a full
# re-download. Requires BuildKit (default on modern Docker / `docker buildx`).
RUN --mount=type=cache,target=/root/.npm \
    --mount=type=cache,target=/root/.cache/prisma \
    npm ci

############################
# Development (hot reload)
############################
FROM base AS development
ENV NODE_ENV=development
COPY . .
CMD ["npm", "run", "start:dev"]

############################
# Build: compile + prune dev deps
############################
FROM base AS build
ENV NODE_ENV=production
COPY . .
RUN npm run build
# Drop dev dependencies; keep Prisma client + engines for runtime.
RUN --mount=type=cache,target=/root/.npm \
    npm prune --omit=dev

############################
# Production runtime
############################
FROM node:22-alpine AS production
WORKDIR /usr/src/app
ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Run as the unprivileged user that ships with the node image.
COPY --from=build --chown=node:node /usr/src/app/package*.json ./
COPY --from=build --chown=node:node /usr/src/app/node_modules ./node_modules
COPY --from=build --chown=node:node /usr/src/app/dist ./dist
COPY --from=build --chown=node:node /usr/src/app/prisma ./prisma

USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
