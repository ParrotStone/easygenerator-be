import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { WinstonModuleOptions } from 'nest-winston';
import { winstonConfig } from './winston.config';

@Module({
  imports: [WinstonModule.forRoot(winstonConfig as WinstonModuleOptions)],
})
export class LoggerModule {}
