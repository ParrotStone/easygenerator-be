import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { AppLoggerService } from '../logger/app-logger.service';
import { type Request, type Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly logger: AppLoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response: Response = ctx.getResponse();
    const request: Request = ctx.getRequest();

    const requestId = request.requestId ?? 'unknown';

    let msg = 'Unknown error';
    let trace: string | undefined;

    if (exception instanceof Error) {
      msg = exception.message;
      trace = exception.stack;
    } else {
      msg = String(exception);
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    this.logger.error(`[${requestId}] ${msg}`, trace, 'ExceptionFilter');

    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    const errorResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    response.status(status).json({
      statusCode: status,
      message: errorResponse,
      requestId,
    });
  }
}
