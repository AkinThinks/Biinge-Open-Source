import { Module } from '@nestjs/common';
import { EnvironmentConfigModule } from 'src/infrastructure/config';
import { ExceptionsModule } from 'src/infrastructure/exceptions/exceptions.module';
import { GeminiService } from './gemini.service';
import { LoggerModule } from 'src/infrastructure/logger';

@Module({
  imports: [EnvironmentConfigModule, ExceptionsModule, LoggerModule],
  providers: [GeminiService],
  exports: [GeminiService],
})
export class GeminiModule {}
