import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') return next.handle();

    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const { method, originalUrl, body, ip } = req;
    const start = Date.now();

    this.logger.log(
      `--> ${method} ${originalUrl} ip=${ip} body=${JSON.stringify(body ?? {})}`,
    );

    return next.handle().pipe(
      tap({
        next: () =>
          this.logger.log(
            `<-- ${method} ${originalUrl} ${res.statusCode} ${Date.now() - start}ms`,
          ),
        error: (err) =>
          this.logger.error(
            `<-- ${method} ${originalUrl} ${err?.status ?? 500} ${Date.now() - start}ms ${err?.message}`,
          ),
      }),
    );
  }
}
