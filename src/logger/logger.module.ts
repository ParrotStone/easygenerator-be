import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { WinstonModuleOptions } from 'nest-winston';
import { winstonConfig } from './logger.config';
import { AppLoggerService } from './app-logger.service';

@Module({
  imports: [WinstonModule.forRoot(winstonConfig as WinstonModuleOptions)],
  providers: [AppLoggerService],
  exports: [AppLoggerService],
})
export class LoggerModule {}
