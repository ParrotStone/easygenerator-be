import { Injectable, LoggerService } from '@nestjs/common';
import { Logger } from 'winston';

@Injectable()
export class AppLoggerService implements LoggerService {
  constructor(private readonly logger: Logger) {}

  log(message: string, context = 'App') {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context = 'App') {
    this.logger.error(message, { trace, context });
  }

  warn(message: string, context = 'App') {
    this.logger.warn(message, { context });
  }
}
