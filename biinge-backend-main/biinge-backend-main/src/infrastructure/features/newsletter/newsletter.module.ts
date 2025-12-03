import { Module } from '@nestjs/common';
import { NewsletterController } from './newsletter.controller';
import { NewsletterService } from './newsletter.service';
import {
  LandingPageRepository,
  NewsletterRepository,
  ProfileRepository,
} from 'src/infrastructure/repository';
import { CachingModule, PrismaService } from 'src/infrastructure/drivers';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { LoggerModule, LoggerService } from 'src/infrastructure/logger';
import {
  GCSUploadModule,
  GeminiModule,
  HttpModule,
  PromptGeneratorModule,
} from 'src/infrastructure/services';
import { ProfileModule, ProfileService } from '../profile';

@Module({
  imports: [
    GeminiModule,
    CachingModule,
    GCSUploadModule,
    PromptGeneratorModule,
    LoggerModule,
    HttpModule.forFeature({
      serviceName: 'CustomHttpService',
      config: {
        enableLogging: true,
      },
    }),
  ],
  controllers: [NewsletterController],
  providers: [
    NewsletterService,
    NewsletterRepository,
    PrismaService,
    ExceptionsService,
    LoggerService,
    ProfileService,
    ProfileRepository,
    LandingPageRepository,
  ],
  exports: [NewsletterService]
})
export class NewsletterModule { }
