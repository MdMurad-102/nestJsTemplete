import { SetMetadata } from '@nestjs/common';

export const RAW_RESPONSE_KEY = 'rawResponse';

/**
 * Opts a handler out of the global response envelope applied by
 * `TransformInterceptor`. Use for health checks, file/stream responses, or any
 * endpoint that must return its payload verbatim.
 */
export const RawResponse = (): MethodDecorator & ClassDecorator =>
  SetMetadata(RAW_RESPONSE_KEY, true);
