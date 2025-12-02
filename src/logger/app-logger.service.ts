import { Inject, Injectable, LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

@Injectable()
export class AppLoggerService implements LoggerService {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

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
