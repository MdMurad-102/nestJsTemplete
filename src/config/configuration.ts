import { registerAs } from '@nestjs/config';

/**
 * Strongly-typed application configuration.
 *
 * Each namespace is registered separately so it can be injected with
 * `ConfigService` using the `infer: true` option and full type-safety, e.g.:
 *
 *   const port = configService.get('app.port', { infer: true });
 */

export const appConfig = registerAs('app', () => ({
  env: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  apiPrefix: process.env.API_PREFIX ?? 'api',
  /** Allowed CORS origins, comma-separated. `*` allows all. */
  corsOrigins: (process.env.CORS_ORIGINS ?? '*')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  swaggerEnabled: (process.env.SWAGGER_ENABLED ?? 'true') === 'true',
}));

export const databaseConfig = registerAs('database', () => ({
  url: process.env.DATABASE_URL,
}));

export const throttleConfig = registerAs('throttle', () => ({
  ttl: parseInt(process.env.THROTTLE_TTL ?? '60', 10),
  limit: parseInt(process.env.THROTTLE_LIMIT ?? '100', 10),
}));

export const configurations = [appConfig, databaseConfig, throttleConfig];
