import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { ExceptionsModule } from 'src/infrastructure/exceptions/exceptions.module';
import { LoggerModule } from 'src/infrastructure/logger';
import { ProfileRepository } from 'src/infrastructure/repository/profile.repository';
import { CachingModule, PrismaService } from 'src/infrastructure/drivers';
import {
  HttpModule,
  GCSUploadModule,
  PromptGeneratorModule,
} from 'src/infrastructure/services';
import { GeminiModule } from 'src/infrastructure/services/gemini';
import { LandingPageRepository } from 'src/infrastructure/repository';

@Module({
  imports: [
    ExceptionsModule,
    LoggerModule,
    GCSUploadModule,
    GeminiModule,
    PromptGeneratorModule,
    CachingModule,
    HttpModule.forFeature({
      serviceName: 'CustomHttpService',
      config: {
        enableLogging: true,
      },
    }),
  ],
  controllers: [ProfileController],
  providers: [ProfileService, ProfileRepository, PrismaService, LandingPageRepository],
  exports: [],
})
export class ProfileModule { }
