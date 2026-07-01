import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Logs one structured line per request with method, path, status and latency.
 * Kept lightweight; for production prefer a dedicated logger (pino) wired as
 * the Nest logger, but this is a good zero-dependency default.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const request = http.getRequest();
    const { method, url } = request;
    const startedAt = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const response = http.getResponse();
          const elapsed = Date.now() - startedAt;
          this.logger.log(`${method} ${url} ${response.statusCode} +${elapsed}ms`);
        },
        error: (error) => {
          const elapsed = Date.now() - startedAt;
          const status = error?.status ?? 500;
          this.logger.warn(`${method} ${url} ${status} +${elapsed}ms`);
        },
      }),
    );
  }
}
