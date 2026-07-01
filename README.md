# NestJS API Template

Production-minded NestJS backend template with Prisma, a layered architecture, and Docker.

## What is included

- **Layered structure** — `config`, `providers` (infrastructure), `common` (cross-cutting), and feature `modules`.
- **Prisma ORM** with PostgreSQL, exposed as a lifecycle-aware injectable provider.
- **Swappable Mail provider** behind a transport interface (logger transport by default).
- **Typed, validated configuration** — env vars validated at boot via `class-validator`; fail-fast on misconfig.
- **Global HTTP concerns** — catch-all exception filter (with Prisma error mapping), response envelope, request logging, and timeout interceptors.
- **Health checks** — `@nestjs/terminus` with a custom Prisma DB indicator and heap check.
- **Security & hardening** — Helmet, CORS, compression, global rate limiting (`@nestjs/throttler`), URI API versioning.
- **OpenAPI/Swagger** docs at `/<API_PREFIX>/docs`.
- **Example Users module** — controller/service/DTOs/entity + unit and e2e tests.
- **Docker** multi-stage build and Compose for local development.

## Project structure

```
src/
├── main.ts                  # Bootstrap: security, validation, versioning, Swagger
├── app.module.ts            # Root module wiring
├── config/                  # Typed config namespaces + env validation
├── providers/               # Infrastructure providers (global)
│   ├── providers.module.ts  #   aggregates & re-exports all providers
│   ├── prisma/              #   database client
│   └── mail/                #   mail service + swappable transports
├── common/                  # Filters, interceptors, decorators, shared DTOs
├── health/                  # Terminus health endpoint
└── modules/                 # Feature modules
    └── users/               #   reference CRUD feature
```

## Quick start

1. Copy `.env.example` to `.env`.
2. Install dependencies: `npm install`.
3. Run the database migrations: `npm run prisma:migrate`.
4. (Optional) Seed: `npm run prisma:seed`.
5. Start the app: `npm run start:dev`.

API is served at `http://localhost:3000/api/v1`, docs at `http://localhost:3000/api/docs`.

## Docker

Start the database and API together:

```bash
docker compose up --build
```

## Prisma

```bash
npm run prisma:generate       # regenerate client
npm run prisma:migrate        # create & apply a dev migration
npm run prisma:migrate:deploy # apply migrations in CI/prod
npm run prisma:studio         # browse data
npm run prisma:seed           # run prisma/seed.ts
```

## Testing

```bash
npm test                      # unit tests
npm run test:cov              # with coverage
npm run test:e2e              # e2e (needs a running database)
```

## Adding a feature module

Mirror `src/modules/users`: a `*.module.ts`, `*.controller.ts`, `*.service.ts`,
`dto/`, and `entities/`. Inject providers (`PrismaService`, `MailService`)
directly — they are global via `ProvidersModule`. To add infrastructure (cache,
queue, storage), create `src/providers/<name>/` and register it in
`ProvidersModule`.
