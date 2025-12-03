import {
  MiddlewareConsumer,
  Module,
  RequestMethod,
  ValidationPipe,
} from '@nestjs/common';
import {
  AllExceptionFilter,
  CachingModule,
  DatabaseModule,
  EnvironmentConfigModule,
} from './infrastructure';
import { EmailModule } from './infrastructure/services/email/email.module';
import { FeaturesModule } from './infrastructure/features/feature.module';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ExceptionsModule } from './infrastructure/exceptions/exceptions.module';
import { JwtServiceModule } from './infrastructure/services/jwt/jwt.module';
import { LoggerModule } from './infrastructure/logger';
import {
  BcryptModule,
  CronjobModule,
  GCSUploadModule,
  PromptGeneratorModule,
} from './infrastructure/services';
import { ApiMiddleware } from './infrastructure/middlewares/apikey.middleware';
import { ApiKeyValidateModule } from './infrastructure/services/api-validate/api-validate.module';
import {
  AuthenticationCookieMiddleware,
  AuthenticationMiddleware,
} from './infrastructure/middlewares';
import { AuthModule } from './infrastructure/features/auth/auth.module';
import { HttpModule } from './infrastructure/services/http';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import {
  LoggingInterceptor,
  ResponseInterceptor,
} from './infrastructure/common/interceptors';
import { GeminiModule } from './infrastructure/services/gemini';

@Module({
  imports: [
    EnvironmentConfigModule,
    DatabaseModule,
    EmailModule,
    FeaturesModule,
    JwtModule.register({}),
    ExceptionsModule,
    JwtServiceModule,
    LoggerModule,
    BcryptModule,
    ApiKeyValidateModule,
    AuthModule,
    GCSUploadModule,
    GeminiModule,
    PromptGeneratorModule,
    CachingModule,
    CronjobModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        transform: true,
        errorHttpStatusCode: 422,
        stopAtFirstError: false,
      }),
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionFilter,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      // Cookie Middleware
      .apply(AuthenticationCookieMiddleware)
      .exclude(
        {
          path: 'auth/register',
          method: RequestMethod.POST,
        },
        {
          path: 'auth/authenticate',
          method: RequestMethod.POST,
        },
        {
          path: 'profile/profile/:username',
          method: RequestMethod.GET,
        },
        {
          path: 'profile/test',
          method: RequestMethod.GET,
        },
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.GET,
        },
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.POST,
        },
        {
          path: 'subscriber/subscribe/:userId',
          method: RequestMethod.POST,
        }
      )
      .forRoutes('*')

      // Authentication Middleware
      .apply(AuthenticationMiddleware)
      .exclude(
        {
          path: 'auth/register',
          method: RequestMethod.POST,
        },
        {
          path: 'auth/authenticate',
          method: RequestMethod.POST,
        },
        {
          path: 'profile/profile/:username',
          method: RequestMethod.GET,
        },
        {
          path: 'profile/test',
          method: RequestMethod.GET,
        },
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.GET,
        },
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.POST,
        },
        {
          path: 'subscriber/subscribe/:userId',
          method: RequestMethod.POST,
        }
      )
      .forRoutes('*')
      // API Key Middleware

      .apply(ApiMiddleware)
      .exclude(
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.GET,
        },
        {
          path: 'youtube-pubsub/callback',
          method: RequestMethod.POST,
        },)
      .forRoutes('*');
  }
}
