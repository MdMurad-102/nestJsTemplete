import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks a route as publicly accessible, bypassing a global auth guard.
 * The template ships without an auth guard, but this decorator + key are the
 * conventional hook to add one (JWT/session) without touching every handler.
 */
export const Public = (): MethodDecorator & ClassDecorator =>
  SetMetadata(IS_PUBLIC_KEY, true);
