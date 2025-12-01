import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AppLoggerService } from '../logger/app-logger.service';
import { type Request, type Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly logger: AppLoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const requestId = request.requestId ?? 'unknown';

    let msg = 'Unknown error';
    let trace: string | undefined;

    if (exception instanceof Error) {
      msg = exception.message;
      trace = exception.stack;
    } else {
      msg = String(exception);
      trace = 'No Stack Trace';
    }

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';

    // Log the error detail
    if (status === +HttpStatus.INTERNAL_SERVER_ERROR) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      this.logger.error(
        `[${request.method}] [${requestId}] ${request.url}: ${msg}`,
        trace,
        'ExceptionFilter',
      );
    } else {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      this.logger.warn(
        `[${request.method}] ${request.url} - Status: ${status} - Body: ${JSON.stringify(request.body)}`,
      );
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message:
        typeof errorResponse === 'object'
          ? (errorResponse['message'] as string) || errorResponse
          : errorResponse,
      requestId,
    });
  }
}
